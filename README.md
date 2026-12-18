# Claude-video — Remotion edit (captions + motion graphics + SFX)

Vertical 1080×1920 edit built with [Remotion](https://remotion.dev), safe for **TikTok** and **Instagram Reels**.

## Pipeline
1. Put the source video at `public/input.mp4`.
2. `npm install` and `pip install -r requirements.txt` (sherpa-onnx, auto-editor, yt-dlp). FFmpeg must be on PATH.
3. `npm run setup:models`: downloads Whisper small + Silero VAD from the k2-fsa/sherpa-onnx GitHub release `asr-models` into `.whisper/`.
4. `npm run transcribe`: sherpa-onnx Whisper small + Silero VAD, one entry per sentence, with padding so sentence ends are never cut →
   `public/transcript.json` + `public/transcript.srt` (per sentence), `public/captions.json` (word level), `public/video-meta.json`.
   Options: `npm run transcribe -- path/to/video.mp4 --lang ms` (`--lang ''` = auto-detect). The old whisper.cpp path is `npm run transcribe:cpp`.
   Note: this model has no token timestamps, so word times inside a sentence are estimated from word length.
5. (Optional) Tune the edit by hand in `src/plan.ts` → `MANUAL_PLAN` (hook text, callouts, zooms, keywords, CTA, SFX cues).
6. `npm run studio` to preview, `npm run render:safezone` to check the safe zones, `npm run render` → `out/final.mp4`.

## What the edit includes
- **Captions**: TikTok-style word-by-word, active word highlighted in yellow, numbers/keywords in green.
- **Motion graphics**: hook title (first seconds), sticker callouts with emoji, punch-in zooms, progress bar, CTA end card.
- **Sound effects** (`public/sfx`, synthesized by `npm run sfx`, royalty-free): whoosh, pop, ding, click, impact, riser, sparkle.
- **Safe zones** (`src/safe-zone.ts`): the stricter of TikTok and IG Reels on each side:
  top 260px, bottom 520px, left 70px, right 160px. All text stays inside the 850×1140 safe box.
