#!/usr/bin/env python3
"""Transcribe a video/audio per sentence with sherpa-onnx Whisper (small) + Silero VAD.

Models (from GitHub release k2-fsa/sherpa-onnx `asr-models`, not Hugging Face):
  .whisper/sherpa-onnx-whisper-small/   (small-encoder/decoder.int8.onnx, small-tokens.txt)
  .whisper/silero_vad.onnx

Outputs:
  public/transcript.json  sentences [{text, startMs, endMs}]
  public/transcript.srt   one subtitle per sentence
  public/captions.json    word-level captions for Remotion (@remotion/captions format)
  public/video-meta.json  (only for video input)

How sentence ends are protected from being cut:
  * VAD waits for 0.5 s of silence before closing a segment (no mid-word cuts).
  * Each segment is decoded with 0.3 s of real audio before and 0.6 s after it,
    plus 1 s of appended silence, so Whisper always hears the last syllable.
  * The end time of a sentence is the later of VAD's speech end and the last
    token timestamp, plus a 150 ms tail, clamped so it never runs into the
    next sentence.

Usage: python3 scripts/transcribe_sherpa.py [input] [--lang ms] [--out-dir public]
"""
import argparse
import json
import os
import re
import subprocess
import sys

import numpy as np
import sherpa_onnx

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_DIR = os.path.join(ROOT, ".whisper", "sherpa-onnx-whisper-small")
VAD_MODEL = os.path.join(ROOT, ".whisper", "silero_vad.onnx")
SR = 16000
PRE_PAD, POST_PAD, SILENCE_TAIL, END_TAIL, START_LEAD = 0.3, 0.6, 1.0, 0.15, 0.1
SENT_END = re.compile(r"(?<=[.!?。？！])\s+")


def load_audio(path):
    pcm = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", path, "-vn", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
        check=True, capture_output=True,
    ).stdout
    return np.frombuffer(pcm, dtype=np.float32).copy()


def video_meta(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
         "stream=width,height,r_frame_rate:stream_side_data=rotation:stream_tags=rotate:format=duration",
         "-of", "json", path], check=True, capture_output=True, text=True).stdout
    p = json.loads(out)
    if not p.get("streams"):
        return None
    s = p["streams"][0]
    n, d = map(int, s["r_frame_rate"].split("/"))
    w, h = s["width"], s["height"]
    rot = abs(int(float(s.get("tags", {}).get("rotate", 0) or
                        next((x.get("rotation", 0) for x in s.get("side_data_list", [])), 0))))
    if rot in (90, 270):
        w, h = h, w
    return {"width": w, "height": h, "fps": round(n / d, 2),
            "durationInSeconds": float(p["format"]["duration"])}


def vad_segments(audio):
    cfg = sherpa_onnx.VadModelConfig()
    cfg.silero_vad.model = VAD_MODEL
    cfg.silero_vad.threshold = 0.5
    cfg.silero_vad.min_silence_duration = 0.5
    cfg.silero_vad.min_speech_duration = 0.25
    cfg.silero_vad.max_speech_duration = 25  # Whisper window is 30 s
    cfg.sample_rate = SR
    vad = sherpa_onnx.VoiceActivityDetector(cfg, buffer_size_in_seconds=60)
    win = cfg.silero_vad.window_size
    segs = []

    def drain():
        while not vad.empty():
            st = vad.front.start
            segs.append((st / SR, (st + len(vad.front.samples)) / SR))
            vad.pop()

    for i in range(0, len(audio), win):
        vad.accept_waveform(audio[i:i + win])
        drain()
    vad.flush()
    drain()
    return segs


def make_recognizer(lang, threads):
    return sherpa_onnx.OfflineRecognizer.from_whisper(
        encoder=os.path.join(MODEL_DIR, "small-encoder.int8.onnx"),
        decoder=os.path.join(MODEL_DIR, "small-decoder.int8.onnx"),
        tokens=os.path.join(MODEL_DIR, "small-tokens.txt"),
        language=lang, task="transcribe", num_threads=threads,
        tail_paddings=-1, enable_token_timestamps=True,
    )


def decode(rec, chunk):
    st = rec.create_stream()
    st.accept_waveform(SR, np.concatenate([chunk, np.zeros(int(SILENCE_TAIL * SR), np.float32)]))
    rec.decode_stream(st)
    r = st.result
    return r.text.strip(), list(r.tokens), list(r.timestamps)


