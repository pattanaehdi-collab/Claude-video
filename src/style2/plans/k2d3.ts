import type {SfxCue} from '../../types';
import type {S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: K2 + D3 supplement, short script (skrip/k2d3-pendek.md).
 *
 * Timings match the Rizq Khalid voice-over take 1 at 1.2x speed
 * (public/vo/k2d3-pendek-rizq-take1-1.2x.mp3, captions in
 * public/vo/k2d3-pendek-rizq-take1-1.2x.captions.json).
 * Render with: npm run render:k2d3  (composition "K2d3Style2").
 */
/** 8s B-roll: bottle in hand (0–1s front, 1–3s back label, 3–4s front), then on the table (5–8s). */
const PRODUCT_CLIP = 'broll/k2d3-product.mp4';
const GOLD = '#FFD26A';
const GREEN = '#7CFF6B';
const RED = '#FF4D6D';

/** Hook pictures: our own line icons on white cards with a LOW T stamp. */
const HOOK_W = 780;
const HOOK_H = 566;

const scenes: S2Scene[] = [
  // 1. HOOK: "Ni low testosterone. Ni pun. Yang ni pun sama."  (4 pictures, fast swaps)
  {
    startMs: 0,
    endMs: 3300,
    theme: 'rust',
    video: 'none',
    items: [
      {type: 'pill', text: 'Low testosterone', x: 540, y: 330, atMs: 0, color: RED, size: 46},
      {type: 'image', icon: 'chest', iconColor: '#e8543e', stamp: 'LOW T', x: 540, y: 760, w: HOOK_W, h: HOOK_H, atMs: 0, endMs: 1450, label: 'Gynecomastia', tilt: -2},
      {type: 'image', icon: 'belly', iconColor: '#e8873e', stamp: 'LOW T', x: 540, y: 760, w: HOOK_W, h: HOOK_H, atMs: 1450, endMs: 2150, label: 'Perut boroi', tilt: 2},
      {type: 'image', icon: 'thinArm', iconColor: '#2f8f83', stamp: 'LOW T', x: 540, y: 760, w: HOOK_W, h: HOOK_H, atMs: 2150, endMs: 2750, label: 'Otot susut', tilt: -2},
      {type: 'image', icon: 'tired', iconColor: '#c2367a', stamp: 'LOW T', x: 540, y: 760, w: HOOK_W, h: HOOK_H, atMs: 2750, label: 'Badan lesu', tilt: 2},
    ],
  },
  // 2. "Ramai lelaki tak sedar, testosterone menurun tu ada kaitan dengan badan kurang vitamin D."
  {
    startMs: 3300,
    endMs: 7600,
    theme: 'ember',
    video: 'none',
    items: [
      {type: 'icon', name: 'man', x: 360, y: 600, size: 280, atMs: 3360},
      {type: 'icon', name: 'question', x: 760, y: 470, size: 140, atMs: 4030},
      {type: 'pill', text: 'Testosterone ↓', x: 540, y: 930, atMs: 4570, color: RED},
      {type: 'pill', text: 'Kurang vitamin D', x: 540, y: 1040, atMs: 6600, color: GOLD},
    ],
  },
  // 3. "Kat Malaysia je, 42.1% orang dewasa kurang vitamin D,"
  {
    startMs: 7600,
    endMs: 12050,
    theme: 'rust', lab: true,
    video: 'none',
    items: [
      {type: 'pill', text: 'Malaysia', x: 540, y: 380, atMs: 7800},
      {type: 'counter', x: 540, y: 640, from: 0, to: 42, atMs: 8630, durMs: 1500, caption: '% DEWASA'},
      {type: 'pill', text: '42.1% kurang vitamin D', x: 540, y: 1000, atMs: 10400, color: GOLD},
    ],
  },
  // 4. "sebab banyak duduk dalam bangunan, jarang kena matahari."
  {
    startMs: 12050,
    endMs: 14700,
    theme: 'ember',
    video: 'none',
    items: [
      {type: 'icon', name: 'building', x: 310, y: 650, size: 230, atMs: 12100, label: 'Dalam bangunan'},
      {type: 'icon', name: 'sun', x: 770, y: 650, size: 230, atMs: 13800, label: 'Jarang', color: GOLD},
      {type: 'icon', name: 'cross', x: 770, y: 600, size: 250, atMs: 14000, color: RED},
    ],
  },
  // 5. "Kesannya badan cepat letih, mood tak menentu, otot rasa lemah."
  {
    startMs: 14700,
    endMs: 18350,
    theme: 'rust',
    video: 'none',
    items: [
      {type: 'icon', name: 'battery', x: 540, y: 520, size: 230, atMs: 15400, color: RED},
      {type: 'pill', text: 'Cepat letih', x: 540, y: 800, atMs: 15800},
      {type: 'pill', text: 'Mood tak menentu', x: 540, y: 910, atMs: 16400},
      {type: 'pill', text: 'Otot rasa lemah', x: 540, y: 1020, atMs: 17430},
    ],
  },
  // 6. "Vitamin D ni penting untuk hormon."
  {
    startMs: 18350,
    endMs: 20550,
    theme: 'amber',
    video: 'none',
    items: [
      {type: 'icon', name: 'sun', x: 540, y: 600, size: 300, atMs: 18400, color: GOLD},
      {type: 'pill', text: 'Penting untuk hormon', x: 540, y: 990, atMs: 19200, color: GOLD},
    ],
  },
  // 7. "Tapi jangan ambil D3 seorang diri, kena gandingkan dengan K2."
  {
    startMs: 20550,
    endMs: 24100,
    theme: 'velto', lab: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'capsule', x: 320, y: 620, size: 220, atMs: 21400, label: 'D3', color: GOLD},
      {type: 'pill', text: 'Jangan seorang diri', x: 540, y: 380, atMs: 21800, color: RED, size: 36},
      {type: 'icon', name: 'capsule', x: 760, y: 620, size: 220, atMs: 23470, label: 'K2', color: GREEN},
      {type: 'pill', text: 'Kena gandingkan', x: 540, y: 1000, atMs: 22700},
    ],
  },
  // 8. "D3 bantu badan serap kalsium. K2 pula bantu bawa kalsium tu ke tulang."
  {
    startMs: 24100,
    endMs: 28500,
    theme: 'mint', lab: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'capsule', x: 260, y: 560, size: 170, atMs: 24130, label: 'D3', color: GOLD},
      {type: 'pill', text: 'Serap kalsium', x: 540, y: 880, atMs: 25470},
      {type: 'icon', name: 'capsule', x: 540, y: 560, size: 170, atMs: 26130, label: 'K2', color: GREEN},
      {type: 'icon', name: 'bone', x: 820, y: 560, size: 190, atMs: 28000, label: 'Tulang'},
      {type: 'pill', text: 'K2 bawa ke tulang', x: 540, y: 990, atMs: 26600, color: GREEN},
    ],
  },
  // 9. PRODUCT HERO (B-roll full screen): "Antara pilihan yang bagus untuk korang, NHA K2 + D3 ni."
  {
    startMs: 28500,
    endMs: 32400,
    theme: 'velto',
    video: 'full',
    src: PRODUCT_CLIP,
    srcStartMs: 3000,
    items: [
      {type: 'pill', text: 'K2 + D3', x: 540, y: 400, atMs: 30470, color: GREEN, size: 56},
    ],
  },
  // 10. "Dua-dua dah gabung dalam satu."
  {
    startMs: 32400,
    endMs: 34050,
    theme: 'mint',
    video: 'none',
    items: [
      {type: 'icon', name: 'capsule', x: 400, y: 620, size: 200, atMs: 32450, label: 'D3', color: GOLD},
      {type: 'icon', name: 'capsule', x: 680, y: 620, size: 200, atMs: 32600, label: 'K2', color: GREEN},
      {type: 'pill', text: '2 dalam 1', x: 540, y: 960, atMs: 33000, color: GOLD, size: 48},
    ],
  },
  // 11. "1000 IU D3 dan 100 mcg K2."
  {
    startMs: 34050,
    endMs: 36850,
    theme: 'velto', lab: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'flask', x: 540, y: 480, size: 200, atMs: 34070},
      {type: 'pill', text: '1000 IU D3', x: 540, y: 800, atMs: 34100, color: GOLD, size: 48},
      {type: 'pill', text: '100 mcg K2', x: 540, y: 920, atMs: 35330, color: GREEN, size: 48},
    ],
  },
  // 12. "Sebiji je sehari, satu botol 60 biji, tahan 2 bulan."  (bottle on the table, in a card)
  {
    startMs: 36850,
    endMs: 40250,
    theme: 'mint',
    video: 'card',
    card: {x: 320, y: 640, w: 400, h: 600},
    src: PRODUCT_CLIP,
    srcStartMs: 4600,
    items: [
      {type: 'pill', text: '1 biji sehari', x: 770, y: 400, atMs: 36870, color: GOLD},
      {type: 'counter', x: 770, y: 650, from: 1, to: 60, atMs: 37830, durMs: 1100, caption: 'BIJI'},
      {type: 'pill', text: 'Tahan 2 bulan', x: 770, y: 920, atMs: 39100},
    ],
  },
  // 13. "Dah ada halal JAKIM dan lulus KKM."  (back label in the card)
  {
    startMs: 40250,
    endMs: 42300,
    theme: 'velto',
    video: 'card',
    card: {x: 320, y: 640, w: 400, h: 600},
    src: PRODUCT_CLIP,
    srcStartMs: 1000,
    items: [
      {type: 'icon', name: 'shield', x: 770, y: 500, size: 190, atMs: 40400, label: 'Halal JAKIM', color: GREEN},
      {type: 'icon', name: 'check', x: 770, y: 840, size: 150, atMs: 41330, label: 'Lulus KKM', color: GREEN},
    ],
  },
  // 14. CTA: "Nak jaga hormon, tulang dan jantung, tekan link kat bawah. Sale tengah jalan, harga turun hari ni."
  {
    startMs: 42300,
    endMs: 48300,
    theme: 'mint',
    video: 'card',
    card: {x: 760, y: 560, w: 400, h: 600},
    src: PRODUCT_CLIP,
    srcStartMs: 2000,
    items: [
      {type: 'pill', text: 'Hormon · Tulang · Jantung', x: 540, y: 1000, atMs: 42350, size: 34},
      {type: 'icon', name: 'bag', x: 290, y: 470, size: 210, atMs: 44200, color: '#FFD21E'},
      {type: 'pill', text: 'Tekan link bawah', x: 290, y: 740, atMs: 44200, color: '#FFD21E', size: 38},
      {type: 'icon', name: 'arrowDown', x: 290, y: 870, size: 100, atMs: 44500, color: '#FFD21E'},
      {type: 'pill', text: 'Sale tengah jalan!', x: 540, y: 1110, atMs: 45370, color: RED, size: 40},
    ],
  },
];

