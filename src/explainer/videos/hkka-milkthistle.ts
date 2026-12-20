import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: HKKA Lemon Milk Thistle (chewable tablets, liver support), pack.
 * STYLE 1 (frame box + presenter), voice Sifupat, take 1, 1.3x. Script written by Claude after a
 * reference video the owner sent; medical claims from that video ("hati rosak", "pulihkan", "FDA")
 * were left out. Not yet checked against the pack: 80% extract, 30 tablets, 2 a day after meals,
 * KKM, and the "beli 3 percuma 1" promo.
 * Hook picture: 3D render made with ElevenLabs (gpt-image-2.5-sunburst), cropped square.
 * Product: owner's pack video (muted, fullscreen) and pack photo cut out (pek.png).
 *
 * VOICEOVER (public/explainer/milkthistle-hkka/voiceover.txt; brand spoken "H. K. K. A.")
 */
const HOOK = 'explainer/milkthistle-hkka/hook.jpg';
const PEK = 'explainer/milkthistle-hkka/pek.png';
const VIDEO = 'explainer/milkthistle-hkka/produk.mp4';

export const HKKA_MILKTHISTLE: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/milkthistle-hkka/voiceover.mp3',
  captions: 'explainer/milkthistle-hkka/captions.json',

  scenes: [
    {
      text: 'BANGUN PAGI JE|MULUT RASA KERING|PAHIT|NAFAS PUN BERBAU?',
      colors: {KERING: 'red', PAHIT: 'red', BERBAU: 'red'},
      visual: {type: 'image', src: HOOK, height: 870},
      glow: 'red',
      sfx: 'whoosh',
    },
    {
      text: 'MINUM AIR|BANYAK-BANYAK PUN|TAK HILANG JUGA',
      colors: {HILANG: 'red'},
      visual: {type: 'illustration', name: 'drink-water'},
      visualScale: 1.18,
      glow: 'blue',
    },
    {
      text: 'RAMAI TAK TAHU|HATI NI|KERJA KERAS|SETIAP HARI|UNTUK PROSES|SISA DALAM BADAN',
      colors: {HATI: 'red', KERAS: 'orange'},
      marker: ['HATI'],
      visual: {type: 'illustration', name: 'liver-work'},
      visualScale: 1.1,
      glow: 'orange',
    },
    {
      text: 'BILA HATI PENAT|BADAN PUN RASA|TAK SEGAR',
      colors: {PENAT: 'red', SEGAR: 'gray'},
      visual: {type: 'illustration', name: 'liver-tired'},
      visualScale: 1.1,
      glow: 'purple',
    },
    {
      text: 'MAKAN TIMUN|MINUM AIR|LIDAH BUAYA|KADANG-KADANG|RASA TAK CUKUP',
      colors: {TIMUN: 'green', BUAYA: 'green', CUKUP: 'red'},
      visual: {type: 'emojiRow', items: ['🥒', '🪴', '🤷‍♂️']},
      glow: 'green',
    },
    {
      text: 'ORANG DULU-DULU|AMALKAN|MILK THISTLE|KUNYIT|DAN AKAR KUDZU|REBUS DAN MINUM|SETIAP HARI',
      colors: {MILK: 'purple', THISTLE: 'purple', KUNYIT: 'orange', KUDZU: 'green'},
      visual: {type: 'emojiRow', items: ['🪻', '🫚', '🍵']},
      glow: 'purple',
    },
    {
      text: 'TAPI TAKKAN NAK|REBUS SENDIRI|HARI-HARI?',
      colors: {'HARI-HARI': 'red'},
      visual: {type: 'emojiRow', items: ['🍲', '⏰', '😩']},
      glow: 'orange',
    },
    {
      text: 'CARA SENANG:|LEMON MILK THISTLE|DARI HKKA',
      colors: {LEMON: 'yellow', MILK: 'green', THISTLE: 'green', HKKA: 'green'},
      marker: ['HKKA'],
      visual: {type: 'clip', src: VIDEO, startFrom: 1.0, fullscreen: true, shiftX: -110},
      label: 'LEMON MILK THISTLE',
      glow: 'green',
      sfx: 'sparkle',
    },
    {
      text: 'SETIAP TABLET ADA|LAPAN PULUH PERATUS|EKSTRAK MILK THISTLE',
      colors: {LAPAN: 'green', PULUH: 'green', PERATUS: 'green'},
      marker: ['PERATUS'],
      visual: {type: 'counter', from: 0, to: 80, suffix: '%', color: 'green'},
      label: 'EKSTRAK MILK THISTLE',
      glow: 'green',
    },
    {
      text: 'DIGABUNGKAN DENGAN|LEMON|KUNYIT|DAN AKAR KUDZU',
      colors: {LEMON: 'yellow', KUNYIT: 'orange', KUDZU: 'green'},
      visual: {type: 'emojiRow', items: ['🍋', '🫚', '🌿']},
      glow: 'yellow',
    },
    {
      text: 'SATU PEK ADA|TIGA PULUH BIJI|DUA BIJI SEHARI|LEPAS MAKAN',
      colors: {TIGA: 'green', DUA: 'orange'},
      visual: {type: 'product', src: PEK, rays: false},
      visualScale: 1.5,
      label: '2 BIJI SEHARI',
      glow: 'green',
    },
    {
      text: 'RASA LEMON MANIS|KUNYAH JE|SENANG NAK|KONSISTEN',
      colors: {LEMON: 'yellow', MANIS: 'yellow'},
      visual: {type: 'emojiRow', items: ['🍋', '😋', '👍']},
      glow: 'yellow',
    },
    {
      text: 'DAH ADA|KELULUSAN KKM|DAN HALAL',
      colors: {KKM: 'green', HALAL: 'green'},
      visual: {type: 'emojiRow', items: ['🛡️', '✅']},
      label: 'KKM • HALAL',
      glow: 'green',
    },
    {
      text: 'SEKARANG TENGAH PROMO|BELI TIGA|PERCUMA SATU',
      colors: {PROMO: 'red', PERCUMA: 'red'},
      marker: ['PERCUMA'],
      visual: {type: 'emojiRow', items: ['🛍️', '🛍️', '🛍️', '🎁']},
      label: 'BELI 3 FREE 1',
      glow: 'red',
    },
    {
      text: 'MULA JAGA HATI|DARI SEKARANG',
      colors: {HATI: 'green'},
      visual: {type: 'illustration', name: 'liver-happy'},
      visualScale: 1.1,
      glow: 'green',
    },
    {
      text: 'TEKAN BEG KUNING|SEBELUM HABIS STOK!',
      colors: {KUNING: 'yellow'},
      marker: ['KUNING'],
      visual: {type: 'clip', src: VIDEO, startFrom: 4.0, fullscreen: true, shiftX: -110},
      label: 'LINK KAT BAWAH 👇',
      glow: 'yellow',
    },
  ],
};
