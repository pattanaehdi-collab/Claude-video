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

## Style 2 — neon infographic
A second edit style, in `src/style2/` (composition id **`Style2`**). It is based on a science-explainer reference video:
- **Captions under the graphics** (bottom of the safe area), max 3 words per page (`wordsPerPage`), split evenly so no word is left alone. Words not spoken yet are dim grey, turn white when spoken, and **keywords glow** in the scene's accent colour. Each line fades in with a short blur.
- **Story backgrounds** ("problem vs fresh"):
  - `rust` / `ember` (problem): warm dusty gradient, drifting haze, film grain, tiny bacteria floating around.
  - `velto` / `mint` (fresh): brand green / mint aurora, rising bubbles, mint leaves, soft light rays from the top.
  - The classic `blue`, `purple`, `red`, `teal`, `amber`, `green` star-field themes are still available.
- **Overlays per scene**: `lab: true` adds a lab-screen grid with HUD corners and a scan line; `microscope: true` puts the scene inside a glowing microscope lens.
- **Mint wipe transition**: each new scene rises from the bottom behind a glowing wavy mint edge (plus a whoosh).
- The footage is shown **full screen** (`video: 'full'`), inside a **glowing neon card** (`'card'`), or hidden behind a pure infographic scene (`'none'`, the audio keeps playing).
- **Neon line-art icons** (drawn 25% bigger than the plan size, `ICON_SCALE` in `Elements.tsx`) that draw themselves on: tooth, bone, crown, check, cross, cup, follow, arrowDown, warning, bulb, heart, star, question, chat, calendar.
- **Neon pill labels**, **progress bars** (e.g. `ENAMEL`), **day counters**.
- **End card**: a Follow icon, a `Follow` pill and a `Link di bawah` pill with a bouncing arrow (item `{type: 'follow'}`).
- Optional `@handle` watermark (bottom-left) and a small 16px disclaimer just under the bottom safe line (`handle`, `disclaimer` in the plan).

Use it the same way as Style 1: transcribe, then edit `STYLE2_MANUAL` in `src/style2/plan2.ts` (scenes, items, keywords, SFX). Leave it empty for the automatic version: one scene per sentence, cycling colours, with the Follow end card in the last 3 seconds.

```
npm run render:style2            # out/final-style2.mp4
npm run render:style2:safezone   # check the safe zones
```
