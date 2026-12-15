import type {ExplainerConfig} from './types';

/*
 * CURRENT EXPLAINER: Pentavite Mixed Collagen with Blood Orange (chewable tablet).
 * House style: see CLAUDE.md. Finished videos live in src/explainer/videos/.
 *
 * One scene = one sentence of the voiceover. `text` is exactly what is spoken (numbers may be
 * written as digits); `|` marks where an on-screen chunk ends (max 3 words per chunk).
 * The product footage (public/explainer/pentavite/produk.mp4) is shown muted in the product scenes.
 *
 * VOICEOVER (public/explainer/pentavite/voiceover.txt, same words):
 *   Apa jadi kalau umur dah enam puluh, tapi makan kolagen hari-hari?
 *   Minggu satu, badan baru nak adapt, kulit dah tak rasa kering macam kertas.
 *   Minggu dua, proses sintesis start.
 *   Muka nampak moist, garis halus pun segan nak muncul.
 *   Minggu tiga, paling best, sendi rasa longgar sikit.
 *   Nak solat, nak jalan jauh pun tak ketat dah.
 *   Minggu empat, rambut dah tak banyak gugur kat lantai.
 *   Bila dah masuk enam puluh ni, kulit makin nipis, sendi pun dah mula bunyi krat krup.
 *   Tu tandanya badan dah haus kolagen.
 *   Saya cadangkan Pentavite kolagen ni.
 *   Ada blood orange, ekstrak buah delima, sembilan ratus miligram fish collagen peptide, dan rasberi juga.
 *   Untuk wanita dan lelaki yang nak nampak awet muda, ada masalah sendi dan rambut gugur, memang sesuai.
 *   Satu hari cukup ambil satu biji saja selepas makan.
 *   Dan satu botol ni pun cukup untuk satu bulan.
 *   Rasa dia pun tak pahit, tapi rasa masam manis buah rasberi.
 *   Tapi nak lagi jimat, boleh ambil tiga botol untuk satu harga.
 *   Boleh ambil berbulan-bulan.
 *   So kalau korang masih ada rezeki, beg kuning dekat bawah tu boleh tolong korang.
 */
const CLIP = 'explainer/pentavite/produk.mp4';