// SFX: whoosh on every scene change, pop on labels and pictures, sparkle on icons, ding on the CTA.
const sfx: SfxCue[] = [{sfx: 'riser', atMs: 0, volume: 0.22}];
scenes.forEach((s, i) => {
  if (i > 0) sfx.push({sfx: 'whoosh', atMs: Math.max(0, s.startMs - 120), volume: 0.35});
  (s.items ?? []).forEach((it) => {
    if (it.type === 'pill') sfx.push({sfx: 'pop', atMs: it.atMs, volume: 0.4});
    if (it.type === 'image') sfx.push({sfx: 'whoosh', atMs: it.atMs, volume: 0.3});
    if (it.type === 'icon') sfx.push({sfx: 'sparkle', atMs: it.atMs, volume: 0.18});
    if (it.type === 'counter') sfx.push({sfx: 'riser', atMs: it.atMs, volume: 0.25});
    if (it.type === 'icon' && it.name === 'bag') sfx.push({sfx: 'ding', atMs: it.atMs + 200, volume: 0.45});
  });
});

export const K2D3_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 3,
  handle: '@sifu_pat4',
  keywords: [
    'testosterone', 'low', 'vitamin', 'd', 'd.', 'd,', 'malaysia', '42.1%', 'dewasa', 'bangunan', 'matahari',
    'letih', 'mood', 'lemah', 'hormon', 'd3', 'k2', 'kalsium', 'tulang', 'nha', '1000', 'iu', '100', 'mcg',
    'sebiji', '60', '2', 'bulan', 'halal', 'jakim', 'kkm', 'jantung', 'link', 'sale',
  ],
  disclaimer:
    'Visual hanya ilustrasi. Produk ini makanan tambahan, bukan ubat. Keputusan setiap individu berbeza.',
};
