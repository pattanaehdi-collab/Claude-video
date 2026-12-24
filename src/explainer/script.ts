import type {ExplainerConfig} from './types';

/*
 * CURRENT EXPLAINER: Careleaf Shilajit Gummies, third video ("setengah jam" hook + testosterone).
 * STYLE 1 (frame box + presenter), voice Sifupat, 1.3x. Script: the owner's new hook (line 1) merged with
 * the earlier testosterone script, NHF CTA, approved by the owner. Dropped as unverified: "80 mineral",
 * "Habbatussauda". Flagged: the "setengah jam" hook (sexual performance), "ada kajian tunjuk",
 * "kelulusan KKM" (not in this script). Label facts: 1000mg, ashwagandha, sugar free, 2 a day.
 * B-roll: the old Careleaf Shilajit footage (public/explainer/careleaf-shilajit/produk.mp4, 8 s).
 * VOICEOVER: Sifupat take emo2 (emotion tags, eleven_v4), 1.3x.
 */
const CLIP = 'explainer/careleaf-shilajit/produk.mp4';

export const EXPLAINER: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/shilajit3/voiceover.mp3',
  captions: 'explainer/shilajit3/captions.json',

  scenes: [
    {
      text: 'LIMA MINIT|TU BIASA',
      colors: {LIMA: 'green'},
      visual: {type: 'illustration', name: 'stopwatch-5'},
      visualScale: 1.4,
      sfx: 'whoosh',
    },
    {
      text: 'SEPULUH MINIT|PUN BIASA',
      colors: {SEPULUH: 'orange'},
      visual: {type: 'illustration', name: 'stopwatch-10'},
      visualScale: 1.4,
      sfx: 'click',
    },
    {
      text: 'TAPI KALAU|SETENGAH JAM?',
      colors: {SETENGAH: 'red', JAM: 'red'},
      marker: ['SETENGAH', 'JAM?'],
      visual: {type: 'illustration', name: 'stopwatch-30'},
      visualScale: 1.4,
      glow: 'red',
      sfx: 'impact',
    },
    {
      text: 'RAMAI LELAKI|TAK PERASAN|STAMINA JATUH NI|BERKAIT RAPAT|DENGAN TESTOSTERONE|RENDAH',
      colors: {JATUH: 'red', TESTOSTERONE: 'orange', RENDAH: 'red'},
      marker: ['TESTOSTERONE'],
      visual: {type: 'meter', label: 'TESTOSTERONE', from: 80, to: 25, drops: true},
      visualScale: 1.35,
      glow: 'red',
    },
    {
      text: 'STRESS HARIAN|TIDUR TAK CUKUP|MAKAN BANYAK|PROCESSED FOOD',
      colors: {STRESS: 'red', PROCESSED: 'orange'},
      visual: {type: 'illustration', name: 'stress-life'},
      visualScale: 1.22,
      glow: 'orange',
    },
    {
      text: 'BADAN CEPAT PENAT|MOOD SWING|OTOT MAKIN LEMBIK',
      colors: {PENAT: 'red', LEMBIK: 'red'},
      visual: {type: 'illustration', name: 'tired-mood-lift'},
      visualScale: 1.22,
      glow: 'blue',
    },
    {
      text: 'ADA SATU MINERAL|SEMULA JADI|YANG RAMAI LELAKI|PATUT TAHU|IAITU SHILAJIT',
      colors: {MINERAL: 'orange', SHILAJIT: 'orange'},
      marker: ['SHILAJIT'],
      visual: {type: 'illustration', name: 'shilajit-rock'},
      glow: 'orange',
      sfx: 'sparkle',
    },
    {
      text: 'SHILAJIT KAYA|DENGAN ASID FULVIK|BANTU CAS BALIK|TENAGA DALAM|SEL BADAN',
      colors: {FULVIK: 'orange', TENAGA: 'green'},
      visual: {type: 'battery', from: 15, to: 100},
      glow: 'green',
    },
    {
      text: 'ADA KAJIAN TUNJUK|SHILAJIT BANTU SOKONG|PARAS TESTOSTERONE|LELAKI',
      colors: {SOKONG: 'green', TESTOSTERONE: 'orange'},
      visual: {type: 'meter', label: 'TESTOSTERONE', from: 30, to: 75},
      visualScale: 1.35,
      glow: 'green',
    },
    {
      text: 'PALING SENANG|AMALKAN CARELEAF|SHILAJIT GUMMIES|HIMALAYAN SHILAJIT|SERIBU MILIGRAM',
      colors: {CARELEAF: 'green', SERIBU: 'orange', MILIGRAM: 'orange'},
      marker: ['SERIBU', 'MILIGRAM'],
      visual: {type: 'clip', src: CLIP, startFrom: 0.0, fullscreen: true, shiftX: -60},
      label: 'SHILAJIT 1000MG',
      sfx: 'ding',
    },
    {
      text: 'ADA SEKALI|ASHWAGANDHA|YANG BANTU REDAKAN|STRESS DAN JAGA|KUALITI TIDUR',
      colors: {ASHWAGANDHA: 'green', TIDUR: 'blue'},
      marker: ['ASHWAGANDHA'],
      visual: {type: 'illustration', name: 'ashwa-sleep'},
      visualScale: 1.3,
      glow: 'green',
    },
    {
      text: 'TAK ADA GULA|TAK PAHIT|KUNYAH SATU|WAKTU PAGI|SATU SEBELUM TIDUR',
      colors: {GULA: 'green', PAHIT: 'green', SATU: 'orange'},
      visual: {type: 'clip', src: CLIP, startFrom: 2.0, fullscreen: true, shiftX: -60},
      label: 'TANPA GULA • 2 SEHARI',
    },
    {
      text: 'MASALAHNYA|STOK CEPAT|SANGAT HABIS|CUBA SEBOTOL DULU|TEKAN BEG KUNING|KAT BAWAH!',
      colors: {HABIS: 'red', KUNING: 'yellow'},
      marker: ['BEG', 'KUNING'],
      visual: {type: 'clip', src: CLIP, startFrom: 4.0, fullscreen: true, shiftX: -60},
      label: 'LINK KAT BAWAH 👇',
      sfx: 'pop',
    },
  ],
};
