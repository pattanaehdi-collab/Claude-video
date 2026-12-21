import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: Pentavite Men's Multi (zinc + taurine multivitamin for men).
 * STYLE 1 (frame box + presenter), voice Sifupat, 1.3x. Script: the owner's, tidied at their request
 * ("air mani" -> "air adik"), meaning unchanged.
 * Risky lines flagged to the owner: "air adik lebih banyak dan pekat", "fungsi lelaki pun ikut drop",
 * "tenaga naik balik". Not yet checked: "sebiji sehari".
 * B-roll: owner's bottle footage (public/explainer/pentavite-men/produk.mp4, 368x656, 21.8 s):
 *   0-1 s front label, 9-11 s tablets inside, 14-21 s front label + tablet in hand.
 * Hook: 3D testes render (ElevenLabs image), public/explainer/pentavite-men/hook.jpg.
 *
 * VOICEOVER: Sifupat take 1 at 1.3x (public/explainer/pentavite-men/voiceover.txt).
 */
const CLIP = 'explainer/pentavite-men/produk.mp4';
const HOOK = 'explainer/pentavite-men/hook.jpg';

export const PENTAVITE_MEN: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/pentavite-men/voiceover.mp3',
  captions: 'explainer/pentavite-men/captions.json',

  scenes: [
    {
      text: 'KALAU KORANG NAK|AIR ADIK|LEBIH BANYAK|DAN PEKAT',
      colors: {BANYAK: 'yellow', PEKAT: 'yellow'},
      visual: {type: 'image', src: HOOK, height: 870},
      glow: 'blue',
      sfx: 'whoosh',
    },
    {
      text: 'TAPI BADAN|ASYIK CEPAT PENAT|INI PUNCANYA',
      colors: {PENAT: 'red'},
      marker: ['PUNCANYA'],
      visual: {type: 'illustration', name: 'tired-man'},
      glow: 'red',
    },
    {
      text: 'ZINC DALAM|BADAN KORANG|DAH LAMA KOSONG',
      colors: {ZINC: 'blue', KOSONG: 'red'},
      visual: {type: 'illustration', name: 'zinc-empty'},
      glow: 'blue',
    },
    {
      text: 'BILA ZINC DROP|BUKAN TENAGA JE|YANG JATUH|FUNGSI LELAKI|PUN IKUT DROP',
      colors: {DROP: 'red', JATUH: 'red'},
      visual: {type: 'battery', from: 80, to: 10},
      glow: 'red',
    },
    {
      text: 'MULA-MULA|RASA PENAT JE|LEPAS TU|BADAN MAKIN LEMAU',
      colors: {LEMAU: 'red'},
      visual: {type: 'illustration', name: 'lemau-man'},
      glow: 'orange',
    },
    {
      text: 'BALIK KERJA|TERUS BARING|NAK BUAT APA PUN|TAK ADA TENAGA',
      colors: {BARING: 'red', TENAGA: 'red'},
      visual: {type: 'illustration', name: 'couch-man'},
      glow: 'orange',
    },
    {
      text: 'MASALAHNYA|ZINC NI|HILANG|SETIAP HARI',
      colors: {HILANG: 'red'},
      marker: ['SETIAP', 'HARI'],
      visual: {type: 'meter', label: 'ZINC', from: 70, to: 15, drops: true},
      glow: 'blue',
    },
    {
      text: 'MELALUI PELUH|DAN CUACA PANAS|BADAN TAK SEMPAT|GANTI BALIK',
      colors: {PELUH: 'blue', PANAS: 'red'},
      visual: {type: 'emojiRow', items: ['☀️', '🥵', '💦']},
      glow: 'orange',
    },
    {
      text: 'LAGI LAMA DIBIAR|LAGI TERUK|JADINYA',
      colors: {TERUK: 'red'},
      visual: {type: 'emojiRow', items: ['⏳', '📉']},
      glow: 'red',
    },
    {
      text: "PENTAVITE MEN'S MULTI|BANTU ISI SEMULA|ZINC, TAURINE|DAN NUTRIEN PENTING|UNTUK SISTEM LELAKI",
      colors: {PENTAVITE: 'blue', ZINC: 'blue', TAURINE: 'blue'},
      marker: ['PENTAVITE'],
      visual: {type: 'clip', src: CLIP, startFrom: 14.0, fullscreen: true, shiftX: -60},
      label: "PENTAVITE MEN'S MULTI",
      sfx: 'ding',
    },
    {
      text: 'SEBIJI SEHARI JE',
      colors: {SEBIJI: 'orange'},
      visual: {type: 'clip', src: CLIP, startFrom: 9.0, fullscreen: true, shiftY: 360},
      label: '1 BIJI SEHARI',
    },
    {
      text: 'BILA ZINC CUKUP|TENAGA NAIK BALIK|BADAN RASA|LEBIH RINGAN|LEBIH BERTENAGA',
      colors: {CUKUP: 'green', NAIK: 'green', BERTENAGA: 'green'},
      visual: {type: 'illustration', name: 'energy-man'},
      glow: 'green',
    },
    {
      text: 'JANGAN TUNGGU|SAMPAI BADAN|MAKIN DROP|TEKAN BEG KUNING|SEKARANG!',
      colors: {DROP: 'red', KUNING: 'yellow'},
      marker: ['BEG', 'KUNING'],
      visual: {type: 'clip', src: CLIP, startFrom: 19.0, fullscreen: true, shiftX: -60},
      label: 'LINK KAT BAWAH 👇',
      sfx: 'pop',
    },
  ],
};
