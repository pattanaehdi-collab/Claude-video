# Claude-video: house style

The owner sells on Malaysian TikTok Shop as **@sifupat** and writes in Malay. Reply in Malay.

## Explainer videos: approved style (keep it for every new video)
The Careleaf Biotin video (commit after `02ffe40`) is the approved reference. Unless the owner asks otherwise,
build every new explainer in `src/explainer/script.ts` with the same settings:

- **Config:** `brand: '@sifupat'` (no icon), `disclaimer: '*Individual results may vary'`,
  `maxWordsPerChunk: 3`, `wordsPerSecond: 3.8`.
- **Subtitles:** at most 3 words on screen at a time. Use `|` in `text` to break at natural phrases
  (`'BRO PERASAN TAK|RAMBUT GUGUR|PENUH SIKAT?'`). `text` must match the spoken words.
- **Background:** cream with the newsprint texture (`Newsprint.tsx`). Don't go back to the grid.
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
  credit cost. Then run `python3 scripts/finish_voiceover.py take.mp3 words.json --speed 1.2`
  (pacing is **1.2x**), enable `voiceover`/`captions` in `script.ts`, update `voiceover.txt`, and render.
- **Compliance:** no medical claims (cure, stop hair loss, regrow, 100%). No dosage that isn't on the
  label. Remind the owner to turn on TikTok's "AI-generated content" label.
  Never post to social media without the owner's explicit approval.
- **Deliver:** render `out/explainer.mp4`, check a contact sheet of frames, send the video, then offer a
  caption with 3 options and 5–8 hashtags.
