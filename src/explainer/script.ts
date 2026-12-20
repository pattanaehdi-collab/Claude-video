import type {ExplainerConfig} from './types';

/*
 * CURRENT EXPLAINER: Oxyenergy Lutein (blueberry lutein complex), second video.
 * STYLE 1 (frame box + presenter), voice Sifupat, take 1, 1.3x. Script: the owner's, word for word
 * (brand spoken "Oksienerji", subtitles OXYENERGY).
 * Risky lines flagged to the owner (kept as written): "Stop pakai cermin mata... mata makin teruk",
 * "sel mata dah rosak / hancur", "efektif". Not yet checked: "dua tablet sehari", promo 4 free vitamin C.
 * B-roll: the bottle footage from the first Lutein video (public/explainer/lutein/produk.mp4).
 *
 * VOICEOVER (public/explainer/lutein-v2/voiceover.txt)
 */
const CLIP = 'explainer/lutein/produk.mp4';

export const EXPLAINER: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/lutein-v2/voiceover.mp3',
  captions: 'explainer/lutein-v2/captions.json',

  scenes: [
    {
      text: 'STOP PAKAI|CERMIN MATA',
      colors: {STOP: 'red'},
      marker: ['STOP'],
      visual: {type: 'image', src: 'explainer/lutein-v2/hook.jpg', height: 870},
      glow: 'red',
      sfx: 'whoosh',
    },
    {
      text: 'KORANG INGAT|IA MEMBANTU?|SEBENARNYA MATA KORANG|MAKIN TERUK',
      colors: {TERUK: 'red'},
      visual: {type: 'emojiRow', items: ['🤔', '👁️', '📉']},
      glow: 'orange',
    },
    {
      text: 'CERMIN MATA|CUMA TUTUP|SIMPTOM',
      colors: {SIMPTOM: 'red'},
      visual: {type: 'emojiRow', items: ['👓', '🩹']},
      glow: 'blue',
    },
    {
      text: 'EYE DROP|PUN SAMA|TAK BAIKI PUNCA',
      colors: {PUNCA: 'red'},
      visual: {type: 'emojiRow', items: ['💧', '👁️', '❌']},
      glow: 'blue',
    },
    {
      text: 'PUNCA SEBENAR?|SEL MATA KORANG|DAH ROSAK',
      colors: {ROSAK: 'red'},
      marker: ['ROSAK'],
      visual: {type: 'emojiRow', items: ['🔍', '👁️']},
      glow: 'red',
    },
    {
      text: 'SEL CONE|DAN ROD|DALAM MATA|MULA HANCUR|BILA UMUR|MENINGKAT',
      colors: {CONE: 'orange', ROD: 'purple', HANCUR: 'red'},
      visual: {type: 'illustration', name: 'cone-rod'},
      visualScale: 1.12,
      glow: 'purple',
    },
    {
      text: 'TU SEBAB|PENGLIHATAN|MAKIN KABUR',
      colors: {KABUR: 'gray'},
      visual: {type: 'emojiRow', items: ['👁️', '🌫️']},
      glow: 'blue',
    },
    {
      text: 'PENYELESAIAN SEBENAR|KORANG KENA|BAGI NUTRISI|PADA SEL MATA',
      colors: {NUTRISI: 'green'},
      marker: ['NUTRISI'],
      visual: {type: 'emojiRow', items: ['🥕', '🫐', '👁️']},
      glow: 'green',
    },
    {
      text: 'LUTEIN|DARIPADA OXYENERGY',
      colors: {LUTEIN: 'purple', OXYENERGY: 'purple'},
      marker: ['OXYENERGY'],
      visual: {type: 'clip', src: CLIP, startFrom: 12.0, fullscreen: true, shiftX: -60},
      label: 'BLUEBERRY LUTEIN',
      glow: 'purple',
      sfx: 'sparkle',
    },
    {
      text: 'BAHAN SEMULA JADI NI|MEMANG BANTU|SUPPORT|KESIHATAN MATA|DENGAN EFEKTIF',
      colors: {SEMULA: 'green', JADI: 'green'},
      visual: {type: 'emojiRow', items: ['🌼', '🫐', '✨']},
      glow: 'green',
    },
    {
      text: 'CARA AMBIL|PUN SENANG JE|DUA TABLET SEHARI',
      colors: {DUA: 'orange'},
      visual: {type: 'emojiRow', items: ['💊', '💊']},
      label: '2 TABLET SEHARI',
      glow: 'orange',
    },
    {
      text: 'TAPI ADA|SATU MASALAH|LUTEIN OXYENERGY NI|SELALU HABIS STOK|SEBAB ADA PROMOSI|EMPAT BOTOL|FREE SATU|VITAMIN C',
      colors: {MASALAH: 'red', STOK: 'red', FREE: 'green'},
      marker: ['FREE'],
      visual: {type: 'emojiRow', items: ['🧴', '🎁', '🍊']},
      label: 'BELI 4 FREE VITAMIN C',
      glow: 'red',
    },
    {
      text: 'JADI KALAU KORANG|MASIH ADA REZEKI|BEG KUNING|DEKAT BAWAH TU|BOLEH TOLONG KORANG',
      colors: {KUNING: 'yellow', REZEKI: 'green'},
      marker: ['KUNING'],
      visual: {type: 'clip', src: CLIP, startFrom: 18.5, fullscreen: true, shiftX: -60},
      label: 'LINK KAT BAWAH 👇',
      glow: 'yellow',
    },
  ],
};
