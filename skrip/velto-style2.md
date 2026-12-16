# Skrip Style 2: Velto Nutrition, fokus BAU KETIAK

**Format:** video penerangan sains dengan grafik neon (Style 2), lebih kurang 47.5 saat, 1080×1920
**Pelan babak (kod):** `src/style2/plans/velto.ts`
**Fokus:** ketiak sahaja. Nafas dan kawasan sulit tidak disebut langsung.
**Nada:** santai macam kawan bercerita, rasa ingin tahu ("rahsia pelik badan manusia")

---

## Skrip voice-over (baca terus)

> Kenapa ketiak masih bau, walaupun pagi tadi dah pakai deodoran?
> Padahal, peluh sebenarnya tak berbau.
> Yang bau tu sebenarnya bakteria kat ketiak,
> yang pecahkan peluh, jadi bau busuk.
> Ketiak pula panas dan lembap, tempat bakteria paling suka membiak.
> Deodoran cuma tutup bau dekat permukaan, sebab tu petang dah bau balik.
> Nah, kena guna Velto ni.
> Sebab dalam ni ada parsley, peppermint dan klorofilin.
> Yang paling penting, halal dan ada lab test.
> Sehari kau ambil satu biji je, satu botol ni cukup untuk tiga puluh hari.
> Amalkan secara konsisten sekurang-kurangnya dua ke tiga minggu untuk korang nampak hasil.
> Kalau tak nak orang tegur bau busuk, klik beg kuning dekat bawah ni.

---

## Susunan babak

| # | Masa (anggaran) | Voice-over | Warna | Visual Style 2 |
|---|---|---|---|---|
| 1 | 0.0–3.8s | Kenapa **ketiak** masih **bau**, walaupun pagi tadi dah pakai **deodoran**? | Biru | Footage dalam **kad neon** (hidu ketiak, muka berkerut). Pil "Dah pakai deodoran", kemudian pil merah "Masih bau?!" |
| 2 | 3.8–6.6s | Padahal, **peluh** sebenarnya tak berbau. | Merah | Ikon **titisan peluh** neon besar, ✓ hijau, pil "Peluh = tak berbau" |
| 3 | 6.6–9.4s | Yang bau tu sebenarnya **bakteria** kat ketiak, | Teal | 3 ikon **bakteria** muncul satu-satu, pil "Bakteria ketiak" |
| 4 | 9.4–12.4s | yang pecahkan peluh, jadi bau **busuk**. | Oren | Titisan + bakteria + ikon **bau**, pil "Peluh + bakteria = bau" |
| 5 | 12.4–16.4s | Ketiak pula **panas** dan **lembap**, tempat bakteria paling suka **membiak**. | Merah | Ikon **amaran**, bar "PANAS & LEMBAP" naik hampir penuh, 4 bakteria kecil muncul berderet (membiak) |
| 6 | 16.4–20.6s | Deodoran cuma tutup bau dekat **permukaan**, sebab tu **petang** dah bau balik. | Ungu | Ikon **perisai**, bar "PERMUKAAN JE" naik ke 35% sahaja, pil merah "Petang bau balik" |
| 7 | 20.6–23.2s | Nah, kena guna **Velto** ni. | Footage penuh | **Klip produk skrin penuh** (`broll/velto-product.mp4`, saat 3.5–6.1: close-up botol). Pil "Velto Nutrition" dan "Body Deodorizing Supplement" |
| 8 | 23.2–27.6s | Sebab dalam ni ada **parsley**, **peppermint** dan **klorofilin**. | Hijau | 3 ikon neon keluar ikut sebutan: daun "Parsley", daun "Peppermint", titisan "Klorofilin" |
| 9 | 27.6–31.0s | Yang paling penting, **halal** dan ada **lab test**. | Teal | Perisai ✓ "Halal" + kelalang makmal "Lab test" |
| 10 | 31.0–33.6s | Sehari kau ambil **satu biji** je, | Biru | Ikon **kapsul** besar, pil "1 biji sehari" |
| 11 | 33.6–36.8s | satu botol ni cukup untuk **tiga puluh hari**. | Merah | **Klip produk** dalam **kad neon** di kiri (saat 4.6–7.8), kaunter **HARI 1 → 30** di kanan, pil "1 botol = 30 hari" |
| 12 | 36.8–42.0s | Amalkan secara **konsisten** sekurang-kurangnya dua ke tiga **minggu** untuk korang nampak **hasil**. | Ungu | Ikon **kalendar**, bar "KONSISTEN" naik penuh, pil "Sekurang-kurangnya 2–3 minggu" |
| 13 | 42.0–47.5s | Kalau tak nak orang tegur bau **busuk**, klik **beg kuning** dekat bawah ni. | Oren | **Klip produk** dalam kad neon di kanan (saat 0–5.5, tangan tunjuk botol), ikon bau dipangkah merah, ikon **beg kuning** neon, pil kuning "Klik beg kuning" dengan anak panah ke bawah kiri (tempat beg kuning TikTok Shop) |

