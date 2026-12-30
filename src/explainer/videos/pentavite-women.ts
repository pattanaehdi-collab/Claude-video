import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: Pentavite Women's Multi (chewable multivitamin & mineral, pineapple).
 * Script: the owner's transcript, rephrased by Claude; lines 3, 4, 12, 13 are the owner's own words.
 * STYLE 1 with a female voice: ElevenLabs "Nurin" (INmScOFtmeMGA4p0XRr1, eleven_v4, emotion tags),
 * single take at 1.3x (49.4 s), and the female presenter (yellow tudung, black blazer, yellow top).
 * Owner's footage: produk-label.mp4 (front label) and produk-buka.mp4 (open bottle, tablets).
 * Flags given to owner: "bumper"/"gunung" sexual innuendo, "hormon meronta" hormone claim,
 * 14 nutrients / 9 fruit & veg must match the back label, "kak bukan mak cik" implies looking younger.
 */
const LABEL = 'explainer/pentavite-women/produk-label.mp4';
const OPEN = 'explainer/pentavite-women/produk-buka.mp4';

export const PENTAVITE_WOMEN: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,
  presenterStyle: 'woman',

  voiceover: 'explainer/pentavite-women/voiceover.mp3',
  captions: 'explainer/pentavite-women/captions.json',

  scenes: [
    {
      text: 'BUMPER KORANG|DAH JATUH|MACAM NI?|GUNUNG PUN|DAH MELENDUT|MACAM NI?',
      colors: {JATUH: 'red', MELENDUT: 'red'},
      visual: {type: 'illustration', name: 'pw-bumper-gunung'},
      visualScale: 1.25,
      glow: 'red',
      sfx: 'whoosh',
    },
    {
      text: 'KULIT PUN|DAH SERUPA|KULIT POPIA|HORMON PULAK|MERONTA TAK|TENTU HALA',
      colors: {POPIA: 'orange', HORMON: 'red', MERONTA: 'red'},
      visual: {type: 'illustration', name: 'pw-popia-hormon'},
      visualScale: 1.25,
      glow: 'red',
      sfx: 'click',
    },
    {
      text: 'PAGI DENGAN|PETANG PENAT|ASYIK LEMAU',
      colors: {PENAT: 'red', LEMAU: 'red'},
      visual: {type: 'illustration', name: 'pw-tired'},
      visualScale: 1.25,
      glow: 'red',
    },
    {
      text: 'UMUR MASIH|MUDA TAPI|RASA MACAM|NENEK KEBAYAN',
      colors: {MUDA: 'green', NENEK: 'red', KEBAYAN: 'red'},
      marker: ['NENEK', 'KEBAYAN'],
      visual: {type: 'illustration', name: 'pw-nenek'},
      visualScale: 1.25,
      glow: 'red',
      sfx: 'boing',
    },
    {
      text: 'RAMAI INGAT|TELAN VITAMIN|SEMUA TERUS|NAIK BALIK|SILAP',
      colors: {VITAMIN: 'orange', NAIK: 'green', SILAP: 'red'},
      marker: ['SILAP'],
      visual: {type: 'illustration', name: 'pw-pill-magic'},
      visualScale: 1.25,
      glow: 'orange',
    },
    {
      text: 'VITAMIN TAK|BOLEH ANGKAT|BUMPER DENGAN|GUNUNG YANG|DAH JATUH',
      colors: {TAK: 'red', BOLEH: 'red', ANGKAT: 'red'},
      visual: {type: 'illustration', name: 'pw-pill-nolift'},
      visualScale: 1.25,
      glow: 'red',
      sfx: 'impact',
    },
    {
      text: 'TAPI BAB|LESU TU|ANTARA PUNCANYA|NUTRISI TAK|CUKUP MACAM|ZAT BESI|B ENAM|B DUA BELAS|DAN ASID|FOLIK',
      colors: {NUTRISI: 'orange', CUKUP: 'red', ZAT: 'red', BESI: 'red', FOLIK: 'green'},
      marker: ['NUTRISI'],
      visual: {type: 'illustration', name: 'pw-nutrients'},
      visualScale: 1.25,
      glow: 'orange',
    },
    {
      text: 'ZAT BESI NI|PENTING UNTUK|BENTUK SEL|DARAH MERAH|KITA PEREMPUAN|TIAP BULAN|PERIOD ZAT|BESI PUN|IKUT KELUAR',
      colors: {SEL: 'red', DARAH: 'red', MERAH: 'red', PERIOD: 'red', KELUAR: 'red'},
      visual: {type: 'illustration', name: 'pw-blood-period'},
      visualScale: 1.25,
      glow: 'red',
    },
    {
      text: "SEBAB TU|KENA TRY|PENTAVITE WOMEN'S|MULTI",
      colors: {PENTAVITE: 'orange', "WOMEN'S": 'orange', MULTI: 'orange'},
      marker: ['PENTAVITE'],
      visual: {type: 'clip', src: LABEL, startFrom: 5.0, fullscreen: true, shiftX: -60},
      label: "PENTAVITE WOMEN'S MULTI",
      sfx: 'ding',
    },
    {
      text: 'ADA EMPAT|BELAS NUTRIEN|DENGAN SEMBILAN|JENIS BUAH|DAN SAYUR|BROKOLI BIT|BLUEBERRY|SESUAI UNTUK|YANG LIAT|MAKAN SAYUR',
      colors: {EMPAT: 'orange', BELAS: 'orange', SEMBILAN: 'green', BROKOLI: 'green', BIT: 'red', BLUEBERRY: 'blue'},
      marker: ['EMPAT', 'BELAS'],
      visual: {type: 'illustration', name: 'pw-veg'},
      visualScale: 1.25,
      glow: 'green',
    },
    {
      text: 'KUNYAH JE|SEHARI SEBIJI',
      colors: {KUNYAH: 'green', SEHARI: 'orange', SEBIJI: 'orange'},
      visual: {type: 'clip', src: OPEN, startFrom: 2.0, fullscreen: true, shiftX: -60},
      label: 'KUNYAH • 1 SEHARI',
    },
    {
      text: 'BAYANGKAN UMUR|DAH LIMA|PULUHAN TAPI|RAMAI PANGGIL|KORANG KAK|BUKAN MAK|CIK ATAU|NENEK|MESTI HAPPY|KAN?',
      colors: {LIMA: 'orange', PULUHAN: 'orange', KAK: 'green', NENEK: 'red', HAPPY: 'green'},
      marker: ['KAK'],
      visual: {type: 'illustration', name: 'pw-kak'},
      visualScale: 1.25,
      glow: 'green',
    },
    {
      text: 'BOLEH CUBA|MULTIVITAMIN WANITA NI|BEG KUNING|ADA KAT BAWAH',
      colors: {MULTIVITAMIN: 'orange', WANITA: 'orange', KUNING: 'yellow'},
      marker: ['BEG', 'KUNING'],
      visual: {type: 'clip', src: LABEL, startFrom: 3.7, fullscreen: true, shiftX: -60},
      label: 'BEG KUNING KAT BAWAH 👇',
      sfx: 'pop',
    },
  ],
};
