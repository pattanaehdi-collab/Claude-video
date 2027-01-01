"""Cut silences out of a list of talking clips, join them, speed up, and map captions.

Usage: python3 scripts/cut_and_speed.py public/biotin

Reads  <dir>/project.json   clips in order, each with the script line (and optional "keep":
                            [[start, end], ...] seconds to keep, when the loudness map fails), plus speed
       <dir>/words.json     whisper word timings per clip (scripts/transcribe_clips.mjs)
Writes <dir>/edited.mp4     1080x1920 30fps, silences cut, sped up
       <dir>/edit.json      script words with timings in the edited video, and clip ranges
"""
import difflib
import json
import os
import re
import subprocess
import sys
import wave

import numpy as np

GAP_KEEP = 0.10  # seconds of silence kept around each cut
MIN_GAP = 0.28  # a pause longer than this is cut
HEAD = 0.08  # before the first word
TAIL = 0.15  # after the last word

root = sys.argv[1]
project = json.load(open(os.path.join(root, 'project.json')))
words_by_clip = json.load(open(os.path.join(root, 'words.json')))
speed = project.get('speed', 1.0)


def norm(w):
    return re.sub(r'[^\w]', '', w.lower())


def energy(path):
    """50ms-ish frame loudness, to refine word edges."""
    tmp = os.path.join(root, '_tmp16k.wav')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', path, '-ac', '1', '-ar', '16000', tmp], check=True)
    w = wave.open(tmp)
    a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(float)
    os.remove(tmp)
    n = 160  # 10 ms
    a = a[: len(a) // n * n].reshape(-1, n)
    db = 20 * np.log10(np.sqrt((a ** 2).mean(1)) + 1)
    thr = max(np.percentile(db, 10) + 10, np.percentile(db, 95) - 25)
    return db > thr, len(db) / 100.0


def segments_for(words, voiced, dur):
    """Speech ranges (s) from the loudness map, bounded by the first/last whisper word."""
    v = voiced.copy()
    runs = []  # (start_frame, end_frame) of voiced frames
    i = 0
    while i < len(v):
        if v[i]:
            j = i
            while j < len(v) and v[j]:
                j += 1
            runs.append([i, j])
            i = j
        else:
            i += 1
    # bridge tiny gaps, drop tiny blips
    merged = []
    for r in runs:
        if merged and r[0] - merged[-1][1] < 12:
            merged[-1][1] = r[1]
        else:
            merged.append(r)
    merged = [r for r in merged if r[1] - r[0] >= 8]
    # keep only what lies around the spoken words
    dtw = [w['dtwMs'] / 1000 for w in words if norm(w['text'])]
    lo, hi = (dtw[0] - 0.5, dtw[-1] + 1.2) if dtw else (0, dur)
    merged = [r for r in merged if r[1] / 100 > lo and r[0] / 100 < hi]
    # drop short isolated sounds at the edges (clicks, breaths)
    while len(merged) > 1 and merged[0][1] - merged[0][0] < 25 and merged[1][0] - merged[0][1] > 40:
        merged.pop(0)
    while len(merged) > 1 and merged[-1][1] - merged[-1][0] < 25 and merged[-1][0] - merged[-2][1] > 40:
        merged.pop()
    spans = []
    for a, b in merged:
        s, e = a / 100, b / 100
        if spans and s - spans[-1][1] <= MIN_GAP:
            spans[-1][1] = e
        else:
            spans.append([s, e])
    out = []
    for k, (s, e) in enumerate(spans):
        s = max(0.0, s - (HEAD if k == 0 else GAP_KEEP))
        e = min(dur, e + (TAIL if k == len(spans) - 1 else GAP_KEEP))
        if out and s <= out[-1][1]:
            out[-1][1] = e
        else:
            out.append([s, e])
    return out


def align(script_line, words, speech_end_ms):
    """Give every word of the script line a time, from the closest whisper words."""
    script = script_line.split()
    words = [dict(w) for w in words]
    for k, w in enumerate(words):  # onset from DTW, end at the next onset
        w['startMs'] = max(0, w['dtwMs'] - 80)
    for k, w in enumerate(words):
        nxt = words[k + 1]['startMs'] if k + 1 < len(words) else speech_end_ms
        w['endMs'] = max(w['startMs'] + 60, min(nxt, w['startMs'] + 900))
    a = [norm(w) for w in script]
    b = [norm(w['text']) for w in words]
    times = [None] * len(script)
    sm = difflib.SequenceMatcher(a=a, b=b, autojunk=False)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == 'equal':
            for k in range(i2 - i1):
                times[i1 + k] = (words[j1 + k]['startMs'], words[j1 + k]['endMs'])
        elif tag == 'replace' and j2 > j1:
            s, e = words[j1]['startMs'], words[j2 - 1]['endMs']
            n = i2 - i1
            for k in range(n):
                times[i1 + k] = (s + (e - s) * k / n, s + (e - s) * (k + 1) / n)
    # fill gaps by interpolation between known neighbours
    for i in range(len(times)):
        if times[i] is None:
            prev = next((times[j][1] for j in range(i - 1, -1, -1) if times[j]), words[0]['startMs'] if words else 0)
            nxt_i = next((j for j in range(i + 1, len(times)) if times[j]), None)
            nxt = times[nxt_i][0] if nxt_i is not None else (words[-1]['endMs'] if words else prev + 300)
            span = (nxt_i - i + 1) if nxt_i is not None else 1
            step = max(80, (nxt - prev) / span)
            times[i] = (prev, prev + step)
    return [{'text': t, 'startMs': s, 'endMs': e} for t, (s, e) in zip(script, times)]


parts, out_words, clip_ranges = [], [], []
fps_of = {}  # source frame rate per clip, for frame-exact video trims
cursor = 0.0  # seconds in the joined (not yet sped-up) timeline
for idx, clip in enumerate(project['clips']):
    path = os.path.join(root, clip['file'])
    name = os.path.basename(clip['file'])
    words = words_by_clip[name]
    voiced, dur = energy(path)
    # a clip can pin its kept ranges (s) when the loudness map fails, e.g. constant road noise
    segs = clip.get("keep") or segments_for(words, voiced, dur)
    # snap every cut to the source's frame grid, so each video part lasts exactly as long as its
    # audio part; otherwise the picture drifts a few frames behind edit.json at every scene change
    # and the next scene's zoom and captions start before its picture does
    num, den = subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries',
                                        'stream=r_frame_rate', '-of', 'csv=p=0', path]).decode().strip().split('/')
    fr = float(num) / float(den)
    fps_of[path] = fr
    segs = [(round(s * fr) / fr, min(round(e * fr) / fr, int(dur * fr) / fr)) for s, e in segs]
    aligned = align(clip['line'], words, segs[-1][1] * 1000 - TAIL * 1000)
    start_of_clip = cursor

    def to_out(t_ms):
        t = t_ms / 1000
        acc = start_of_clip
        for s, e in segs:
            if t < s:
                return acc
            if t <= e:
                return acc + (t - s)
            acc += e - s
        return acc

    for w in aligned:
        out_words.append({
            'text': w['text'],
            'startMs': round(to_out(w['startMs']) / speed * 1000),
            'endMs': round(to_out(w['endMs']) / speed * 1000),
            'clip': idx,
        })
    for s, e in segs:
        parts.append((path, s, e))
        cursor += e - s
    clip_ranges.append({
        'clip': idx,
        'startMs': round(start_of_clip / speed * 1000),
        'endMs': round(cursor / speed * 1000),
        'cuts': [[round(s, 2), round(e, 2)] for s, e in segs],
    })
    print(f"{name}: {dur:.2f}s -> {sum(e - s for s, e in segs):.2f}s, {len(segs)} part(s)")

