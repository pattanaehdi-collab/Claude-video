import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: Oxyenergy Lutein, third video ("cermin mata makin tebal" hook).
 * STYLE 1 (frame box + presenter), voice Sifupat with emotion tags, take emo2, 1.3x (brand spoken
 * "Oksienerji", subtitles OXYENERGY). Script written by Claude, approved by the owner; CTA is the
 * owner's old Lutein CTA (promo "empat botol free satu vitamin C": owner to confirm it is still on).
 * Label: lutein 5mg (per tablet or per serving: to check), blueberry + goji extract, vitamin C,
 * 60 chewable tablets, 2 a day. All pictures are custom icons (owner asked for no emoji).
 * B-roll: public/explainer/lutein/produk.mp4 (front label at 7, 11-13, 17-19 s).
 */
const CLIP = 'explainer/lutein/produk.mp4';

export const OXYENERGY_LUTEIN_V3: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/lutein3/voiceover.mp3',
  captions: 'explainer/lutein3/captions.json',

  scenes: [
    {
      text: 'CERMIN MATA|KORANG MAKIN TEBAL|SETIAP TAHUN?',
      colors: {TEBAL: 'red'},
      marker: ['MAKIN', 'TEBAL'],
      visual: {type: 'illustration', name: 'thick-glasses'},
      visualScale: 1.1,
      glow: 'red',
      sfx: 'whoosh',
    },
    {
      text: 'DUDUK DEPAN|PHONE DAN LAPTOP|BERJAM-JAM|SETIAP HARI|MEMANG DAH BIASA',
      colors: {PHONE: 'blue', LAPTOP: 'blue', 'BERJAM-JAM': 'orange'},
      visual: {type: 'illustration', name: 'screen-time'},
      visualScale: 1.3,
      glow: 'blue',
    },
    {
      text: 'TAPI LAMA-LAMA|MATA CEPAT LETIH|KERING DAN|TULISAN KECIL|MAKIN KABUR',
      colors: {LETIH: 'red', KERING: 'orange', KABUR: 'red'},
      visual: {type: 'illustration', name: 'tired-dry-blur'},
      glow: 'red',
    },
    {
      text: 'DALAM MATA KITA|ADA SATU|KAWASAN KECIL|NAMANYA MAKULA|YANG BANTU KITA|NAMPAK DENGAN JELAS',
      colors: {MAKULA: 'orange', JELAS: 'green'},
      marker: ['MAKULA'],
      visual: {type: 'illustration', name: 'macula'},
      label: 'MAKULA',
      glow: 'orange',
    },
    {
      text: 'MAKULA NI PERLUKAN|LUTEIN UNTUK|BANTU LINDUNGI MATA|DARIPADA|CAHAYA BIRU SKRIN',
      colors: {LUTEIN: 'orange', BIRU: 'blue'},
      marker: ['LUTEIN'],
      visual: {type: 'illustration', name: 'blue-shield'},
      visualScale: 1.3,
      glow: 'blue',
      sfx: 'sparkle',
    },
    {
      text: 'MASALAHNYA BADAN|TAK BOLEH HASILKAN|LUTEIN SENDIRI|KENA DAPAT|DARI MAKANAN',
      colors: {TAK: 'red', MAKANAN: 'green'},
      visual: {type: 'illustration', name: 'lutein-food'},
      visualScale: 1.3,
      glow: 'green',
    },
    {
      text: 'TAKKAN NAK MAKAN|SAYUR HIJAU|DENGAN BLUEBERRY|SEMANGKUK|HARI-HARI?',
      colors: {HIJAU: 'green', BLUEBERRY: 'purple', 'HARI-HARI?': 'red'},
      visual: {type: 'illustration', name: 'veg-bowl'},
      visualScale: 1.3,
      glow: 'purple',
      sfx: 'boing',
    },
    {
      text: 'CARA SENANG|OXYENERGY LUTEIN',
      colors: {OXYENERGY: 'purple', LUTEIN: 'purple'},
      marker: ['OXYENERGY', 'LUTEIN'],
      visual: {type: 'clip', src: CLIP, startFrom: 11.8, fullscreen: true, shiftX: -60},
      label: 'OXYENERGY LUTEIN',
      sfx: 'ding',
    },
    {
      text: 'DALAM NI ADA|LUTEIN LIMA MILIGRAM|EKSTRAK BLUEBERRY|DAN EKSTRAK GOJI',
      colors: {LIMA: 'orange', MILIGRAM: 'orange', BLUEBERRY: 'purple', GOJI: 'red'},
      visual: {type: 'illustration', name: 'lutein-ingredients'},
      glow: 'orange',
    },
    {
      text: 'SIAP ADA|VITAMIN C SEKALI',
      colors: {VITAMIN: 'orange', C: 'orange'},
      marker: ['VITAMIN', 'C'],
      visual: {type: 'illustration', name: 'vitamin-c'},
      glow: 'orange',
      sfx: 'pop',
    },
    {
      text: 'TABLET KUNYAH|DUA BIJI SEHARI JE|SEBOTOL|ENAM PULUH BIJI',
      colors: {DUA: 'orange', ENAM: 'purple', PULUH: 'purple'},
      visual: {type: 'clip', src: CLIP, startFrom: 17.5, fullscreen: true, shiftX: -60},
      label: '2 SEHARI • 60 TABLET',
    },
    {
      text: 'MULA JAGA|MATA KORANG|DARI SEKARANG',
      colors: {JAGA: 'green'},
      visual: {type: 'illustration', name: 'happy-eye'},
      glow: 'green',
      sfx: 'sparkle',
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
