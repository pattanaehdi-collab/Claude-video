import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: NHF Magnesium Bisglycinate 500mg, second video ("kortisol & testosterone").
 * STYLE 1 (frame box + presenter), voice Sifupat with emotion tags, take emo1, 1.3x.
 * Script: lines 1-2 from the Careleaf Shilajit "low testosterone" script (owner kept them, minus
 * "kurang mineral penting"), rest written by Claude and edited by the owner (line 12 "bini marah",
 * line 13 CTA are the owner's). No claim that magnesium raises testosterone.
 * All pictures are custom icons (owner asked for no emoji). B-roll: public/explainer/nhf-magnesium/.
 */
const CLIP = 'explainer/nhf-magnesium/produk.mp4';
const KAPSUL = 'explainer/nhf-magnesium/kapsul.mp4';

export const NHF_MAGNESIUM_TESTO: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/nhf-testo/voiceover.mp3',
  captions: 'explainer/nhf-testo/captions.json',

  scenes: [
    {
      text: 'INI LOW|TESTOSTERONE',
      colors: {LOW: 'red', TESTOSTERONE: 'red'},
      visual: {type: 'illustration', name: 'man-boobs'},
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
      visual: {type: 'illustration', name: 'double-chin'},
      glow: 'red',
    },
    {
      text: 'RAMAI LELAKI|TAK PERASAN|TESTOSTERONE JATUH NI|BERKAIT RAPAT|DENGAN STRESS HARIAN',
      colors: {JATUH: 'red', STRESS: 'orange'},
      visual: {type: 'illustration', name: 'stress-life'},
      visualScale: 1.22,
      glow: 'orange',
    },
    {
      text: 'BILA STRESS|BADAN KELUARKAN|HORMON KORTISOL',
      colors: {STRESS: 'orange', KORTISOL: 'red'},
      marker: ['HORMON', 'KORTISOL'],
      visual: {type: 'illustration', name: 'cortisol-up'},
      visualScale: 1.15,
      glow: 'red',
      sfx: 'boing',
    },
    {
      text: 'KALAU KORTISOL|TINGGI LAMA-LAMA|PARAS TESTOSTERONE|PUN IKUT JATUH',
      colors: {KORTISOL: 'red', TINGGI: 'red', TESTOSTERONE: 'blue', JATUH: 'blue'},
      visual: {type: 'illustration', name: 'hormone-seesaw'},
      visualScale: 1.18,
      glow: 'blue',
    },
    {
      text: 'TU SEBAB BADAN|CEPAT PENAT|TIDUR TAK LENA|MOOD PUN SWING',
      colors: {PENAT: 'red', LENA: 'blue', SWING: 'orange'},
      visual: {type: 'illustration', name: 'tired-sleep-mood'},
      glow: 'red',
    },
    {
      text: 'MASA STRESS|BADAN GUNA|BANYAK MAGNESIUM|LAMA-LAMA|STOK MAGNESIUM|PUN KOSONG',
      colors: {MAGNESIUM: 'green', KOSONG: 'red'},
      marker: ['KOSONG'],
      visual: {type: 'illustration', name: 'mg-empty'},
      glow: 'green',
    },
    {
      text: 'TAKKAN NAK MAKAN|KACANG DENGAN|SAYUR HIJAU|BERPINGGAN-PINGGAN|HARI-HARI?',
      colors: {KACANG: 'orange', HIJAU: 'green', 'HARI-HARI?': 'red'},
      visual: {type: 'illustration', name: 'nuts-plates'},
      glow: 'green',
      sfx: 'boing',
    },
    {
      text: 'CARA SENANG|NHF MAGNESIUM|BISGLYCINATE',
      colors: {NHF: 'green', MAGNESIUM: 'green', BISGLYCINATE: 'green'},
      marker: ['NHF', 'MAGNESIUM'],
      visual: {type: 'clip', src: CLIP, startFrom: 5.5, fullscreen: true, shiftX: -60},
      label: 'NHF MAGNESIUM',
      sfx: 'ding',
    },
    {
      text: 'LIMA RATUS|MILIGRAM DALAM|BENTUK BISGLYCINATE|YANG LEMBUT|UNTUK PERUT',
      colors: {LIMA: 'orange', RATUS: 'orange', MILIGRAM: 'orange', LEMBUT: 'green'},
      visual: {type: 'clip', src: KAPSUL, startFrom: 3.0, fullscreen: true, shiftX: -60},
      label: '500MG BISGLYCINATE',
    },
    {
      text: 'BANTU BADAN REHAT|BANTU TIDUR LENA|BANGUN PAGI|LEBIH BERTENAGA',
      colors: {REHAT: 'blue', LENA: 'blue', BERTENAGA: 'green'},
      visual: {type: 'illustration', name: 'rest-energy'},
      glow: 'green',
      sfx: 'sparkle',
    },
    {
      text: 'SATU BIJI|SEBELUM TIDUR|ADA HALAL|DAN KKM',
      colors: {SATU: 'orange', HALAL: 'green', KKM: 'green'},
      visual: {type: 'clip', src: CLIP, startFrom: 6.0, fullscreen: true, shiftX: -60},
      label: '1 BIJI • HALAL • KKM',
    },
    {
      text: 'BAYANGKAN BILA|BINI MARAH KORANG|EMOSI KORANG|TENANG JE|BINI PUN|HORMAT KORANG|SEBAB BOLEH|KAWAL EMOSI',
      colors: {MARAH: 'red', TENANG: 'green', HORMAT: 'green'},
      visual: {type: 'illustration', name: 'calm-husband'},
      glow: 'green',
    },
    {
      text: 'MASALAHNYA STOK|CEPAT HABIS|BEG KUNING|ADA KAT BAWAH',
      colors: {HABIS: 'red', KUNING: 'yellow'},
      marker: ['BEG', 'KUNING'],
      visual: {type: 'clip', src: CLIP, startFrom: 1.0, fullscreen: true, shiftX: -60},
      label: 'LINK KAT BAWAH 👇',
      sfx: 'pop',
    },
  ],
};
