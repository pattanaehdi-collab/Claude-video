# Skrip Style 2: Velto Nutrition, fokus BAU KETIAK

**Format:** video penerangan sains dengan grafik neon (Style 2), lebih kurang 49 saat, 1080×1920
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
> Sebab tu sekarang ada supplement yang bantu jaga bau ketiak dari dalam.
> Ni Velto, Body Deodorizing Supplement.
> Label dia sendiri tulis, Fresh Underarms. Ketiak lebih segar.
> Bukan ganti deodoran, tapi pelengkap dari dalam.
> Satu botol 30 biji. Kuncinya, ambil konsisten setiap hari.
> Kau pula, ketiak kau mula bau pukul berapa? Pagi, tengah hari, atau petang? Komen.
> Link di bawah. Follow untuk lagi rahsia pelik badan manusia.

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
| 7 | 20.6–24.0s | Sebab tu sekarang ada supplement yang bantu jaga bau ketiak dari **dalam**. | Hijau | Ikon **mentol**, kemudian **kapsul**, pil "Jaga dari dalam" |
| 8 | 24.0–27.6s | Ni **Velto**, Body Deodorizing Supplement. | Footage penuh | **Shot produk skrin penuh** (botol dalam tangan, dalam kereta). Pil "Velto Nutrition" dan "Body Deodorizing Supplement" |
| 9 | 27.6–32.0s | Label dia sendiri tulis, Fresh **Underarms**. Ketiak lebih **segar**. | Teal | **Close-up label** pada baris "Fresh Underarms" dalam kad neon. Pil besar "Fresh Underarms" dan ✓ hijau |
| 10 | 32.0–35.6s | Bukan ganti deodoran, tapi **pelengkap** dari dalam. | Biru | Perisai (label "Deodoran") + kapsul (label "Dari dalam"), pil "Pelengkap, bukan pengganti" |
| 11 | 35.6–40.0s | Satu botol **30** biji. Kuncinya, ambil **konsisten** setiap hari. | Merah | Kaunter **HARI 1 → 30**, ikon daun, bar "KONSISTEN" naik penuh |
| 12 | 40.0–45.0s | Kau pula, ketiak kau mula bau pukul berapa? Pagi, tengah hari, atau **petang**? **Komen**. | Oren | Tanda **?**, pil "Pagi", "Tengah hari" dan "Petang" keluar ikut sebutan, ikon **chat** |
| 13 | 45.0–49.5s | Link di bawah. **Follow** untuk lagi **rahsia** pelik badan manusia. | Ungu | **Kad akhir**: ikon Follow, pil "Follow", pil "Link di bawah" dengan anak panah |

Perkataan **tebal** ialah kata kunci yang bercahaya dalam kapsyen.
Penafian di bawah skrin: *"Visual hanya ilustrasi. Produk ini makanan tambahan, bukan ubat. Keputusan setiap individu berbeza."*

---

## Senarai shot footage (rakam menegak)

1. **Hook (babak 1):** angkat tangan dan hidu ketiak, muka berkerut. Dalam kereta pun sesuai. 3–4 saat.
2. **Produk hero (babak 8):** botol dalam tangan, label menghadap kamera, kereta sebagai latar (macam gambar produk), gerak perlahan ke depan. 4 saat.
3. **Close-up label (babak 9):** zoom ke baris ✓ *FRESH UNDERARMS* sahaja. Jangan tunjuk baris lain lama-lama, supaya fokus kekal pada ketiak. 4–5 saat.
4. (Pilihan) Buka penutup dan ambil sebiji kapsul dengan air. Boleh ganti babak 7 atau 11 jadi `video: 'card'`.

Babak lain ialah grafik neon sepenuhnya, dan audio voice-over tetap berjalan.

---

## Cara render

1. Sunting footage ikut urutan shot dan letak voice-over atasnya, kemudian eksport sebagai `public/input.mp4`.
2. `npm run transcribe` (perkataan dan masa ditulis ke `public/captions.json`).
3. Dalam `src/style2/plan2.ts`, tukar ke `export const STYLE2_MANUAL = VELTO_PLAN;` (import dari `./plans/velto`).
4. Laraskan `startMs`/`endMs` setiap babak ikut masa perkataan pertama ayatnya dalam `captions.json`. Masa dalam pelan cuma anggaran.
5. `npm run studio` untuk pratonton, kemudian `npm run render:style2`.

---

## Nota penting sebelum siar

- **Tuntutan:** skrip hanya guna tuntutan pada label (*Fresh Underarms, Beyond Deodorant*). Tiada tuntutan merawat atau menyembuhkan, dan tiada janji "hilang bau dalam X hari".
- **Fakta sains:** bau ketiak datang daripada bakteria yang memecahkan peluh. Ketiak panas dan lembap, jadi bakteria mudah membiak di situ. Penerangan dalam skrip sengaja dipermudahkan.
- **Bahan aktif:** kalau label belakang ada bahan utama, boleh tambah satu babak selepas babak 8. Ikut label sebenar.
- **Saiz bekas:** "30" pada label saya anggap 30 biji. Semak label dan betulkan skrip kalau lain.
