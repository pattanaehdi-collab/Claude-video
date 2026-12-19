# Claude-video: house style

The owner sells on Malaysian TikTok Shop as **@sifupat** and writes in Malay. Reply in Malay.

## Explainer videos: approved style (keep it for every new video)
The Careleaf Biotin video (`src/explainer/videos/careleaf-biotin.ts`) is the approved reference. Unless
the owner asks otherwise, build every new explainer in `src/explainer/script.ts` with the same settings.

**One folder per video.** Before starting a new video, move the current `script.ts` config into
`src/explainer/videos/<produk>.ts` (export a new name), move its assets into `public/explainer/<produk>/`,
and register it in `EXPLAINER_CONFIGS` in `src/Root.tsx` (e.g. `Explainer-Careleaf`) so it can still be
re-rendered. The new video's assets go in `public/explainer/<produk>/`.

- **Config:** `brand: '@sifupat'` (no icon), `disclaimer: '*Individual results may vary'`,
  `maxWordsPerChunk: 3`, `wordsPerSecond: 3.8`.
- **Subtitles:** at most 3 words on screen at a time. Use `|` in `text` to break at natural phrases
  (`'BRO PERASAN TAK|RAMBUT GUGUR|PENUH SIKAT?'`). `text` must match the spoken words.
- **Subtitle position:** just above the picture (`TITLE_BOTTOM` 760 in `Explainer.tsx`, 700 for product/clip/meter scenes).
- **Frame box + presenter:** only in **Style 1** (below).
- **Background:** cream with the newsprint texture (`Newsprint.tsx`). Don't go back to the grid.
- **Owner's footage:** if the owner sends product footage, show it muted with `{type: 'clip', width: 500,
  height: 600, startFrom: <s>}` in the product scenes, choosing the seconds where the label is clear.
- **Pictures:** one big visual per sentence. Prefer custom SVG illustrations (`illustrations.tsx`:
  ink outline, flat colours, drop shadow, animated to the voice) for the problem scenes, and emoji or
  stickers for the rest. The product PNG (background removed) goes in the product and CTA scenes.
- **Script shape (~13 sentences, ~35–40 s):** hook question, then a normal fact, then the problem, then
  the science (ingredient or vitamin), then the deficiency, then "takkan nak... hari-hari?", then
  "Cara senang: <produk>", then the key numbers, then extras, then flavour/sugar/halal, then "Mula jaga...",
  then the CTA "Tekan beg kuning sebelum habis stok!".
- **Audience:** whoever the owner names (the last video was for men: "Bro", "rambut kau").
- **Voice:** ElevenLabs, voice **Ashraf** (`NHFTLozDZneDWyQjRGAO`), model `eleven_v4`, Starter plan
  (commercial licence). Write numbers as spoken words ("sepuluh ribu mikrogram"). Tell the owner the
  credit cost. If the speech result has no `words`, transcribe the take with `creative_transcribe_audio`
  (eleven_scribe_v1, 0 credits so far) and use its `words_download_url`. Then run
  `python3 scripts/finish_voiceover.py take.mp3 words.json --speed 1.2 --out public/explainer/<produk>`
  (pacing is **1.2x**), enable `voiceover`/`captions` in `script.ts`, update `voiceover.txt`, and render.
- **Compliance:** no medical claims (cure, stop hair loss, regrow, 100%). No dosage that isn't on the
  label. Remind the owner to turn on TikTok's "AI-generated content" label.
  Never post to social media without the owner's explicit approval.
- **Owner's script:** if the owner gives their own script, use it word for word (fix only obvious typos)
  and point out any risky claims instead of rewriting them.
- **Deliver:** render `out/<produk>.mp4`, check a contact sheet of frames, send the video, then offer a
  caption with 3 options and 5–8 hashtags.

## Style 1 (when the owner says "style 1")
The Careleaf Shilajit Gummies video (`out/shilajit.mp4`, config in `src/explainer/videos/careleaf-shilajit.ts`) is the approved reference. Everything above still applies (3-word subtitles,
newsprint background, compliance), plus:
- **Voice:** the owner's own cloned voice **Sifupat** (`ybasyMeTACqD3y4zRU9s`), model `eleven_v4`, not Ashraf.
  Same workflow as above (2 takes, tell the owner the credit cost), but pacing is **1.3x**:
  `finish_voiceover.py --speed 1.3`. (The Shilajit reference itself was made at 1.2x with Ashraf.)
- `frameBox: true`: a black square outline in the middle of the screen for the whole video; subtitles sit
  above it and every picture sits inside it.
- `presenter: true`: the 2D man (black blazer, yellow t-shirt) in the bottom-right corner, size 450, pointing
  at the box. His mouth follows the voiceover loudness (lip sync), so it only works once the voice exists.
- Problem scenes: custom 2D ink-outline icons drawn big enough to fill the box (e.g. `ManBoobs`, `BellyFat`,
  `SaggyArm` at size ~800 in `icons-men.tsx`). If the opening line repeats ("Ini... Ini... Dan ini pun..."),
  give each repeat its own scene and icon.
- Owner's product footage, muted, in the product and CTA scenes.
- Workflow: show a draft contact sheet of every scene first (no voice, no render), then generate the voice
  and render only when the owner approves.