def words_from_tokens(tokens, times, offset):
    """Merge BPE tokens into words; token starting with a space starts a new word."""
    words = []
    for tok, t in zip(tokens, times):
        if not tok or tok.startswith("<|"):
            continue
        if tok.startswith(" ") or not words:
            words.append([tok, offset + t])
        else:
            words[-1][0] += tok
    return words


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("input", nargs="?", default=os.path.join(ROOT, "public", "input.mp4"))
    ap.add_argument("--lang", default="ms", help="ms, en, ... or '' for auto-detect")
    ap.add_argument("--out-dir", default=os.path.join(ROOT, "public"))
    ap.add_argument("--threads", type=int, default=os.cpu_count() or 2)
    a = ap.parse_args()
    if not os.path.exists(a.input):
        sys.exit(f"Input not found: {a.input}")
    os.makedirs(a.out_dir, exist_ok=True)

    audio = load_audio(a.input)
    total = len(audio) / SR
    segs = vad_segments(audio)
    print(f"Audio {total:.2f}s, {len(segs)} speech segments", file=sys.stderr)
    rec = make_recognizer(a.lang, a.threads)

    sentences, words_out = [], []
    for k, (s, e) in enumerate(segs):
        cs = max(0.0, s - PRE_PAD)
        nxt = segs[k + 1][0] if k + 1 < len(segs) else total
        ce = min(total, e + POST_PAD, max(e, nxt - 0.05))
        text, toks, times = decode(rec, audio[int(cs * SR):int(ce * SR)])
        if not text:
            continue
        prev_end = sentences[-1]["endMs"] / 1000 if sentences else 0.0
        s = max(prev_end, s - START_LEAD)
        words = words_from_tokens(toks, times, cs) if times else []
        if not words:
            # model has no token timestamps: spread words over the speech span by length
            ws = text.split()
            lens = np.array([len(w) + 1 for w in ws], float)
            starts = s + (e - s) * np.concatenate([[0], np.cumsum(lens)[:-1]]) / lens.sum()
            words = [[(" " if i else "") + w, float(t)] for i, (w, t) in enumerate(zip(ws, starts))]
        seg_end_limit = nxt - 0.02
        # split segment text into sentences; map to words by running word count
        parts = [p.strip() for p in SENT_END.split(text) if p.strip()]
        wi = 0
        for pi, part in enumerate(parts):
            n = len(part.split())
            ws = words[wi:wi + n] if words else []
            st = max(s, ws[0][1]) if ws and pi > 0 else s
            if pi == len(parts) - 1:
                last_tok = words[-1][1] if words else e
                en = min(max(e, last_tok + 0.25) + END_TAIL, seg_end_limit, ce)
            else:
                en = words[wi + n][1] if wi + n < len(words) else e
            sentences.append({"text": part, "startMs": round(st * 1000), "endMs": round(en * 1000)})
            wi += n
        for j, (w, t) in enumerate(words):
            wend = words[j + 1][1] if j + 1 < len(words) else sentences[-1]["endMs"] / 1000
            words_out.append({"text": w if j == 0 and not words_out else (w if w.startswith(" ") else " " + w),
                              "startMs": round(max(t, s if j == 0 else t) * 1000),
                              "endMs": round(wend * 1000), "timestampMs": round(t * 1000),
                              "confidence": None})
        print(f"[{s:7.2f}-{e:7.2f}] {text}", file=sys.stderr)

    def srt_t(ms):
        h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); sec, ms = divmod(ms, 1000)
        return f"{h:02}:{m:02}:{sec:02},{ms:03}"

    with open(os.path.join(a.out_dir, "transcript.json"), "w") as f:
        json.dump(sentences, f, ensure_ascii=False, indent=2)
    with open(os.path.join(a.out_dir, "transcript.srt"), "w") as f:
        for i, x in enumerate(sentences, 1):
            f.write(f"{i}\n{srt_t(x['startMs'])} --> {srt_t(x['endMs'])}\n{x['text']}\n\n")
    with open(os.path.join(a.out_dir, "captions.json"), "w") as f:
        json.dump(words_out, f, ensure_ascii=False, indent=2)
    meta = video_meta(a.input)
    if meta:
        with open(os.path.join(a.out_dir, "video-meta.json"), "w") as f:
            json.dump(meta, f, indent=2)
    print(f"{len(sentences)} sentences, {len(words_out)} words -> {a.out_dir}", file=sys.stderr)
    for x in sentences:
        print(f"{x['startMs']/1000:7.2f} → {x['endMs']/1000:7.2f}  {x['text']}")


if __name__ == "__main__":
    main()
