import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: Oxyenergy Lutein x baca Al-Quran.
 * Script by Claude from the owner's "stop pakai cermin mata" Lutein structure, re-angled to the pain
 * and outcome of reading the Quran (no claim that glasses are bad, no cure claim; outcome is comfort only).
 * STYLE 1: voice Sifupat with emotion tags, single take at 1.3x ("Oxyenergy" spoken "Oksienerji");
 * male presenter. Product + CTA lines reused from earlier Lutein videos.
 */
const CLIP = 'explainer/lutein/produk.mp4';

export const LUTEIN_QURAN: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/lutein-quran/voiceover.mp3',
  captions: 'explainer/lutein-quran/captions.json',

  scenes: [
    {
      text: 'NAK BACA|AL-QURAN TAPI|HURUF NAMPAK|BERBAYANG?',
      colors: {'AL-QURAN': 'green', BERBAYANG: 'red'},
      marker: ['BERBAYANG'],
      visual: {type: 'illustration', name: 'lq-blur'},
      visualScale: 1.25,
      glow: 'green',
      sfx: 'whoosh',
    },
    {
      text: 'BARIS ATAS BAWAH|PUN SUSAH|NAK BEZA|SAMPAI TERPAKSA|DEKATKAN MUSHAF|KE MUKA',
      colors: {SUSAH: 'red', DEKATKAN: 'orange'},
      marker: ['DEKATKAN'],
      visual: {type: 'illustration', name: 'lq-close'},
      visualScale: 1.25,
      glow: 'orange',
    },
    {
      text: 'BARU BACA|SATU MUKA|MATA DAH PEDIH|BERAIR|RASA PENAT',
      colors: {PEDIH: 'red', BERAIR: 'blue', PENAT: 'purple'},
      marker: ['PEDIH'],
      visual: {type: 'illustration', name: 'lq-sore'},
      visualScale: 1.25,
      glow: 'red',
      sfx: 'click',
    },
    {
      text: 'NAK HABISKAN|SATU JUZUK|PUN RASA BERAT',
      colors: {JUZUK: 'green', BERAT: 'purple'},
      marker: ['BERAT'],
      visual: {type: 'illustration', name: 'lq-juz'},
      visualScale: 1.25,
      glow: 'purple',
    },
    {
      text: 'RAMAI INGAT|NI BIASA BILA|UMUR MENINGKAT|TUKAR CERMIN|MATA JE SETTLE',
      colors: {BIASA: 'orange', UMUR: 'red', SETTLE: 'blue'},
      visual: {type: 'illustration', name: 'lq-glasses'},
      visualScale: 1.25,
      glow: 'blue',
    },
    {
      text: 'CERMIN MATA|MEMANG BANTU|NAMPAK JELAS|TAPI MATA KORANG|PUN PERLUKAN|NUTRISI',
      colors: {JELAS: 'blue', TAPI: 'red', NUTRISI: 'green'},
      marker: ['NUTRISI'],
      visual: {type: 'illustration', name: 'lq-glasses-ok'},
      visualScale: 1.25,
      glow: 'green',
      sfx: 'ding',
    },
    {
      text: 'MATA PERLUKAN|LUTEIN TAPI|BADAN KITA|TAK BOLEH|HASILKAN SENDIRI',
      colors: {LUTEIN: 'orange', TAK: 'red', BOLEH: 'red'},
      marker: ['LUTEIN'],
      visual: {type: 'illustration', name: 'lq-nolutein'},
      visualScale: 1.25,
      glow: 'orange',
    },
    {
      text: 'SEBAB TU KORANG|KENA BAGI|NUTRISI PADA MATA',
      colors: {NUTRISI: 'green'},
      marker: ['NUTRISI'],
      visual: {type: 'illustration', name: 'lq-feed'},
      visualScale: 1.25,
      glow: 'green',
      sfx: 'sparkle',
    },
    {
      text: 'LUTEIN DARIPADA|OXYENERGY|BAHAN SEMULA JADI|NI MEMANG BANTU|SUPPORT KESIHATAN|MATA DENGAN|EFEKTIF',
      colors: {LUTEIN: 'purple', OXYENERGY: 'purple', KESIHATAN: 'green'},
      marker: ['OXYENERGY'],
      visual: {type: 'clip', src: CLIP, startFrom: 11.8, fullscreen: true, shiftX: -60},
      label: 'OXYENERGY LUTEIN',
      sfx: 'ding',
    },
    {
      text: 'CARA AMBIL|PUN SENANG JE|DUA TABLET|SEHARI',
      colors: {DUA: 'orange', TABLET: 'orange'},
      visual: {type: 'clip', src: CLIP, startFrom: 17.5, fullscreen: true, shiftX: -60},
      label: '2 TABLET SEHARI',
    },
    {
      text: 'BAYANGKAN LEPAS|SUBUH KORANG|BOLEH BACA|AL-QURAN DENGAN|MATA YANG|LEBIH SELESA|TAK CEPAT PENAT',
      colors: {SUBUH: 'orange', 'AL-QURAN': 'green', SELESA: 'green'},
      marker: ['SELESA'],
      visual: {type: 'illustration', name: 'lq-subuh'},
      visualScale: 1.25,
      glow: 'orange',
      sfx: 'sparkle',
    },
    {
      text: 'TADARUS DENGAN|KELUARGA PUN|LANCAR TARGET|KHATAM MASA|RAMADAN PUN|MAKIN DEKAT',
      colors: {TADARUS: 'green', KELUARGA: 'pink', KHATAM: 'green', RAMADAN: 'orange'},
      marker: ['KHATAM'],
      visual: {type: 'illustration', name: 'lq-tadarus'},
      visualScale: 1.25,
      glow: 'green',
    },
    {
      text: 'TAPI ADA|SATU MASALAH|LUTEIN OXYENERGY NI|SELALU HABIS STOK|SEBAB ADA PROMOSI|EMPAT BOTOL|FREE SATU|VITAMIN C',
      colors: {HABIS: 'red', STOK: 'red', FREE: 'green'},
      marker: ['FREE'],
      visual: {type: 'illustration', name: 'promo-bottles'},
      visualScale: 1.3,
      label: '4 BOTOL + FREE VITAMIN C',
      glow: 'orange',
    },
    {
      text: 'JADI KALAU KORANG|MASIH ADA REZEKI|BEG KUNING|DEKAT BAWAH TU|BOLEH TOLONG KORANG',
      colors: {REZEKI: 'green', KUNING: 'yellow'},
      marker: ['BEG', 'KUNING'],
      visual: {type: 'clip', src: CLIP, startFrom: 17.0, fullscreen: true, shiftX: -60},
      label: 'LINK KAT BAWAH 👇',
      sfx: 'pop',
    },
  ],
};
