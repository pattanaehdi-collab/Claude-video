import type {ExplainerConfig} from './types';

/*
 * CURRENT EXPLAINER: Oxyenergy Dailybiome (botanical beverage mix, orange, with probiotics), sachets.
 * STYLE 1 (frame box + presenter), voice Sifupat, 1.3x. Script: owner's (from a Chinese-Malaysian
 * speaker's video) rewritten into conversational Malay at the owner's request.
 * Not yet checked against the pack: "kelulusan KKM", "satu sachet sehari". The footage shows the
 * powder poured into water, while the script says "koyak je terus makan".
 *
 * VOICEOVER (public/explainer/oxyenergy-probiotik/voiceover.txt; brand spelled "Oksienerji" there)
 */
const BOX = 'explainer/oxyenergy-probiotik/produk.mp4';
const SACHET = 'explainer/oxyenergy-probiotik/sachet.mp4';

export const EXPLAINER: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/oxyenergy-probiotik/voiceover.mp3',
  captions: 'explainer/oxyenergy-probiotik/captions.json',

  scenes: [
    {
      text: 'PERUT BUNCIT|MACAM NI|PAKAI BAJU PUN|TAK CANTIK',
      colors: {BUNCIT: 'red', CANTIK: 'red'},
      visual: {type: 'illustration', name: 'tight-shirt'},
      glow: 'red',
      sfx: 'whoosh',
    },
    {
      text: 'TAPI SEBENARNYA|NI BUKAN LEMAK|NI PERUT KEMBUNG|ATAU BLOATED',
      colors: {LEMAK: 'gray', KEMBUNG: 'blue', BLOATED: 'blue'},
      marker: ['BLOATED'],
      visual: {type: 'illustration', name: 'bloated-belly'},
      glow: 'blue',
    },
    {
      text: 'PUNCANYA SISTEM|PENCERNAAN KITA|DAH JADI PERLAHAN|MAKANAN TERSEKAT|KAT SINI',
      colors: {PERLAHAN: 'red', TERSEKAT: 'red'},
      marker: ['TERSEKAT'],
      visual: {type: 'illustration', name: 'slow-gut'},
      glow: 'orange',
    },
    {
      text: 'ANGIN PUN TERKUMPUL|DALAM PERUT|PERUT RASA KERAS|NAK BUANG|AIR BESAR PUN|SUSAH',
      colors: {ANGIN: 'blue', KERAS: 'red', SUSAH: 'red'},
      visual: {type: 'emojiRow', items: ['💨', '🚽', '😣']},
      glow: 'blue',
    },
    {
      text: 'DALAM USUS KITA|ADA DUA JENIS|BAKTERIA|YANG BAIK|DAN YANG JAHAT|YANG BAIK NI|NAMANYA PROBIOTIK',
      colors: {BAIK: 'green', JAHAT: 'purple', PROBIOTIK: 'green'},
      marker: ['PROBIOTIK'],
      visual: {type: 'illustration', name: 'gut-bacteria'},
      glow: 'green',
    },
    {
      text: 'KALAU BADAN KURANG|PROBIOTIK|MACAM NILAH JADINYA|PENCERNAAN TAK LANCAR|SUSAH NAK|KE TANDAS|PERUT KEMBUNG',
      colors: {KURANG: 'red', LANCAR: 'red', KEMBUNG: 'blue'},
      visual: {type: 'battery', from: 80, to: 12},
      label: 'PROBIOTIK',
      glow: 'red',
    },
    {
      text: 'ADA YANG SAMPAI|NAIK JERAWAT|KAT MUKA DAN BADAN|SEBAB TOKSIN|DALAM BADAN|TAK DAPAT DIBUANG',
      colors: {JERAWAT: 'red', TOKSIN: 'purple'},
      marker: ['JERAWAT'],
      visual: {type: 'illustration', name: 'acne-face'},
      glow: 'pink',
    },
    {
      text: 'SEBAB TU SESUAI|SANGAT AMALKAN|PROBIOTIK',
      colors: {PROBIOTIK: 'green'},
      marker: ['PROBIOTIK'],
      visual: {type: 'emojiRow', items: ['🦠', '💚', '😊']},
      glow: 'green',
    },
    {
      text: 'SAYA PILIH|PROBIOTIK DARIPADA|OXYENERGY|DAH ADA KELULUSAN|KKM DAN HALAL',
      colors: {OXYENERGY: 'blue', KKM: 'green', HALAL: 'green'},
      visual: {type: 'clip', src: BOX, startFrom: 5.0, fullscreen: true, shiftX: -110},
      label: 'KKM • HALAL',
      glow: 'blue',
      sfx: 'sparkle',
    },
    {
      text: 'AMBIL SATU SACHET|JE SEHARI|LEPAS MAKAN|DIA DALAM BENTUK|SERBUK|KOYAK JE|TERUS MAKAN',
      colors: {SATU: 'blue', SACHET: 'blue', SERBUK: 'orange'},
      marker: ['LEPAS', 'MAKAN'],
      visual: {type: 'clip', src: SACHET, startFrom: 0, fullscreen: true, shiftX: -170},
      label: '1 SACHET SEHARI',
      glow: 'blue',
    },
    {
      text: 'KENAPA LEPAS MAKAN?|SEBAB LEPAS MAKAN|TAHAP ASID|DALAM PERUT|DAH TURUN',
      colors: {ASID: 'green', TURUN: 'green'},
      marker: ['TURUN'],
      visual: {type: 'illustration', name: 'stomach-acid'},
      glow: 'green',
    },
    {
      text: 'JADI PROBIOTIK|BOLEH DUDUK|LEBIH LAMA|DALAM USUS|LAGI LAMA|LAGI BAGUS',
      colors: {PROBIOTIK: 'green', LAMA: 'green', BAGUS: 'green'},
      visual: {type: 'illustration', name: 'gut-good'},
      glow: 'green',
    },
    {
      text: 'RASA DIA|MASAM-MASAM MANIS|PERISA OREN|SEDAP|SENANG NAK MAKAN',
      colors: {MANIS: 'pink', OREN: 'orange', SEDAP: 'green'},
      marker: ['OREN'],
      visual: {type: 'emojiRow', items: ['🍊', '😋', '👍']},
      glow: 'orange',
    },
    {
      text: 'NAK CUBA|TEKAN LINK|KAT BAWAH NI',
      colors: {LINK: 'yellow'},
      marker: ['LINK'],
      visual: {type: 'clip', src: BOX, startFrom: 0.2, fullscreen: true, shiftX: -110},
      label: 'LINK KAT BAWAH 👇',
      glow: 'yellow',
    },
  ],
};
