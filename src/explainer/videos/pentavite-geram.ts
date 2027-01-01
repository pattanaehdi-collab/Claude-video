import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: Cute aggression x Pentavite Women's Multi ("awal kahwin vs lepas kahwin").
 * Script: English cute-aggression transcript translated into casual Malay by Claude, linked to the product
 * through tiredness / low nutrients (no claim it restores love or desire). Product + CTA lines reused.
 * Voice Nurin with emotion tags, single take at 1.3x; woman presenter (yellow tudung).
 */
const LABEL = 'explainer/pentavite-geram/produk-label.mp4';
const OPEN = 'explainer/pentavite-geram/produk-buka.mp4';

export const PENTAVITE_GERAM: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,
  presenterStyle: 'woman',

  voiceover: 'explainer/pentavite-geram/voiceover.mp3',
  captions: 'explainer/pentavite-geram/captions.json',

  scenes: [
    {
      text: 'AWAL-AWAL KAHWIN|DULU TENGOK|SUAMI JE|RASA NAK|GIGIT KAN?',
      colors: {KAHWIN: 'pink', GIGIT: 'red'},
      marker: ['GIGIT'],
      visual: {type: 'illustration', name: 'pg-bite'},
      visualScale: 1.25,
      glow: 'pink',
      sfx: 'boing',
    },
    {
      text: 'JANGAN RISAU|KORANG BUKAN|GILA|SAINS PANGGIL|BENDA NI CUTE|AGGRESSION',
      colors: {GILA: 'red', CUTE: 'pink', AGGRESSION: 'pink'},
      visual: {type: 'illustration', name: 'pg-crazy'},
      visualScale: 1.25,
      glow: 'pink',
      sfx: 'ding',
    },
    {
      text: 'BILA RASA|SAYANG MELETUP|OTAK LEPASKAN|DOPAMIN BANYAK|SANGAT SAMPAI|DIA PANIK',
      colors: {MELETUP: 'orange', DOPAMIN: 'purple', PANIK: 'red'},
      marker: ['PANIK'],
      visual: {type: 'illustration', name: 'pg-dopamine'},
      visualScale: 1.25,
      glow: 'purple',
    },
    {
      text: 'JADI OTAK|SELITKAN SIKIT|RASA GERAM|NAK GANAS|UNTUK IMBANGKAN|BALIK SUPAYA|KORANG TAK|HANYUT SEBAB|TERLAMPAU SAYANG',
      colors: {GERAM: 'red', GANAS: 'red', IMBANGKAN: 'green', SAYANG: 'pink'},
      marker: ['IMBANGKAN'],
      visual: {type: 'illustration', name: 'pg-balance'},
      visualScale: 1.25,
      glow: 'green',
    },
    {
      text: 'MAKSUDNYA RASA|NAK GIGIT TU|CARA OTAK|CAKAP AKU|SAYANG KAU|SANGAT-SANGAT',
      colors: {GIGIT: 'red', SAYANG: 'pink'},
      marker: ['SAYANG'],
      visual: {type: 'illustration', name: 'pg-lovebrain'},
      visualScale: 1.25,
      glow: 'pink',
      sfx: 'sparkle',
    },
    {
      text: 'TAPI SEKARANG|LEPAS KAHWIN?|SUAMI BALIK|KERJA PUN|KORANG DAH|TAK LARAT|NAK BANGUN',
      colors: {SEKARANG: 'red', LARAT: 'red'},
      visual: {type: 'illustration', name: 'pg-sofa'},
      visualScale: 1.25,
      glow: 'red',
      sfx: 'whoosh',
    },
    {
      text: 'BUKAN SEBAB|SAYANG DAH|HILANG TAPI|BADAN ASYIK|PENAT LEMAU|MOOD PUN|NAIK TURUN',
      colors: {SAYANG: 'pink', PENAT: 'red', LEMAU: 'red', MOOD: 'purple'},
      visual: {type: 'illustration', name: 'pg-tired'},
      visualScale: 1.25,
      glow: 'red',
    },
    {
      text: 'ANTARA PUNCANYA|BOLEH JADI|NUTRISI TAK|CUKUP MACAM|ZAT BESI|B ENAM DAN|B DUA BELAS',
      colors: {NUTRISI: 'orange', BESI: 'red', ENAM: 'orange', BELAS: 'pink'},
      marker: ['NUTRISI'],
      visual: {type: 'illustration', name: 'pg-nutrients'},
      visualScale: 1.25,
      glow: 'orange',
      sfx: 'click',
    },
    {
      text: "SEBAB TU|KENA TRY|PENTAVITE WOMEN'S|MULTI",
      colors: {PENTAVITE: 'pink', "WOMEN'S": 'pink', MULTI: 'pink'},
      marker: ['PENTAVITE'],
      visual: {type: 'clip', src: LABEL, startFrom: 5.0, fullscreen: true, shiftX: -60},
      label: "PENTAVITE WOMEN'S MULTI",
      sfx: 'ding',
    },
    {
      text: 'ADA EMPAT|BELAS NUTRIEN|DENGAN SEMBILAN|JENIS BUAH|DAN SAYUR',
      colors: {EMPAT: 'orange', BELAS: 'orange', SEMBILAN: 'green'},
      visual: {type: 'illustration', name: 'pg-14-veg'},
      visualScale: 1.25,
      glow: 'green',
    },
    {
      text: 'KUNYAH JE|SEHARI SEBIJI',
      colors: {KUNYAH: 'green', SEBIJI: 'orange'},
      visual: {type: 'clip', src: OPEN, startFrom: 2.0, fullscreen: true, shiftX: -60},
      label: 'KUNYAH 1 SEHARI',
    },
    {
      text: 'BAYANGKAN SUAMI|BALIK KORANG|PULAK YANG|SAMBUT DENGAN|PELUK GERAM|MACAM AWAL|KAHWIN DULU',
      colors: {PELUK: 'pink', GERAM: 'pink'},
      marker: ['PELUK', 'GERAM'],
      visual: {type: 'illustration', name: 'pg-hug'},
      visualScale: 1.25,
      glow: 'pink',
      sfx: 'sparkle',
    },
    {
      text: 'BOLEH CUBA|MULTIVITAMIN WANITA NI|BEG KUNING|ADA KAT BAWAH',
      colors: {KUNING: 'yellow'},
      marker: ['BEG', 'KUNING'],
      visual: {type: 'clip', src: LABEL, startFrom: 3.3, fullscreen: true, shiftX: -60},
      label: 'BEG KUNING KAT BAWAH 👇',
      sfx: 'pop',
    },
  ],
};