Perkataan **tebal** ialah kata kunci yang bercahaya dalam kapsyen.
Penafian di bawah skrin: *"Visual hanya ilustrasi. Produk ini makanan tambahan, bukan ubat. Keputusan setiap individu berbeza."*

---

## Senarai shot footage (rakam menegak)

1. **Hook (babak 1):** angkat tangan dan hidu ketiak, muka berkerut. Dalam kereta pun sesuai. 3–4 saat.
2. **Bahagian produk:** guna klip `public/broll/velto-product.mp4` (8 saat, botol dalam tangan dalam kereta, sudah ada dalam projek). Klip ini dipotong automatik untuk babak 7, 11 dan 13, dan bunyinya dimatikan. Jadi footage produk **tak perlu** disunting masuk ke `input.mp4`.
3. (Pilihan) Keluarkan sebiji kapsul dan ambil dengan air. Boleh ganti babak 10 jadi `video: 'card'`.

Babak lain ialah grafik neon sepenuhnya, dan audio voice-over tetap berjalan.

---

## Voiceover

- Suara **Rizq Khalid** (ElevenLabs, model eleven_v4), 2 take:
  - `public/vo/velto-rizq-take1.mp3` (43.5s), yang **dipakai** dalam video;
  - `public/vo/velto-rizq-take2.mp3` (43.0s), simpanan.
- Masa setiap perkataan dari ElevenLabs ada dalam `public/vo/velto-rizq-take1.captions.json`. Babak dan kapsyen dah diselaraskan dengan take 1.

## Cara render

```
npm run render:velto      # out/velto-style2.mp4
```

Pratonton: `npm run studio`, pilih komposisi **VeltoStyle2**.
Babak 1 sekarang grafik neon (ikon bau dan "Masih bau?!"). Kalau ada footage "hidu ketiak", letak dalam `public/broll/` dan tukar babak 1 jadi `video: 'card'` dengan `src`.

## Nota penting sebelum siar

- **Halal dan lab test:** ayat ini datang daripada anda. Pastikan ada sijil halal dan laporan ujian makmal yang sah sebelum siar, kerana penonton (dan TikTok Shop) mungkin minta bukti.
- **"Nampak hasil dalam 2–3 minggu":** ini tuntutan hasil. Penafian *"Keputusan setiap individu berbeza"* sudah ada di skrin. Pastikan ayat ini selari dengan apa yang pengeluar sendiri benarkan.
- **Bahan:** parsley, peppermint dan klorofilin. Semak ejaan dan pastikan sama dengan senarai bahan pada label.
- **Kapsyen:** ejaan biasa dibetulkan secara automatik dalam kapsyen ("bek" jadi "beg", "nih" jadi "ni", ejaan klorofilin). Semak `captions.json` selepas transcribe kalau Whisper salah dengar nama bahan.
- **Fakta sains:** bau ketiak datang daripada bakteria yang memecahkan peluh. Ketiak panas dan lembap, jadi bakteria mudah membiak di situ. Penerangan dalam skrip sengaja dipermudahkan.
