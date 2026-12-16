# Skrip Style 2: Velto Nutrition, Body Deodorizing Supplement

**Format:** video penerangan sains dengan grafik neon (Style 2), lebih kurang 49 saat, 1080×1920
**Pelan babak (kod):** `src/style2/plans/velto.ts`
**Nada:** santai macam kawan bercerita, rasa ingin tahu ("rahsia pelik badan manusia")

---

## Skrip voice-over (baca terus)

> Kenapa ketiak masih bau, walaupun pagi tadi dah pakai deodoran?
> Padahal, peluh sebenarnya tak berbau.
> Yang bau tu sebenarnya bakteria kat kulit,
> yang pecahkan peluh, jadi bau busuk.
> Deodoran cuma tutup bau dekat permukaan je.
> Tapi bau badan bukan dari ketiak je. Nafas dan kawasan sulit pun sama.
> Sebab tu sekarang ada supplement yang bantu jaga bau badan dari dalam.
> Ni Velto, Body Deodorizing Supplement.
> Satu botol, tiga fokus: ketiak, kawasan sulit, dan nafas lebih segar.
> Bukan ganti deodoran, tapi pelengkap dari dalam.
> Satu botol 30 biji. Kuncinya, ambil konsisten setiap hari.
> Kau pula, bau mana yang paling buat kau tak yakin? Cuba komen.
> Link di bawah. Follow untuk lagi rahsia pelik badan manusia.

---

## Susunan babak

| # | Masa (anggaran) | Voice-over | Warna babak | Visual Style 2 |
|---|---|---|---|---|
| 1 | 0.0–3.8s | Kenapa **ketiak** masih **bau**, walaupun pagi tadi dah pakai **deodoran**? | Biru | Footage dalam **kad neon** (ketiak dihidu, muka berkerut). Pil "Dah pakai deodoran", kemudian pil merah "Masih bau?!" |
| 2 | 3.8–6.6s | Padahal, **peluh** sebenarnya tak berbau. | Merah | Ikon **titisan peluh** neon besar, ✓ hijau, pil "Peluh = tak berbau" |
| 3 | 6.6–9.4s | Yang bau tu sebenarnya **bakteria** kat kulit, | Teal | 4 ikon **bakteria** muncul satu-satu (rasa membiak), pil "Bakteria" |
| 4 | 9.4–12.4s | yang pecahkan peluh, jadi bau **busuk**. | Oren | Titisan + bakteria + ikon **bau** (garis berombak), pil "Peluh + bakteria = bau" |
| 5 | 12.4–15.4s | Deodoran cuma tutup bau dekat **permukaan** je. | Ungu | Ikon **perisai**, bar "PERMUKAAN JE" naik ke 35% sahaja |
| 6 | 15.4–20.0s | Tapi bau badan bukan dari ketiak je. **Nafas** dan kawasan **sulit** pun sama. | Merah | Ikon bau di tengah, pil "Ketiak", "Nafas" dan "Kawasan sulit" keluar ikut sebutan |
| 7 | 20.0–23.4s | Sebab tu sekarang ada supplement yang bantu jaga bau badan dari **dalam**. | Hijau | Ikon **mentol**, kemudian **kapsul**, pil "Jaga dari dalam" |
| 8 | 23.4–27.0s | Ni **Velto**, Body Deodorizing Supplement. | Footage penuh | **Shot produk skrin penuh** (botol dalam tangan, macam gambar ini). Pil "Velto Nutrition" dan "Body Deodorizing Supplement" |
| 9 | 27.0–33.0s | Satu botol, tiga fokus: ketiak, kawasan sulit, dan nafas lebih **segar**. | Teal | Footage close-up label dalam **kad neon**. 3 pil muncul ikut sebutan: "Ketiak lebih segar", "Kawasan sulit lebih segar", "Nafas lebih segar" |
| 10 | 33.0–36.6s | Bukan ganti deodoran, tapi **pelengkap** dari dalam. | Biru | Perisai (label "Deodoran") di kiri, kapsul (label "Dari dalam") di kanan, pil "Pelengkap, bukan pengganti" |
| 11 | 36.6–41.0s | Satu botol **30** biji. Kuncinya, ambil **konsisten** setiap hari. | Merah | Kaunter **HARI 1 → 30**, ikon daun, bar "KONSISTEN" naik penuh |
| 12 | 41.0–44.6s | Kau pula, bau mana yang paling buat kau tak yakin? Cuba **komen**. | Oren | Tanda **?** neon, ikon **chat**, pil "Komen di bawah" |
| 13 | 44.6–49.5s | Link di bawah. **Follow** untuk lagi **rahsia** pelik badan manusia. | Ungu | **Kad akhir**: ikon Follow, pil "Follow", pil "Link di bawah" dengan anak panah |

Perkataan **tebal** ialah kata kunci yang bercahaya dalam kapsyen. Ia dah disenaraikan dalam `keywords` di pelan.
Penafian di bawah skrin: *"Visual hanya ilustrasi. Produk ini makanan tambahan, bukan ubat. Keputusan setiap individu berbeza."*

---

## Senarai shot footage (rakam dengan telefon, menegak)

1. **Hook (babak 1):** seseorang angkat tangan dan hidu ketiak, muka berkerut. Dalam kereta pun sesuai, sama macam gambar produk. 3–4 saat.
2. **Produk hero (babak 8):** botol dalam tangan, label menghadap kamera, kereta sebagai latar (macam gambar ini), gerak perlahan ke depan. 4 saat.
3. **Close-up label (babak 9):** kamera perlahan-lahan menyusur senarai ✓ *Fresh Underarms / Fresh Intimate Area / Fresher Breath*. 6 saat.
4. (Pilihan) Buka penutup dan keluarkan sebiji kapsul, ambil dengan air. Boleh ganti babak 7 atau 11 jadi `video: 'card'`.

Babak 2–7 dan 10–13 ialah grafik neon sepenuhnya, jadi footage tak diperlukan. Audio voice-over tetap berjalan.

---

## Cara render

1. Sunting footage ikut urutan shot dan letak voice-over atasnya, kemudian eksport sebagai `public/input.mp4`.
2. `npm run transcribe` (perkataan dan masa ditulis ke `public/captions.json`).
3. Dalam `src/style2/plan2.ts`, tukar ke: `export const STYLE2_MANUAL = VELTO_PLAN;` (import dari `./plans/velto`).
4. Laraskan `startMs`/`endMs` setiap babak ikut masa perkataan pertama ayatnya dalam `captions.json`. Masa dalam pelan cuma anggaran.
5. `npm run studio` untuk pratonton, kemudian `npm run render:style2`.

---

## Nota penting sebelum siar

- **Tuntutan:** skrip hanya ulang apa yang tertulis pada label (*Beyond deodorant, fresh underarms, fresh intimate area, fresher breath, 30 dietary supplement*). Tiada tuntutan merawat atau menyembuhkan, dan tiada janji "hilang bau dalam X hari". Jangan tambah tuntutan perubatan.
- **Bahan aktif:** gambar tak tunjuk senarai bahan. Kalau label belakang ada bahan utama (contohnya klorofil atau probiotik), satu babak boleh ditambah selepas babak 8 (contohnya "Kandungan utama: ___") macam babak "hydroxyapatite" dalam video rujukan. Pastikan ikut label sebenar.
- **Saiz bekas:** "30" pada label saya anggap 30 biji. Semak label dan betulkan skrip kalau lain.
- Bau badan dari bakteria memecahkan peluh ialah fakta sains umum. Penerangan dalam skrip sengaja dipermudahkan.
