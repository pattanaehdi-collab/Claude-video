import type {SfxCue} from '../../types';
import type {S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: VTEAY Magnesium Glycinate + Zinc, "Abu! Kortisol tinggi" (skrip/magnesium-vteay-kortisol.md).
 *
 * Timings match the Aisyah voice-over take 1 at 1.2x
 * (public/vo/magnesium-aisyah-take1-1.2x.mp3, captions in public/vo/magnesium-aisyah-take1-1.2x.json).
 * Render with: npm run render:magnesium  (composition "MagnesiumStyle2").
 */
/** 8s B-roll: bottle opened (0–3s), softgels poured (4s), softgels in the palm (5–8s). */
const PRODUCT_CLIP = 'broll/magnesium-product.mp4';
const GOLD = '#FFD26A';
const GREEN = '#7CFF6B';
const RED = '#FF4D6D';
const YELLOW = '#FFD21E';

const scenes: S2Scene[] = [
  // 1. HOOK 1: "Abu! Kalau selalu keluarkan air adik, kortisol tinggi!"
  {
    startMs: 0,
    endMs: 3850,
    theme: 'red',
    video: 'none',
    items: [
      {type: 'pill', text: 'Abu!', x: 540, y: 330, atMs: 0, color: RED, size: 60},
      // air belum keluar: closed bottle shaking, then the cap pops and it sprays on "air adik"
      {type: 'icon', name: 'soda', x: 540, y: 650, size: 320, atMs: 730, endMs: 1900, color: '#86DDFF', shake: true},
      {type: 'icon', name: 'sodaOpen', x: 540, y: 650, size: 320, atMs: 1900, color: '#86DDFF', instant: true},
      {type: 'icon', name: 'sodaJet', x: 540, y: 650, size: 320, atMs: 1900, color: '#86DDFF'},
      {type: 'pill', text: 'Kortisol tinggi!', x: 540, y: 1000, atMs: 2530, color: RED, size: 46},
    ],
  },
  // 2. HOOK 2: "Abu! Kalau ketagih tengok hamster, kortisol tinggi!"  (hamster picture)
  {
    startMs: 3850,
    endMs: 7520,
    theme: 'rust',
    video: 'none',
    items: [
      {type: 'pill', text: 'Abu!', x: 540, y: 330, atMs: 3930, color: RED, size: 60},
      {type: 'image', src: 'hook/mg-hamster.png', stamp: 'KORTISOL TINGGI', x: 540, y: 720, w: 600, h: 500, atMs: 5830, tilt: -2},
    ],
  },
  // 3. HOOK 3: "Abu! Kalau otak tak boleh fokus, kortisol tinggi!"
  {
    startMs: 7520,
    endMs: 11100,
    theme: 'red',
    video: 'none',
    items: [
      {type: 'pill', text: 'Abu!', x: 540, y: 330, atMs: 7600, color: RED, size: 60},
      {type: 'icon', name: 'brain', x: 540, y: 660, size: 280, atMs: 8600},
      {type: 'icon', name: 'question', x: 790, y: 500, size: 130, atMs: 9200, color: GOLD},
      {type: 'pill', text: 'Kortisol tinggi!', x: 540, y: 1000, atMs: 9800, color: RED, size: 46},
    ],
  },
  // 4. "Abang kena la kawal kortisol."
  {
    startMs: 11100,
    endMs: 12980,
    theme: 'ember', lab: true,
    video: 'none',
    items: [
      {type: 'pill', text: 'Kawal kortisol', x: 540, y: 450, atMs: 11200, color: GOLD, size: 54},
      {type: 'bar', label: 'KORTISOL', x: 540, y: 750, width: 760, from: 0.2, to: 0.95, color: RED, atMs: 11930, durMs: 700},
    ],
  },
  // 5. "Sebab lama-kelamaan, otak daripada bagus macam ni, end up jadi macam ni."  (brain pictures)
  {
    startMs: 12980,
    endMs: 17350,
    theme: 'purple',
    video: 'none',
    items: [
      {type: 'image', src: 'hook/mg-brain-good.png', x: 300, y: 680, w: 360, h: 370, atMs: 14930, label: 'Bagus', tilt: -2},
      {type: 'image', src: 'hook/mg-brain-bad.png', x: 780, y: 680, w: 360, h: 370, atMs: 16470, label: 'Macam ni?', tilt: 2},
    ],
  },
  // 6. "Salah satu ikhtiar dia, boleh amalkan magnesium! Tapi takkan pernah cukup dengan makanan."
  {
    startMs: 17350,
    endMs: 22350,
    theme: 'ocean', lab: true,
    video: 'none',
    items: [
      {type: 'pill', text: 'Ikhtiar', x: 540, y: 380, atMs: 17470, color: GOLD},
      {type: 'icon', name: 'capsule', x: 540, y: 620, size: 240, atMs: 19230, label: 'Magnesium', color: GOLD},
      {type: 'bar', label: 'DARI MAKANAN', x: 540, y: 1000, width: 700, from: 0, to: 0.3, color: RED, atMs: 21270, durMs: 600},
    ],
  },
  // 7. PRODUCT HERO (B-roll full screen): "Abang kena ambil supplement magnesium daripada VTEAY ni."
  {
    startMs: 22350,
    endMs: 25950,
    theme: 'ocean',
    video: 'full',
    src: PRODUCT_CLIP,
    srcStartMs: 0,
    items: [
      {type: 'pill', text: 'VTEAY Magnesium', x: 540, y: 380, atMs: 24670, color: GOLD, size: 54},
    ],
  },
  // 8. "Dalam ni ada 120 softgels. Sehari ambil 2 softgels. Satu botol tahan 2 bulan."  (softgels in the palm)
  {
    startMs: 25950,
    endMs: 31850,
    theme: 'deepsea',
    video: 'card',
    card: {x: 320, y: 640, w: 400, h: 600},
    src: PRODUCT_CLIP,
    srcStartMs: 3500,
    items: [
      {type: 'counter', x: 770, y: 440, from: 0, to: 120, atMs: 26670, durMs: 900, caption: 'SOFTGELS'},
      {type: 'pill', text: '2 biji sehari', x: 770, y: 720, atMs: 29000, color: GOLD},
      {type: 'pill', text: 'Tahan 2 bulan', x: 770, y: 860, atMs: 31000},
    ],
  },
  // 9. "InsyaAllah, kortisol tu bolehlah abang kawal sendiri. Dia taklah spiking."
  {
    startMs: 31850,
    endMs: 36050,
    theme: 'ocean',
    video: 'none',
    items: [
      {type: 'icon', name: 'brain', x: 540, y: 600, size: 260, atMs: 31900, color: GREEN},
      {type: 'pill', text: 'Kawal kortisol', x: 540, y: 900, atMs: 33700, color: GREEN},
      {type: 'pill', text: 'Tak spiking', x: 540, y: 1020, atMs: 35070, color: GOLD},
    ],
  },
  // 10. CTA: "Tapi harga promosi dekat beg kuning ni... kalau korang tak klik sekarang, kortisol korang tinggi!"
  {
    startMs: 36050,
    endMs: 43700,
    theme: 'deepsea',
    video: 'card',
    card: {x: 760, y: 560, w: 400, h: 600},
    src: PRODUCT_CLIP,
    srcStartMs: 1000,
    items: [
      {type: 'pill', text: 'Harga promosi', x: 290, y: 330, atMs: 36120, color: GOLD, size: 38},
      {type: 'icon', name: 'bag', x: 290, y: 520, size: 210, atMs: 37200, color: YELLOW},
      {type: 'pill', text: 'Klik sekarang!', x: 290, y: 760, atMs: 40470, color: YELLOW, size: 38},
      {type: 'icon', name: 'arrowDown', x: 290, y: 890, size: 100, atMs: 40700, color: YELLOW},
      {type: 'pill', text: 'Kortisol tinggi!', x: 540, y: 1010, atMs: 41930, color: RED, size: 44},
    ],
  },
];

// SFX: whoosh on every scene change, pop on labels, whoosh on pictures, sparkle on icons, ding on the CTA.
const sfx: SfxCue[] = [{sfx: 'riser', atMs: 0, volume: 0.22}];
scenes.forEach((s, i) => {
  if (i > 0) sfx.push({sfx: 'whoosh', atMs: Math.max(0, s.startMs - 120), volume: 0.35});
  (s.items ?? []).forEach((it) => {
    if (it.type === 'pill') sfx.push({sfx: 'pop', atMs: it.atMs, volume: 0.4});
    if (it.type === 'image') sfx.push({sfx: 'whoosh', atMs: it.atMs, volume: 0.3});
    if (it.type === 'icon') sfx.push({sfx: 'sparkle', atMs: it.atMs, volume: 0.18});
    if (it.type === 'counter' || it.type === 'bar') sfx.push({sfx: 'riser', atMs: it.atMs, volume: 0.25});
    if (it.type === 'icon' && it.name === 'sodaJet') sfx.push({sfx: 'impact', atMs: it.atMs, volume: 0.5});
    if (it.type === 'icon' && it.name === 'bag') sfx.push({sfx: 'ding', atMs: it.atMs + 200, volume: 0.45});
  });
});

export const MAGNESIUM_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 3,
  handle: '@sifu_pat4',
  keywords: [
    'abu!', 'kortisol', 'kortisol.', 'tinggi!', 'hamster,', 'otak', 'fokus,', 'bagus', 'magnesium!', 'magnesium',
    'makanan.', 'vteay', '120', 'softgels.', '2', 'bulan.', 'spiking.', 'promosi', 'beg', 'kuning', 'klik', 'sekarang,',
  ],
  disclaimer:
    'Visual hanya ilustrasi. Produk ini makanan tambahan, bukan ubat. Keputusan setiap individu berbeza.',
};