# one ffmpeg pass: trim every part, normalise, join, speed up
inputs, filters, labels = [], [], []
files = []
for path, s, e in parts:
    if path not in files:
        files.append(path)
        inputs += ['-i', path]
for k, (path, s, e) in enumerate(parts):
    fi = files.index(path)
    filters.append(
        f"[{fi}:v]trim=start_frame={round(s * fps_of[path])}:end_frame={round(e * fps_of[path])},setpts=PTS-STARTPTS,scale=1080:1920:flags=lanczos,setsar=1[v{k}];"
        f"[{fi}:a]atrim={s:.3f}:{e:.3f},asetpts=PTS-STARTPTS,aresample=48000,"
        f"afade=t=in:d=0.02,afade=t=out:st={max(0, e - s - 0.03):.3f}:d=0.03[a{k}]"
    )
    labels.append(f"[v{k}][a{k}]")
fc = ';'.join(filters) + ';' + ''.join(labels) + f"concat=n={len(parts)}:v=1:a=1[vc][ac];"
fc += f"[vc]setpts=PTS/{speed},fps=30[vo];[ac]atempo={speed}[ao]"
out = os.path.join(root, 'edited.mp4')
subprocess.run(['ffmpeg', '-y', '-v', 'error', *inputs, '-filter_complex', fc, '-map', '[vo]', '-map', '[ao]',
                '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k',
                out], check=True)
total = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out]))
json.dump({'durationMs': round(total * 1000), 'speed': speed, 'words': out_words, 'clips': clip_ranges},
          open(os.path.join(root, 'edit.json'), 'w'), indent=1, ensure_ascii=False)
print(f"edited.mp4: {total:.2f}s")
