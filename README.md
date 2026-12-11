# Claude-video — Remotion edit (captions + motion graphics + SFX)

Vertical 1080×1920 edit built with [Remotion](https://remotion.dev), safe for **TikTok** and **Instagram Reels**.

## Pipeline
1. Put the source video at `public/input.mp4`.
2. `npm install`
3. `npm run transcribe`: local whisper.cpp (`large-v3-turbo`, Bahasa Melayu) → `public/captions.json` (word-level timings) + `public/video-meta.json`.
   Options: `-- --model medium --lang ms`
4. (Optional) Tune the edit by hand in `src/plan.ts` → `MANUAL_PLAN` (hook text, callouts, zooms, keywords, CTA, SFX cues).
5. `npm run studio` to preview, `npm run render:safezone` to check the safe zones, `npm run render` → `out/final.mp4`.

## What the edit includes
- **Captions**: TikTok-style word-by-word, active word highlighted in yellow, numbers/keywords in green.
- **Motion graphics**: hook title (first seconds), sticker callouts with emoji, punch-in zooms, progress bar, CTA end card.
- **Sound effects** (`public/sfx`, synthesized by `npm run sfx`, royalty-free): whoosh, pop, ding, click, impact, riser, sparkle.
- **Safe zones** (`src/safe-zone.ts`): the stricter of TikTok and IG Reels on each side:
  top 260px, bottom 520px, left 70px, right 160px. All text stays inside the 850×1140 safe box.
