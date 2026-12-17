import type {SfxCue} from '../../types';
import type {S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: VTEAY Omega-3 Fish Oil (script in skrip/omega3-vteay-tiruvasi-ugc.md).
 *
 * Timings match the Rizq Khalid voice-over take 1 (ElevenLabs,
 * public/vo/vteay-rizq-take1.mp3, captions in public/vo/vteay-rizq-take1.captions.json).
 * Render with: npm run render:vteay  (composition "VteayStyle2").
 * Also selectable in any Style 2 composition with the prop planId: "vteay".
 */
/** 8s B-roll: hand opens the VTEAY bottle and lifts one softgel (public/broll/vteay-product.mp4). */
const PRODUCT_CLIP = 'broll/vteay-product.mp4';
const GOLD = '#FFD45C';

const scenes: S2Scene[] = [
  // 1. HOOK (neon): a man taking two softgels. "Ambil je dua biji ni sehari, kalau umur dah masuk tiga puluhan."
  {
    startMs: 0,
    endMs: 3900,
    theme: 'ocean',
    video: 'none',
    items: [
      {type: 'icon', name: 'man', x: 420, y: 650, size: 380, atMs: 80, color: '#5CD2FF'},
      {type: 'icon', name: 'capsule', x: 545, y: 540, size: 95, atMs: 760, color: GOLD},
      {type: 'icon', name: 'capsule', x: 625, y: 505, size: 95, atMs: 900, color: GOLD},
      {type: 'pill', text: '2 biji sehari', x: 540, y: 960, atMs: 1360, color: GOLD, size: 46},
      {type: 'pill', text: 'Umur 30-an?', x: 540, y: 1070, atMs: 2280, size: 38},
    ],
  },
  // 2. "Sebab bila umur meningkat, kena jaga jantung dengan otak dari awal."
  {
    startMs: 3900,
    endMs: 8300,
    theme: 'deepsea',
    video: 'none',
    items: [
      {type: 'bar', label: 'UMUR', x: 540, y: 470, width: 560, from: 0.2, to: 0.85, atMs: 4480, durMs: 1200},
      {type: 'icon', name: 'heart', x: 320, y: 720, size: 210, atMs: 6320, label: 'Jantung', color: '#FF6F8C'},
      {type: 'icon', name: 'brain', x: 760, y: 720, size: 210, atMs: 6960, label: 'Otak', color: '#D58CFF'},
      {type: 'pill', text: 'Jaga dari awal', x: 540, y: 1050, atMs: 7400, color: GOLD},
    ],
  },
  // 3. PRODUCT HERO (B-roll full screen, label to camera): "Ni Omega-3 Fish Oil VTEAY."
  {
    startMs: 8300,
    endMs: 11550,
    theme: 'ocean',
    video: 'full',
    src: PRODUCT_CLIP,
    srcStartMs: 0,
    items: [
      {type: 'pill', text: 'VTEAY', x: 540, y: 410, atMs: 10240, color: GOLD, size: 52},
      {type: 'pill', text: 'Omega-3 Fish Oil', x: 540, y: 520, atMs: 8800, color: '#5CD2FF', size: 36},
    ],
  },
  // 4. "Membantu menyokong kesihatan jantung dengan otak."
  {
    startMs: 11550,
    endMs: 14380,
    theme: 'ocean', lab: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'capsule', x: 540, y: 470, size: 170, atMs: 11600, color: GOLD},
      {type: 'icon', name: 'heart', x: 320, y: 760, size: 200, atMs: 13040, color: '#FF6F8C'},
      {type: 'icon', name: 'brain', x: 760, y: 760, size: 200, atMs: 13840, color: '#D58CFF'},
      {type: 'pill', text: 'Membantu menyokong', x: 540, y: 1040, atMs: 12080},
    ],
  },
  // 5. "Dia ada saiz tiga puluh, enam puluh, seratus dua puluh biji. Baik ambil terus seratus dua puluh biji, lagi berbaloi."
  {
    startMs: 14380,
    endMs: 20850,
    theme: 'deepsea',
    video: 'none',
    items: [
      {type: 'icon', name: 'capsule', x: 260, y: 560, size: 140, atMs: 15000, label: '30 biji'},
      {type: 'icon', name: 'capsule', x: 540, y: 560, size: 170, atMs: 15840, label: '60 biji'},
      {type: 'icon', name: 'capsule', x: 820, y: 560, size: 200, atMs: 16560, label: '120 biji', color: GOLD},
      {type: 'icon', name: 'star', x: 820, y: 380, size: 110, atMs: 18560, color: GOLD},
      {type: 'pill', text: 'Ambil terus 120 biji', x: 540, y: 930, atMs: 18120, color: GOLD},
      {type: 'pill', text: 'Lagi berbaloi', x: 540, y: 1040, atMs: 20080, size: 42},
    ],
  },
  // 6. "Yang orang selalu tanya: hanyir tak? Tak hanyir pun, senang telan."  (softgel close-up in a card)
  {
    startMs: 20850,
    endMs: 25330,
    theme: 'ocean',
    video: 'card',
    card: {x: 330, y: 640, w: 400, h: 600},
    src: PRODUCT_CLIP,
    srcStartMs: 4200,
    items: [
      {type: 'icon', name: 'fish', x: 780, y: 470, size: 180, atMs: 22160, label: 'Hanyir?'},
      {type: 'icon', name: 'cross', x: 780, y: 470, size: 210, atMs: 23030, color: '#FF4D6D'},
      {type: 'pill', text: 'Tak hanyir', x: 780, y: 760, atMs: 23200, color: '#52FFAA'},
      {type: 'pill', text: 'Senang telan', x: 780, y: 870, atMs: 24360},
    ],
  },
  // 7. "Ada nombor KKM, jadi tak payah risau."
  {
    startMs: 25330,
    endMs: 27780,
    theme: 'deepsea', lab: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'shield', x: 540, y: 620, size: 260, atMs: 25480, label: 'Nombor KKM', color: '#52FFAA'},
      {type: 'pill', text: 'Tak payah risau', x: 540, y: 1020, atMs: 26680},
    ],
  },
  // 8. "Dua biji lepas sarapan je, senang."
  {
    startMs: 27780,
    endMs: 30000,
    theme: 'ocean',
    video: 'none',
    items: [
      {type: 'icon', name: 'capsule', x: 260, y: 640, size: 150, atMs: 27800, color: GOLD},
      {type: 'icon', name: 'capsule', x: 420, y: 640, size: 150, atMs: 28000, color: GOLD},
      {type: 'icon', name: 'cup', x: 760, y: 640, size: 200, atMs: 28520, label: 'Lepas sarapan'},
      {type: 'pill', text: '2 biji je', x: 340, y: 950, atMs: 28100, color: GOLD},
    ],
  },
  // 9. CTA: "Nak cuba, tekan beg kuning dekat bawah ni."  (B-roll card: softgel held up)
  {
    startMs: 30000,
    endMs: 33400,
    theme: 'deepsea',
    video: 'card',
    card: {x: 720, y: 580, w: 420, h: 620},
    src: PRODUCT_CLIP,
    srcStartMs: 4700,
    items: [
      {type: 'icon', name: 'bag', x: 270, y: 560, size: 210, atMs: 30800, color: '#FFD21E'},
      {type: 'pill', text: 'Tekan beg kuning', x: 330, y: 850, atMs: 31120, color: '#FFD21E', size: 40},
      {type: 'icon', name: 'arrowDown', x: 330, y: 1010, size: 110, atMs: 31480, color: '#FFD21E'},
    ],
  },
];