export const EXPLAINER: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,

  voiceover: 'explainer/pentavite/voiceover.mp3',
  captions: 'explainer/pentavite/captions.json',

  scenes: [
    // ── HOOK ─────────────────────────────────────────────
    {
      text: 'APA JADI KALAU|UMUR DAH 60|TAPI MAKAN KOLAGEN|HARI-HARI?',
      colors: {'60': 'red', KOLAGEN: 'pink'},
      marker: ['HARI-HARI?'],
      visual: {type: 'illustration', name: 'elders-collagen'},
      stamp: 'HARI-HARI?',
      glow: 'pink',
      sfx: 'whoosh',
    },
    // ── WEEK BY WEEK ─────────────────────────────────────
    {
      text: 'MINGGU SATU|BADAN BARU|NAK ADAPT|KULIT DAH TAK|RASA KERING|MACAM KERTAS',
      colors: {SATU: 'orange', KERING: 'red'},
      visual: {type: 'illustration', name: 'week-1-moist'},
      label: 'KULIT TAK KERING',
      glow: 'orange',
    },
    {
      text: 'MINGGU DUA|PROSES SINTESIS|START',
      colors: {DUA: 'orange', SINTESIS: 'purple'},
      marker: ['SINTESIS'],
      visual: {type: 'illustration', name: 'week-2'},
      label: 'SINTESIS KOLAGEN',
      glow: 'purple',
    },
    {
      text: 'MUKA NAMPAK MOIST|GARIS HALUS PUN|SEGAN NAK MUNCUL',
      colors: {MOIST: 'blue', HALUS: 'pink'},
      marker: ['MOIST'],
      visual: {type: 'emojiRow', items: ['💧', '😊', '✨']},
      glow: 'blue',
      sfx: 'sparkle',
    },
    {
      text: 'MINGGU TIGA|PALING BEST|SENDI RASA|LONGGAR SIKIT',
      colors: {TIGA: 'orange', SENDI: 'green', LONGGAR: 'green'},
      visual: {type: 'illustration', name: 'week-3'},
      label: 'SENDI LONGGAR',
      glow: 'green',
    },
    {
      text: 'NAK SOLAT|NAK JALAN JAUH|PUN TAK KETAT DAH',
      colors: {SOLAT: 'green', JALAN: 'teal'},
      visual: {type: 'illustration', name: 'solat-walk'},
      glow: 'teal',
    },
    {
      text: 'MINGGU EMPAT|RAMBUT DAH TAK|BANYAK GUGUR|KAT LANTAI',
      colors: {EMPAT: 'orange', RAMBUT: 'purple', GUGUR: 'red'},
      visual: {type: 'illustration', name: 'week-4-floor'},
      label: 'KURANG GUGUR',
      glow: 'orange',
    },
    // ── PROBLEM ──────────────────────────────────────────
    {
      text: 'BILA DAH MASUK|60 NI|KULIT MAKIN NIPIS|SENDI PUN DAH|MULA BUNYI|KRAT KRUP',
      colors: {NIPIS: 'red', KRAT: 'red', KRUP: 'red'},
      marker: ['NIPIS'],
      visual: {type: 'illustration', name: 'creaky-knee-skin'},
      glow: 'red',
      sfx: 'impact',
    },
    {
      text: 'TU TANDANYA|BADAN DAH HAUS|KOLAGEN',
      colors: {HAUS: 'red', KOLAGEN: 'pink'},
      marker: ['HAUS'],
      visual: {type: 'battery', from: 80, to: 12},
      label: 'KOLAGEN',
      glow: 'red',
    },
    // ── PRODUCT (footage, muted) ─────────────────────────
    {
      text: 'SAYA CADANGKAN|PENTAVITE KOLAGEN NI',
      colors: {PENTAVITE: 'pink', KOLAGEN: 'pink'},
      marker: ['PENTAVITE'],
      visual: {type: 'clip', src: CLIP, width: 500, height: 600, startFrom: 16.8},
      glow: 'pink',
      sfx: 'sparkle',
    },
    {
      text: 'ADA BLOOD ORANGE|EKSTRAK BUAH DELIMA|900MG|FISH COLLAGEN PEPTIDE|DAN RASBERI JUGA',
      colors: {BLOOD: 'red', ORANGE: 'orange', DELIMA: 'red', '900MG': 'pink', COLLAGEN: 'pink', RASBERI: 'pink'},
      visual: {type: 'illustration', name: 'ingredients'},
      label: 'FISH COLLAGEN PEPTIDE',
      glow: 'pink',
    },
    {
      text: 'UNTUK WANITA|DAN LELAKI|YANG NAK NAMPAK|AWET MUDA|ADA MASALAH SENDI|DAN RAMBUT GUGUR|MEMANG SESUAI',
      colors: {WANITA: 'pink', LELAKI: 'blue', AWET: 'green', MUDA: 'green'},
      marker: ['SESUAI'],
      visual: {type: 'emojiRow', items: ['👩', '👨', '✨']},
      glow: 'purple',
    },
    {
      text: 'SATU HARI CUKUP|AMBIL SATU BIJI|SAJA SELEPAS MAKAN',
      colors: {BIJI: 'pink'},
      marker: ['BIJI'],
      visual: {type: 'clip', src: CLIP, width: 500, height: 600, startFrom: 6.4},
      label: '1 BIJI SEHARI',
      glow: 'pink',
    },
    {
      text: 'DAN SATU BOTOL|NI PUN CUKUP|UNTUK SATU BULAN',
      colors: {BOTOL: 'pink', BULAN: 'green'},
      visual: {type: 'clip', src: CLIP, width: 500, height: 600, startFrom: 13},
      label: '1 BOTOL = 1 BULAN',
      glow: 'green',
    },
    {
      text: 'RASA DIA PUN|TAK PAHIT|TAPI RASA|MASAM MANIS|BUAH RASBERI',
      colors: {PAHIT: 'red', MASAM: 'pink', MANIS: 'pink', RASBERI: 'pink'},
      visual: {type: 'emoji', emoji: '😋', anim: 'bounce'},
      label: 'MASAM MANIS',
      glow: 'pink',
    },
    {
      text: 'TAPI NAK|LAGI JIMAT|BOLEH AMBIL|3 BOTOL|UNTUK SATU HARGA',
      colors: {JIMAT: 'green', '3': 'orange', BOTOL: 'orange'},
      marker: ['JIMAT'],
      visual: {type: 'counter', to: 3, color: 'orange'},
      label: 'BOTOL · SATU HARGA',
      glow: 'orange',
      sfx: 'ding',
    },
    {
      text: 'BOLEH AMBIL|BERBULAN-BULAN',
      colors: {'BERBULAN-BULAN': 'green'},
      visual: {type: 'illustration', name: 'month-tear'},
      glow: 'green',
    },
    // ── CTA ──────────────────────────────────────────────
    {
      text: 'SO KALAU KORANG|MASIH ADA REZEKI|BEG KUNING|DEKAT BAWAH TU|BOLEH TOLONG KORANG',
      colors: {KUNING: 'yellow', REZEKI: 'green'},
      marker: ['KUNING'],
      visual: {type: 'clip', src: CLIP, width: 500, height: 600, startFrom: 17.6},
      label: 'BEG KUNING 👇',
      glow: 'yellow',
    },
  ],
};
