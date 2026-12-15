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

---

## Explainer template (faceless "rajah" style)

A second composition, **`Explainer`**, for faceless explainer / soft-sell videos with no footage. It has a cream newsprint-textured background with a soft glow, big karaoke text at the top (max 3 words at a time, grey words turn dark as they are spoken, keywords in colour, a yellow highlighter), one big picture per sentence, a brand sticker (`@sifupat`), a disclaimer line, a progress bar and a `RAJAH 01 · …` footer. The approved house style is written down in `CLAUDE.md`.

### Cara guna (BM)
1. **Tulis skrip** dalam `src/explainer/script.ts`. Satu scene = satu ayat voiceover:
   ```ts
   {
     text: 'AIR MANI LELAKI|ANTARA TEMPAT|PALING BANYAK ZINK', // | = baris baru
     colors: {ZINK: 'green'},          // warna kata kunci
     marker: ['ZINK'],                 // highlighter kuning
     visual: {type: 'element', symbol: 'Zn', number: 30, name: 'ZINK', badge: 'PALING BANYAK', sideEmoji: '💪'},
     label: 'TINGGI ZINK',             // pill bawah gambar (optional)
     stamp: 'HARI-HARI?',              // cop merah senget (optional)
     glow: 'green',                    // warna cahaya belakang
   }
   ```
2. **Preview tanpa suara:** `npm run studio` → pilih `Explainer`. Masa setiap scene dikira automatik dari bilangan perkataan.
3. **Voiceover AI (paling senang):** tulis ayat yang dibaca dalam `public/explainer/voiceover.txt` (satu ayat satu baris, eja ikut bunyi, contoh `Kerlif`, `B tujuh`), kemudian `pip install edge-tts` dan `npm run voiceover` (pilihan: `-- --voice ms-MY-OsmanNeural` untuk suara lelaki, `-- --rate +10%` untuk lebih perlahan). Ini tulis `voiceover.mp3` dan `captions.json` terus, tak perlu whisper.
   **Atau suara sendiri:** letak `public/explainer/voiceover.mp3`, jalankan `npm run transcribe:vo`, kemudian buka komen `voiceover` + `captions` dalam `script.ts`. Teks akan bertukar warna ikut suara, perkataan demi perkataan. Pastikan `text` sama dengan apa yang disebut (ejaan sikit lain tak apa).
4. **Gambar produk:** letak PNG tanpa background dalam `public/explainer/`, dan guna `visual: {type: 'product', src: 'explainer/produk.png'}`.
5. **Render:** `npm run render:explainer` → `out/explainer.mp4` (`npm run render:explainer:safezone` untuk semak safe zone).

### Visual types
| type | Example | What it does |
|---|---|---|
| `emoji` | `{type:'emoji', emoji:'🍌', anim:'droop'}` | big sticker emoji; anim `pop` `bounce` `wiggle` `droop` `float` |
| `emojiRow` | `{type:'emojiRow', items:['🍞','🍛'], cross:true}` | appear one by one with the voice, red ❌ at the end |
| `swarm` | `{type:'swarm', emoji:['📷','🎵']}` | emojis swimming across |
| `element` | `{type:'element', symbol:'Zn', number:30, name:'ZINK'}` | periodic-table tile + badge |
| `meter` | `{type:'meter', label:'Zn', from:64, to:28, drops:true}` | jar draining/filling with % |
| `battery` | `{type:'battery', from:17, to:96}` | phone battery, red → green |
| `counter` | `{type:'counter', to:48, suffix:'%'}` | big number counting up when the number is spoken |
| `product` | `{type:'product', src:'explainer/produk.png', caption:'SEBIJI SEHARI'}` | product with rotating sun rays |
| `image` | `{type:'image', src:'explainer/ikon.png'}` | any picture with sticker outline |
| `illustration` | `{type:'illustration', name:'comb-shock'}` | animated SVG drawing: `comb-shock` (comb full of hair + shocked man), `thinning-head` (hair on top thinning), `brittle-hair` (strand snapping under a magnifier), `week-1`…`week-4` (4-week calendar ticking off), `creaky-knee` (knee with KRAT! KRUP!) |
| `clip` | `{type:'clip', src:'explainer/klip.mp4', startFrom:1}` | video clip (e.g. from Google Flow / Veo), muted, in a rounded frame; holds its last frame if shorter than the scene |

**ElevenLabs voice:** after generating a take, `python3 scripts/finish_voiceover.py take.mp3 words.json --speed 1.2` writes a 1.2x `voiceover.mp3` and matching `captions.json` (add `--out public/explainer/<produk>`). Finished videos are kept in `src/explainer/videos/` and registered in `src/Root.tsx` (e.g. composition `Explainer-Careleaf`).

Colours: `green red orange yellow purple blue pink teal gray` or any `#hex`.
Files: `src/explainer/` (`script.ts` content, `Explainer.tsx` layout, `KaraokeTitle.tsx` text, `visuals.tsx` pictures, `timing.ts` voice sync, `theme.ts` colours).
