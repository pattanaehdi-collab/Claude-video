import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: Pentavite Collagen ("simptom kendur -> korang perlukan kolagen").
 * Line 1 is the owner's own hook (from the Style 2 VTEAY script, skrip/magnesium-vteay-wanita.md);
 * rest written by Claude, line 2 narrowed to fine lines by the owner. Product facts from the earlier
 * Pentavite video (900mg fish collagen peptide, blood orange, delima, rasberi, chewable, 1 a day).
 * STYLE 1 with voice Nurin (female) and the female presenter; emotion tags, single take at 1.3x.
 * Symptom pictures: all photoreal (gpt-image-2.5-sunburst); 1 follows the Style 2 (sifupat hitam)
 * idea (holding a bra, then a clothed side view with a dashed line and red arrow). Modest, no nudity.
 * Flags given to owner: line 1 (buah dada lepas buka bra) sexual/aurat risk and an unsupported
 * firming claim; hair loss and knee lines are health claims; promo must be real.
 */
const CLIP = 'explainer/pentavite/produk.mp4';

export const PENTAVITE_KENDUR_NURIN: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,
  presenterStyle: 'woman',

  voiceover: 'explainer/pentavite-kendur-nurin/voiceover.mp3',
  captions: 'explainer/pentavite-kendur-nurin/captions.json',

  scenes: [
    {
      text: 'KALAU LEPAS|BUKA BRA|BUAH DADA KORANG|KENDUR SAMPAI|NAK JATUH|KORANG PERLUKAN|KOLAGEN',
      colors: {KENDUR: 'red', JATUH: 'red', KOLAGEN: 'orange'},
      marker: ['KOLAGEN'],
      visual: {type: 'illustration', name: 'pk-s1'},
      visualScale: 1.28,
      glow: 'red',
      sfx: 'whoosh',
    },
    {
      text: 'KALAU TENGOK|CERMIN|GARIS HALUS|MAKIN BANYAK|KORANG PERLUKAN|KOLAGEN',
      colors: {GARIS: 'red', HALUS: 'red', KOLAGEN: 'orange'},
      marker: ['KOLAGEN'],
      visual: {type: 'illustration', name: 'pk-s2'},
      visualScale: 1.28,
      glow: 'red',
      sfx: 'click',
    },
    {
      text: 'KALAU SIKAT|RAMBUT|RAMBUT GUGUR|PENUH KAT LANTAI|KORANG PERLUKAN|KOLAGEN',
      colors: {GUGUR: 'red', LANTAI: 'red', KOLAGEN: 'orange'},
      marker: ['KOLAGEN'],
      visual: {type: 'illustration', name: 'pk-s3'},
      visualScale: 1.28,
      glow: 'red',
      sfx: 'click',
    },
    {
      text: 'KALAU NAK|BANGUN SOLAT|LUTUT BUNYI|KRAT KRUP|KORANG PERLUKAN|KOLAGEN',
      colors: {LUTUT: 'red', KRAT: 'red', KRUP: 'red', KOLAGEN: 'orange'},
      marker: ['KOLAGEN'],
      visual: {type: 'illustration', name: 'pk-s4'},
      visualScale: 1.28,
      glow: 'red',
      sfx: 'impact',
    },
    {
      text: 'SEBAB LEPAS|UMUR DUA|PULUH LIMA|KOLAGEN DALAM|BADAN MAKIN|LAMA MAKIN|KURANG',
      colors: {DUA: 'orange', PULUH: 'orange', LIMA: 'orange', KOLAGEN: 'orange', KURANG: 'red'},
      marker: ['KURANG'],
      visual: {type: 'illustration', name: 'pk-collagen-drop'},
      glow: 'orange',
    },
    {
      text: 'TAPI TAKKAN NAK|MAKAN SUP|TULANG DENGAN|KULIT IKAN|HARI-HARI KAN?',
      colors: {SUP: 'orange', TULANG: 'orange', KULIT: 'orange', IKAN: 'orange', 'HARI-HARI': 'red'},
      visual: {type: 'illustration', name: 'pk-soup-fish'},
      glow: 'orange',
      sfx: 'boing',
    },
    {
      text: 'CARA SENANG|PENTAVITE COLLAGEN',
      colors: {PENTAVITE: 'orange', COLLAGEN: 'orange'},
      marker: ['PENTAVITE', 'COLLAGEN'],
      visual: {type: 'clip', src: CLIP, startFrom: 13.0, fullscreen: true, shiftX: -60},
      label: 'PENTAVITE COLLAGEN',
      sfx: 'ding',
    },
    {
      text: 'SEBIJI ADA|SEMBILAN RATUS|MILIGRAM FISH|COLLAGEN PEPTIDE|SIAP ADA|BLOOD ORANGE|DELIMA DENGAN|RASBERI',
      colors: {SEMBILAN: 'orange', RATUS: 'orange', MILIGRAM: 'orange', BLOOD: 'red', ORANGE: 'red', DELIMA: 'red', RASBERI: 'red'},
      marker: ['SEMBILAN', 'RATUS'],
      visual: {type: 'clip', src: CLIP, startFrom: 14.5, fullscreen: true, shiftX: -60},
      label: '900MG FISH COLLAGEN PEPTIDE',
    },
    {
      text: 'KUNYAH JE|RASA MASAM|MANIS TAK|PAHIT LANGSUNG',
      colors: {MASAM: 'green', MANIS: 'green', PAHIT: 'red'},
      visual: {type: 'clip', src: CLIP, startFrom: 6.4, fullscreen: true, shiftX: -60},
      label: 'KUNYAH • MASAM MANIS',
    },
    {
      text: 'SEHARI SEBIJI|LEPAS MAKAN|SEBOTOL CUKUP|SEBULAN',
      colors: {SEHARI: 'orange', SEBIJI: 'orange', SEBULAN: 'green'},
      visual: {type: 'clip', src: CLIP, startFrom: 6.8, fullscreen: true, shiftX: -60},
      label: '1 SEHARI • 1 BOTOL SEBULAN',
    },
    {
      text: 'TAPI HARGA|PROMO KAT|BEG KUNING NI|TAK TAHU|SAMPAI BILA TAU|SO KLIK|SEKARANG!',
      colors: {PROMO: 'red', KUNING: 'yellow', 'SEKARANG!': 'red'},
      marker: ['BEG', 'KUNING'],
      visual: {type: 'clip', src: CLIP, startFrom: 15.0, fullscreen: true, shiftX: -60},
      label: 'BEG KUNING KAT BAWAH 👇',
      sfx: 'pop',
    },
  ],
};
