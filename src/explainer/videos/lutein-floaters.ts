import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: Floaters x Oxyenergy Lutein.
 * Script: an English floaters explainer translated into casual Malay by Claude, shortened, linked to
 * Oxyenergy Lutein; product + CTA lines reused from the earlier Lutein videos.
 * STYLE 1: voice Sifupat with emotion tags, single take at 1.3x ("Oxyenergy" spoken "Oksienerji");
 * male presenter. No claim that lutein removes floaters; owner added a
 * disclaimer line (supplement doesn't remove floaters, see a doctor if they suddenly increase).
 */
const CLIP = 'explainer/lutein/produk.mp4';

export const LUTEIN_FLOATERS: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/lutein-floaters/voiceover.mp3',
  captions: 'explainer/lutein-floaters/captions.json',

  scenes: [
    {
      text: 'FLOATERS YANG|MACAM CACING|TERAPUNG TU|BUKAN ATAS MATA|TAPI DALAM|MATA KORANG',
      colors: {FLOATERS: 'blue', CACING: 'orange', BUKAN: 'red', DALAM: 'green'},
      marker: ['DALAM'],
      visual: {type: 'illustration', name: 'fl-sky'},
      visualScale: 1.25,
      glow: 'blue',
      sfx: 'whoosh',
    },
    {
      text: 'MATA KORANG|PENUH DENGAN|JELI JERNIH|MACAM BELON AIR|ISI JELI|LUTSINAR',
      colors: {JELI: 'blue', JERNIH: 'blue', BELON: 'orange'},
      visual: {type: 'illustration', name: 'fl-balloon'},
      visualScale: 1.25,
      glow: 'blue',
      sfx: 'boing',
    },
    {
      text: 'JELI NI DIBINA|DARIPADA BERJUTA|BENANG HALUS|DAN ADA YANG|BERGUMPAL JADI|SIMPULAN',
      colors: {BERJUTA: 'orange', BENANG: 'blue', SIMPULAN: 'red'},
      marker: ['SIMPULAN'],
      visual: {type: 'illustration', name: 'fl-threads'},
      visualScale: 1.25,
      glow: 'blue',
    },
    {
      text: 'BILA CAHAYA|KENA SIMPULAN TU|DIA JATUHKAN|BAYANG|YANG KORANG NAMPAK|TU SEBENARNYA|BAYANG DIA',
      colors: {CAHAYA: 'yellow', BAYANG: 'red'},
      marker: ['BAYANG'],
      visual: {type: 'illustration', name: 'fl-shadow'},
      visualScale: 1.25,
      glow: 'orange',
      sfx: 'click',
    },
    {
      text: 'SEBAB TU DIA|PALING JELAS|BILA TENGOK|LANGIT BIRU',
      colors: {JELAS: 'orange', LANGIT: 'blue', BIRU: 'blue'},
      visual: {type: 'illustration', name: 'fl-bright'},
      visualScale: 1.25,
      glow: 'blue',
    },
    {
      text: 'MAKIN UMUR|MENINGKAT JELI|MAKIN CAIR|DAN SIMPULAN|MAKIN BANYAK|SEBAB TU FLOATERS|BERTAMBAH LEPAS|UMUR EMPAT PULUH',
      colors: {CAIR: 'blue', BANYAK: 'red', BERTAMBAH: 'red', EMPAT: 'orange', PULUH: 'orange'},
      marker: ['EMPAT', 'PULUH'],
      visual: {type: 'illustration', name: 'fl-age'},
      visualScale: 1.25,
      glow: 'red',
    },
    {
      text: 'UMUR MEMANG|TAK BOLEH TAHAN|TAPI KORANG|BOLEH BAGI|MATA NUTRISI|YANG DIA PERLUKAN',
      colors: {NUTRISI: 'green'},
      marker: ['NUTRISI'],
      visual: {type: 'illustration', name: 'fl-nutri'},
      visualScale: 1.25,
      glow: 'green',
      sfx: 'sparkle',
    },
    {
      text: 'SUPPLEMENT NI|TAK BOLEH HILANGKAN|FLOATERS CUMA|BAGI NUTRISI|KAT MATA JE|KALAU FLOATERS|TIBA-TIBA BERTAMBAH|BANYAK SILA|PERGI JUMPA|DOKTOR',
      colors: {TAK: 'red', HILANGKAN: 'red', NUTRISI: 'green', DOKTOR: 'blue'},
      marker: ['DOKTOR'],
      visual: {type: 'illustration', name: 'fl-doctor'},
      visualScale: 1.25,
      glow: 'blue',
    },
    {
      text: 'OXYENERGY LUTEIN|BAHAN SEMULA JADI|NI MEMANG BANTU|SUPPORT KESIHATAN|MATA DENGAN|EFEKTIF',
      colors: {OXYENERGY: 'purple', LUTEIN: 'purple', KESIHATAN: 'green'},
      marker: ['OXYENERGY', 'LUTEIN'],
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
      text: 'TAPI ADA|SATU MASALAH|OXYENERGY LUTEIN NI|SELALU HABIS STOK|SEBAB ADA PROMOSI|EMPAT BOTOL|FREE SATU|VITAMIN C',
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
