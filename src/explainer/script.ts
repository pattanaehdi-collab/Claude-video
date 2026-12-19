import type {ExplainerConfig} from './types';

/*
 * CURRENT EXPLAINER: Nature's Key Biotin Gummies (10000 mcg, 60 gummies, orange).
 * STYLE 1 (frame box + presenter), voice Sifupat, take 1, 1.3x. Script: the owner's, word for word
 * ("100 ringgit" spoken as "seratus ringgit").
 * Risky lines flagged to the owner (kept as written): "bertompok, ambil biotin", "lebih tebal dan
 * lebih kuat"; "dua biji sehari" and "tujuh lagi nutrien" must match the label.
 *
 * VOICEOVER (public/explainer/biotin-natureskey/voiceover.txt)
 */
const BOTOL = 'explainer/biotin-natureskey/produk.mp4';
const BALANG = 'explainer/biotin-natureskey/produk2.mp4';

export const EXPLAINER: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/biotin-natureskey/voiceover.mp3',
  captions: 'explainer/biotin-natureskey/captions.json',

  scenes: [
    {
      text: 'KALAU RAMBUT KAU|DAH MULA|BERTOMPOK|AMBIL BIOTIN',
      colors: {BERTOMPOK: 'red', BIOTIN: 'green'},
      marker: ['BIOTIN'],
      visual: {type: 'illustration', name: 'thinning-head'},
      visualScale: 1.9,
      label: 'BIOTIN',
      glow: 'red',
      sfx: 'whoosh',
    },
    {
      text: 'KALAU RAMBUT|ASYIK GUGUR|AMBIL ZINC',
      colors: {GUGUR: 'red', ZINC: 'blue'},
      marker: ['ZINC'],
      visual: {type: 'illustration', name: 'comb-shock'},
      visualScale: 1.32,
      label: 'ZINC',
      glow: 'orange',
    },
    {
      text: 'NAK RAMBUT|YANG LEBIH SIHAT|AMBIL FOLIC ACID',
      colors: {SIHAT: 'green', FOLIC: 'orange', ACID: 'orange'},
      visual: {type: 'element', symbol: 'B9', number: 9, name: 'FOLIC ACID', badge: 'VITAMIN B', sideEmoji: '💇‍♂️'},
      glow: 'green',
    },
    {
      text: 'SELALUNYA RAMBUT|GUGUR DAN NIPIS NI|SEBAB BADAN|TAK CUKUP NUTRIEN|YANG SOKONG|KESIHATAN RAMBUT|DARI DALAM',
      colors: {NIPIS: 'red', NUTRIEN: 'red'},
      marker: ['NUTRIEN'],
      visual: {type: 'illustration', name: 'brittle-hair'},
      visualScale: 1.6,
      glow: 'red',
    },
    {
      text: 'MASALAHNYA|KALAU NAK BELI|SATU-SATU|BENDA TU TADI|KIRA-KIRA|BOLEH CECAH|LEBIH SERATUS RINGGIT|SEBULAN',
      colors: {SERATUS: 'red', RINGGIT: 'red'},
      visual: {type: 'counter', from: 0, to: 100, prefix: 'RM', suffix: '+', color: 'red'},
      label: 'SEBULAN',
      glow: 'red',
    },
    {
      text: 'DAH LAH MAHAL|KENA TELAN|BANYAK PULA|TIAP-TIAP HARI',
      colors: {MAHAL: 'red', TELAN: 'red'},
      visual: {type: 'emojiRow', items: ['💊', '💊', '💊']},
      label: 'TIAP-TIAP HARI',
      glow: 'orange',
    },
    {
      text: 'SEBAB TU|NAK SENANG|DAN JIMAT|SEMUA VITAMIN TU|ADA DALAM|BIOTIN GUMMIES|DARI NATURE\'S KEY NI',
      colors: {JIMAT: 'green', BIOTIN: 'green', GUMMIES: 'green'},
      marker: ['GUMMIES'],
      visual: {type: 'clip', src: BOTOL, startFrom: 1.0, fullscreen: true, shiftX: -110},
      label: '10000 MCG',
      glow: 'green',
      sfx: 'sparkle',
    },
    {
      text: 'KUNYAH JE|MACAM GULA-GULA',
      colors: {'GULA-GULA': 'orange'},
      visual: {type: 'clip', src: BALANG, startFrom: 2.4, fullscreen: true, shiftX: -110},
      label: 'RASA OREN 🍊',
      glow: 'orange',
    },
    {
      text: 'DUA BIJI|JE SEHARI',
      colors: {DUA: 'orange'},
      visual: {type: 'emojiRow', items: ['🟠', '🟠']},
      label: '2 BIJI SEHARI',
      glow: 'orange',
    },
    {
      text: 'DALAM NI ADA|TUJUH LAGI|NUTRIEN LAIN|YANG PENTING|UNTUK RAMBUT',
      colors: {TUJUH: 'green'},
      marker: ['TUJUH'],
      visual: {type: 'counter', from: 0, to: 7, prefix: '+', color: 'green'},
      label: 'NUTRIEN LAIN',
      glow: 'green',
    },
    {
      text: 'KALAU KONSISTEN|AMALKAN|RAMBUT JADI|LEBIH SIHAT|LEBIH TEBAL|DAN LEBIH KUAT',
      colors: {SIHAT: 'green', TEBAL: 'green', KUAT: 'green'},
      visual: {type: 'emojiRow', items: ['💇‍♂️', '💪', '✨']},
      glow: 'green',
    },
    {
      text: 'TAPI ADA|SATU MASALAH',
      colors: {MASALAH: 'red'},
      visual: {type: 'emoji', emoji: '⚠️', anim: 'wiggle'},
      glow: 'red',
    },
    {
      text: 'STOK DIA|KADANG|TAK BANYAK',
      colors: {STOK: 'red'},
      visual: {type: 'emoji', emoji: '📦', anim: 'droop'},
      label: 'STOK TERHAD',
      glow: 'orange',
    },
    {
      text: 'JADI KALAU ADA|BEG KUNING|DEKAT BAWAH NI|ITU REZEKI|KORANG',
      colors: {KUNING: 'yellow', REZEKI: 'green'},
      marker: ['KUNING'],
      visual: {type: 'clip', src: BOTOL, startFrom: 4.5, fullscreen: true, shiftX: -110},
      label: 'LINK KAT BAWAH 👇',
      glow: 'yellow',
    },
  ],
};
