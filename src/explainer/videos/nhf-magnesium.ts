import type {ExplainerConfig} from '../types';

/*
 * CURRENT EXPLAINER: NHF magnesium (owner's script, word for word; addressed to "Adib").
 * STYLE 1 (frame box + presenter), voice Sifupat, 1.3x.
 * Risky lines flagged to the owner: fat "sebab kortisol tinggi", heartbeat as a sign to take magnesium,
 * "kurangkan selera makan manis".
 * B-roll (owner's): produk.mp4 = NHF Magnesium Bisglycinate 500mg Plus bottle (720x1280, 8 s, front label
 * 0-1 s and 3-8 s); kapsul.mp4 = capsule held over the open bottle (8 s).
 * Hook: 3D side-profile head with a double chin (ElevenLabs image) + a red dashed jawline drawn in.
 *
 * VOICEOVER: Sifupat take 1 at 1.3x (NHF spoken "N. H. F.", merged to NHF in captions).
 */
const CLIP = 'explainer/nhf-magnesium/produk.mp4';
const KAPSUL = 'explainer/nhf-magnesium/kapsul.mp4';

export const NHF_MAGNESIUM: ExplainerConfig = {
  brand: '@sifupat',
  disclaimer: '*Individual results may vary',
  maxWordsPerChunk: 3,
  wordsPerSecond: 3.8,
  frameBox: true,
  presenter: true,

  voiceover: 'explainer/nhf-magnesium/voiceover.mp3',
  captions: 'explainer/nhf-magnesium/captions.json',

  scenes: [
    {
      text: 'ADIB|JAWLINE KAU|TAK NAMPAK',
      colors: {JAWLINE: 'red'},
      marker: ['TAK', 'NAMPAK'],
      visual: {type: 'illustration', name: 'jawline'},
      visualScale: 1.12,
      glow: 'red',
      sfx: 'whoosh',
    },
    {
      text: 'PINGGANG DAN PEHA|BERLEMAK|SEMUA NI SEBAB|KORTISOL TINGGI',
      colors: {BERLEMAK: 'red', KORTISOL: 'orange'},
      marker: ['KORTISOL', 'TINGGI'],
      visual: {type: 'illustration', name: 'waist-thigh'},
      visualScale: 1.15,
      glow: 'orange',
    },
    {
      text: 'KAU JOGGING|EXERCISE|MACAM MANA PUN|MEMANG SUSAH|NAK TURUN',
      colors: {SUSAH: 'red'},
      visual: {type: 'emojiRow', items: ['🏃', '😩', '⚖️']},
      glow: 'red',
    },
    {
      text: 'JANTUNG BERDEGUP|TAK MENENTU',
      colors: {JANTUNG: 'red'},
      visual: {type: 'emoji', emoji: '💓', anim: 'bounce'},
      glow: 'red',
    },
    {
      text: 'BAWAH MATA|BERGERAK SENDIRI',
      colors: {BERGERAK: 'orange'},
      visual: {type: 'illustration', name: 'eye-twitch'},
      glow: 'orange',
    },
    {
      text: 'KAKI KEBAS|WAKTU TIDUR NI|PUN TANDA|KORTISOL TINGGI',
      colors: {KEBAS: 'red', KORTISOL: 'orange'},
      visual: {type: 'emojiRow', items: ['🦵', '⚡', '🛌']},
      glow: 'blue',
    },
    {
      text: 'KALAU KAU ADA|TANDA NI ADIB|AMBIL MAGNESIUM|SATU BIJI|SETIAP MALAM|SEBELUM TIDUR',
      colors: {MAGNESIUM: 'green', SATU: 'orange'},
      marker: ['MAGNESIUM'],
      visual: {type: 'element', symbol: 'Mg', number: 12, name: 'MAGNESIUM', sideEmoji: '🌙'},
      glow: 'green',
    },
    {
      text: 'BILA KAU STRESS|NAK TIDUR PUN SUSAH|PUKUL TIGA PAGI|TERJAGA',
      colors: {STRESS: 'red', TERJAGA: 'red'},
      visual: {type: 'emojiRow', items: ['😰', '🕒', '🛏️']},
      glow: 'purple',
    },
    {
      text: 'BANGUN PAGI|BADAN KAU|RASA RABAK GILA',
      colors: {RABAK: 'red'},
      visual: {type: 'illustration', name: 'tired-man'},
      glow: 'red',
    },
    {
      text: 'INI MAGNESIUM|DARIPADA NHF|ADA HALAL|DAN KKM',
      colors: {NHF: 'green', HALAL: 'green', KKM: 'green'},
      marker: ['NHF'],
      visual: {type: 'clip', src: CLIP, startFrom: 5.5, fullscreen: true, shiftX: -60},
      label: 'MAGNESIUM BISGLYCINATE',
      sfx: 'ding',
    },
    {
      text: 'DALAM NI ADA|ENAM PULUH BIJI|BANTU KURANGKAN|SELERA MAKAN MANIS|DAN BANTU|TIDUR LENA',
      colors: {ENAM: 'orange', PULUH: 'orange', LENA: 'green'},
      visual: {type: 'clip', src: KAPSUL, startFrom: 3.0, fullscreen: true, shiftX: -60},
      label: '60 BIJI',
    },
    {
      text: 'INSYAALLAH BANTU|REHAT CUKUP|BANGUN PAGI|LEBIH BERTENAGA',
      colors: {CUKUP: 'green', BERTENAGA: 'green'},
      visual: {type: 'illustration', name: 'energy-man'},
      glow: 'green',
    },
    {
      text: 'MASALAHNYA|STOK CEPAT HABIS|BOLEH CUBA|SEBOTOL DULU|TEKAN BEG KUNING|KAT BAWAH!',
      colors: {HABIS: 'red', KUNING: 'yellow'},
      marker: ['BEG', 'KUNING'],
      visual: {type: 'clip', src: CLIP, startFrom: 6.0, fullscreen: true, shiftX: -60},
      label: 'LINK KAT BAWAH 👇',
      sfx: 'pop',
    },
  ],
};
