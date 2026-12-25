import type {ExplainerConfig} from './types';

/*
 * CURRENT EXPLAINER: NHF D3 + K2 ("low testosterone" hook + kurang vitamin D).
 * STYLE 1 (frame box + presenter), voice Sifupat with emotion tags, take emo1, 1.3x.
 * Script: hook line 1 from the low-testosterone script; rest by Claude, edited by the owner
 * (line 12 "isteri ajak date / bini puji" is the owner's). No claim that D3/K2 raises testosterone.
 * TO CHECK ON LABEL: dose (IU D3 / mcg K2), "satu biji sehari lepas makan", count, Halal/KKM.
 * B-roll: public/explainer/nhf-d3k2/produk.mp4 (owner's, 8 s; front label 0-1, 3.4-8 s; back label
 * text is blurred/garbled at 1.5-3 s, so avoided). Front label: K2 + D3, 60 vegetable capsules.
 */
const CLIP = 'explainer/nhf-d3k2/produk.mp4';

export const EXPLAINER: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/nhf-d3k2/voiceover.mp3',
  captions: 'explainer/nhf-d3k2/captions.json',

  scenes: [
    {
      text: 'INI LOW|TESTOSTERONE',
      colors: {LOW: 'red', TESTOSTERONE: 'red'},
      visual: {type: 'illustration', name: 'double-chin'},
      glow: 'red',
      sfx: 'whoosh',
    },
    {
      text: 'INI LOW|TESTOSTERONE',
      colors: {LOW: 'red', TESTOSTERONE: 'red'},
      visual: {type: 'illustration', name: 'belly-fat'},
      glow: 'orange',
    },
    {
      text: 'DAN INI PUN|LOW TESTOSTERONE',
      colors: {LOW: 'red', TESTOSTERONE: 'red'},
      visual: {type: 'illustration', name: 'man-boobs'},
      glow: 'red',
    },
    {
      text: 'RAMAI LELAKI|TAK PERASAN|TESTOSTERONE JATUH NI|BERKAIT RAPAT|DENGAN BADAN|KURANG VITAMIN D',
      colors: {JATUH: 'red', KURANG: 'red', VITAMIN: 'orange', D: 'orange'},
      marker: ['VITAMIN', 'D'],
      visual: {type: 'illustration', name: 'vitd-low'},
      visualScale: 1.1,
      glow: 'orange',
    },
    {
      text: 'KELUAR PAGI|BALIK MALAM|DUDUK DALAM OFIS|KULIT JARANG|KENA MATAHARI',
      colors: {MALAM: 'blue', OFIS: 'blue', MATAHARI: 'orange'},
      visual: {type: 'illustration', name: 'office-no-sun'},
      visualScale: 1.3,
      glow: 'blue',
    },
    {
      text: 'KAJIAN TUNJUK|LELAKI YANG|KURANG VITAMIN D|SELALUNYA PARAS|TESTOSTERONE|PUN RENDAH',
      colors: {KURANG: 'red', RENDAH: 'red'},
      visual: {type: 'illustration', name: 'study-bars'},
      visualScale: 1.15,
      glow: 'blue',
    },
    {
      text: 'TU SEBAB BADAN|CEPAT PENAT|MOOD TAK STABIL|SENDI PUN|CEPAT LENGUH',
      colors: {PENAT: 'red', STABIL: 'orange', LENGUH: 'red'},
      visual: {type: 'illustration', name: 'tired-mood-joint'},
      glow: 'red',
    },
    {
      text: 'MASALAHNYA|VITAMIN D|SUSAH NAK DAPAT|DARI MAKANAN',
      colors: {VITAMIN: 'orange', D: 'orange', SUSAH: 'red'},
      visual: {type: 'illustration', name: 'vitd-food'},
      visualScale: 1.28,
      glow: 'orange',
    },
    {
      text: 'TAKKAN NAK BERJEMUR|TENGAH PANAS TERIK|HARI-HARI?',
      colors: {PANAS: 'red', TERIK: 'red', 'HARI-HARI?': 'red'},
      visual: {type: 'illustration', name: 'sunbathe'},
      visualScale: 1.12,
      glow: 'orange',
      sfx: 'boing',
    },
    {
      text: 'CARA SENANG|NHF D3 PLUS K2',
      colors: {NHF: 'green', D3: 'green', K2: 'green'},
      marker: ['D3', 'PLUS', 'K2'],
      visual: {type: 'clip', src: CLIP, startFrom: 3.4, fullscreen: true, shiftX: -60},
      label: 'NHF K2 + D3',
      glow: 'green',
      sfx: 'ding',
    },
    {
      text: 'VITAMIN D3|BANTU BADAN|SERAP KALSIUM|K2 PULA BANTU|HANTAR KALSIUM TU|KE TULANG',
      colors: {D3: 'orange', KALSIUM: 'blue', K2: 'green', TULANG: 'green'},
      visual: {type: 'illustration', name: 'calcium-route'},
      visualScale: 1.35,
      glow: 'green',
    },
    {
      text: 'SEBAB TU D3|DENGAN K2|ELOK DIAMBIL SEKALI',
      colors: {D3: 'orange', K2: 'green', SEKALI: 'green'},
      visual: {type: 'illustration', name: 'd3k2-team'},
      glow: 'green',
      sfx: 'pop',
    },
    {
      text: 'SATU BIJI SEHARI JE|LEPAS MAKAN',
      colors: {SATU: 'orange'},
      visual: {type: 'clip', src: CLIP, startFrom: 6.0, fullscreen: true, shiftX: -60},
      label: '1 BIJI SEHARI',
      glow: 'orange',
    },
    {
      text: 'BAYANGKAN ISTERI|SELALU AJAK|PERGI DATE|SETIAP HUJUNG MINGGU|BINI PULAK|SELALU PUJI KORANG|DEPAN KAWAN-KAWAN DIA',
      colors: {DATE: 'red', PUJI: 'green'},
      visual: {type: 'illustration', name: 'date-brag'},
      visualScale: 1.25,
      glow: 'red',
    },
    {
      text: 'MASALAHNYA STOK|CEPAT HABIS|BEG KUNING|ADA KAT BAWAH',
      colors: {HABIS: 'red', KUNING: 'yellow'},
      marker: ['BEG', 'KUNING'],
      visual: {type: 'clip', src: CLIP, startFrom: 3.4, fullscreen: true, shiftX: -60},
      label: 'LINK KAT BAWAH 👇',
      glow: 'orange',
      sfx: 'pop',
    },
  ],
};
