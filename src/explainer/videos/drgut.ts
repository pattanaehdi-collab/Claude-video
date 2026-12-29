import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: Dr. Gut Probiotics Plus ("apa jadi kalau makan probiotik sebulan").
 * Script: owner's transcript rephrased by Claude; halal/KKM removed and line 13 (CTA) written by the owner.
 * STYLE 1, voice Sifupat with emotion tags, single take at 1.3x (39.2 s). "C. F. U." merged to CFU.
 * B-roll (owner's): produk.mp4, 720x1280, 8 s; front label clear 0-2.5 s (Dr.Gut Probiotics Plus,
 * 20 Billion CFU per capsule, 4 multi-strain formula, 30 vegetable capsules), open bottle 4-8 s.
 * Flags given to owner: day-by-day results timeline and acne are health claims; "takde dah" is absolute;
 * prebiotic not visible on the front label.
 */
const CLIP = 'explainer/drgut/produk.mp4';

export const DRGUT_PROBIOTIK: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/drgut/voiceover.mp3',
  captions: 'explainer/drgut/captions.json',

  scenes: [
    {
      text: 'APA JADI|KALAU KORANG|MAKAN PROBIOTIK|SEBULAN?',
      colors: {PROBIOTIK: 'green', 'SEBULAN?': 'red'},
      marker: ['SEBULAN?'],
      visual: {type: 'illustration', name: 'dg-month'},
      glow: 'green',
      sfx: 'whoosh',
    },
    {
      text: 'RAMAI TAK SEDAR|DALAM PERUT|KITA ADA|BAKTERIA BAIK|DENGAN BAKTERIA|JAHAT',
      colors: {BAIK: 'green', JAHAT: 'red'},
      visual: {type: 'illustration', name: 'dg-bacteria'},
      glow: 'green',
    },
    {
      text: 'HARI KETIGA|NAFAS MAKIN|FRESH|TAKDE DAH|BAU BUSUK',
      colors: {KETIGA: 'orange', FRESH: 'blue', BUSUK: 'red'},
      marker: ['FRESH'],
      visual: {type: 'illustration', name: 'dg-day3'},
      glow: 'blue',
      sfx: 'click',
    },
    {
      text: 'HARI KELIMA|MUKA MULA|KURANG NAIK|JERAWAT|BINTIK HITAM|PUN KURANG',
      colors: {KELIMA: 'orange', JERAWAT: 'red', HITAM: 'red'},
      visual: {type: 'illustration', name: 'dg-day5'},
      glow: 'orange',
      sfx: 'click',
    },
    {
      text: 'HARI KELIMA|BELAS PERUT|RASA RINGAN|TAKDE DAH|KEMBUNG|PENGHADAMAN PUN|MAKIN SIHAT',
      colors: {KELIMA: 'orange', BELAS: 'orange', RINGAN: 'green', KEMBUNG: 'red', SIHAT: 'green'},
      visual: {type: 'illustration', name: 'dg-day15'},
      glow: 'green',
      sfx: 'click',
    },
    {
      text: 'HARI KEDUA|PULUH LIMA|BADAN MULA|RASA BERTENAGA|TAK CEPAT|PENAT TAK LESU',
      colors: {KEDUA: 'orange', PULUH: 'orange', LIMA: 'orange', BERTENAGA: 'green'},
      marker: ['BERTENAGA'],
      visual: {type: 'illustration', name: 'dg-day25'},
      glow: 'green',
      sfx: 'click',
    },
    {
      text: 'BILA PERUT OK|BADAN PUN|RASA LAIN',
      colors: {OK: 'green', LAIN: 'green'},
      visual: {type: 'illustration', name: 'dg-happy-gut'},
      glow: 'green',
    },
    {
      text: 'TAPI TAKKAN NAK|MINUM YOGURT|DENGAN MAKAN|TEMPE|HARI-HARI KAN?',
      colors: {YOGURT: 'orange', TEMPE: 'orange', 'HARI-HARI': 'red'},
      visual: {type: 'illustration', name: 'dg-yogurt'},
      glow: 'orange',
      sfx: 'boing',
    },
    {
      text: 'NI PROBIOTIK|DOKTOR GUT',
      colors: {PROBIOTIK: 'green', DOKTOR: 'green', GUT: 'green'},
      marker: ['DOKTOR', 'GUT'],
      visual: {type: 'clip', src: CLIP, startFrom: 0.0, fullscreen: true, shiftX: -60},
      label: 'DR.GUT PROBIOTICS PLUS',
      sfx: 'ding',
    },
    {
      text: 'SEBIJI ADA|EMPAT STRAIN|PROBIOTIK|DUA PULUH|BILION CFU',
      colors: {EMPAT: 'orange', DUA: 'orange', PULUH: 'orange', BILION: 'orange', CFU: 'orange'},
      marker: ['BILION', 'CFU'],
      visual: {type: 'clip', src: CLIP, startFrom: 0.5, fullscreen: true, shiftX: -60},
      label: '20 BILLION CFU • 4 STRAIN',
    },
    {
      text: 'SIAP ADA|PREBIOTIK|DENGAN PROBIOTIK|SEKALI',
      colors: {PREBIOTIK: 'green', PROBIOTIK: 'green'},
      visual: {type: 'clip', src: CLIP, startFrom: 4.0, fullscreen: true, shiftX: -60},
      label: 'PREBIOTIK + PROBIOTIK',
    },
    {
      text: 'SEHARI SEBIJI JE|TAK PAYAH|FIKIR BANYAK',
      colors: {SEHARI: 'orange', SEBIJI: 'orange'},
      visual: {type: 'clip', src: CLIP, startFrom: 5.8, fullscreen: true, shiftX: -60},
      label: '1 BIJI SEHARI',
    },
    {
      text: 'BAYANGKAN|LEPAS MAKAN|PERUT TAK|KEMBUNG|SELESA JE|JALAN',
      colors: {KEMBUNG: 'red', SELESA: 'green'},
      visual: {type: 'illustration', name: 'dg-comfy'},
      glow: 'green',
      sfx: 'sparkle',
    },
    {
      text: 'BEG KUNING|ADA KAT BAWAH',
      colors: {KUNING: 'yellow'},
      marker: ['BEG', 'KUNING'],
      visual: {type: 'clip', src: CLIP, startFrom: 0.0, fullscreen: true, shiftX: -60},
      label: 'BEG KUNING KAT BAWAH 👇',
      sfx: 'pop',
    },
  ],
};