// SFX: whoosh on every scene change, pop on every label, sparkle on icons, ding on the CTA.
const sfx: SfxCue[] = [{sfx: 'riser', atMs: 0, volume: 0.22}];
scenes.forEach((s, i) => {
  if (i > 0) sfx.push({sfx: 'whoosh', atMs: Math.max(0, s.startMs - 120), volume: 0.35});
  (s.items ?? []).forEach((it) => {
    if (it.type === 'pill') sfx.push({sfx: 'pop', atMs: it.atMs, volume: 0.4});
    if (it.type === 'icon') sfx.push({sfx: 'sparkle', atMs: it.atMs, volume: 0.18});
    if (it.type === 'bar') sfx.push({sfx: 'riser', atMs: it.atMs, volume: 0.25});
    if (it.type === 'icon' && it.name === 'bag') sfx.push({sfx: 'ding', atMs: it.atMs + 200, volume: 0.45});
  });
});

export const VTEAY_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 3,
  handle: '@sifu_pat4',
  keywords: [
    'dua', 'biji', 'sehari', 'umur', 'puluhan', 'meningkat', 'jantung', 'otak', 'awal', 'omega-3', 'vteay',
    'membantu', 'menyokong', '30', '60', '120', 'berbaloi', 'hanyir', 'telan', 'kkm', 'risau', 'sarapan',
    'beg', 'kuning',
  ],
  wordFixes: {vteay: 'VTEAY', veteay: 'VTEAY', bag: 'beg', bek: 'beg'},
  disclaimer:
    'Visual hanya ilustrasi. Produk ini makanan tambahan, bukan ubat. Keputusan setiap individu berbeza.',
};
