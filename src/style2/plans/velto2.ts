import type {SfxCue} from '../../types';
import type {S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: Velto v2 "3 tempat bau" (skrip/velto-v2-3tempat.md).
 *
 * Timings match the Rizq Khalid voice-over take 1 at 1.2x
 * (public/vo/velto-v2-rizq-take1-1.2x.mp3, captions in public/vo/velto-v2-rizq-take1-1.2x.json).
 * Render with: npm run render:velto2  (composition "VeltoV2Style2").
 */
/** 8s B-roll: Velto bottle in hand, in a car. */
const PRODUCT_CLIP = 'broll/velto-product.mp4';
const GOLD = '#FFD26A';
const GREEN = '#7CFF6B';
const RED = '#FF4D6D';
const YELLOW = '#FFD21E';

/** Hook pictures: 2D cartoon illustrations generated for this video (public/hook/velto-*.png). */
const HOOK_W = 780;
const HOOK_H = 520;

const scenes: S2Scene[] = [
  // 1. HOOK: "Deodoran cuma jaga satu tempat je. Padahal bau badan boleh datang dari tiga tempat."
  {
    startMs: 0,
    endMs: 4750,
    theme: 'rust',
    video: 'none',
    items: [
      {type: 'pill', text: 'Bau badan?', x: 540, y: 330, atMs: 0, color: RED, size: 46},
      {type: 'image', src: 'hook/velto-1.png', stamp: '1 TEMPAT', x: 540, y: 760, w: HOOK_W, h: HOOK_H, atMs: 0, endMs: 2100, label: 'Deodoran', tilt: -2},
      {type: 'image', src: 'hook/velto-2.png', x: 540, y: 760, w: HOOK_W, h: HOOK_H, atMs: 2100, endMs: 3500, label: 'Masih bau?', tilt: 2},
      {type: 'image', src: 'hook/velto-3.png', stamp: '3 TEMPAT?', x: 540, y: 760, w: HOOK_W, h: HOOK_H, atMs: 3500, label: 'Dari mana?', tilt: -2},
    ],
  },
  // 2. "Pertama, ketiak. Pagi dah pakai deodoran, petang dah rasa tak yakin nak angkat tangan."
  {
    startMs: 4750,
    endMs: 9600,
    theme: 'ember',
    video: 'none',
    items: [
      {type: 'pill', text: '1', x: 540, y: 380, atMs: 4800, color: GOLD, size: 110},
      {type: 'icon', name: 'armpit', x: 400, y: 640, size: 260, atMs: 5400},
      {type: 'icon', name: 'smell', x: 720, y: 660, size: 170, atMs: 7530, color: RED},
      {type: 'pill', text: 'Ketiak', x: 540, y: 900, atMs: 5400, color: GOLD, size: 48},
      {type: 'pill', text: 'Petang dah tak yakin', x: 540, y: 1020, atMs: 7530},
    ],
  },
  // 3. "Kedua, mulut. Dah gosok gigi, tapi bila bercakap dekat-dekat, risau juga."
  {
    startMs: 9600,
    endMs: 14480,
    theme: 'rust',
    video: 'none',
    items: [
      {type: 'pill', text: '2', x: 540, y: 380, atMs: 9670, color: GOLD, size: 110},
      {type: 'icon', name: 'mouth', x: 400, y: 640, size: 250, atMs: 10200},
      {type: 'icon', name: 'smell', x: 720, y: 660, size: 170, atMs: 12400, color: RED},
      {type: 'pill', text: 'Mulut', x: 540, y: 900, atMs: 10200, color: GOLD, size: 48},
      {type: 'pill', text: 'Risau bila dekat', x: 540, y: 1020, atMs: 13470},
    ],
  },
  // 4. "Ketiga, kawasan sulit. Yang ni orang jarang cakap, tapi ramai yang risau, lagi-lagi masa cuaca panas."
  {
    startMs: 14480,
    endMs: 20550,
    theme: 'ember',
    video: 'none',
    items: [
      {type: 'pill', text: '3', x: 540, y: 380, atMs: 14530, color: GOLD, size: 110},
      {type: 'icon', name: 'underwear', x: 380, y: 640, size: 240, atMs: 15130},
      {type: 'pill', text: 'Kawasan sulit', x: 540, y: 900, atMs: 15130, color: GOLD, size: 48},
      {type: 'pill', text: 'Ramai yang risau', x: 540, y: 1020, atMs: 18070},
      {type: 'icon', name: 'sun', x: 720, y: 640, size: 210, atMs: 19670, label: 'Cuaca panas', color: GOLD},
    ],
  },
  // 5. "Deodoran, ubat gigi, sabun, semua tu jaga dekat luar je."
  {
    startMs: 20550,
    endMs: 24250,
    theme: 'rust', lab: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'deodorant', x: 240, y: 560, size: 170, atMs: 20600, label: 'Deodoran'},
      {type: 'icon', name: 'toothpaste', x: 540, y: 560, size: 170, atMs: 21270, label: 'Ubat gigi'},
      {type: 'icon', name: 'soap', x: 840, y: 560, size: 170, atMs: 22030, label: 'Sabun'},
      {type: 'bar', label: 'LUAR JE', x: 540, y: 950, width: 760, from: 0, to: 0.5, color: RED, atMs: 23530, durMs: 600},
    ],
  },
  // 6. PRODUCT HERO (B-roll full screen): "Velto ni bantu dari dalam."
  {
    startMs: 24250,
    endMs: 26050,
    theme: 'velto',
    video: 'full',
    src: PRODUCT_CLIP,
    srcStartMs: 3500,
    items: [
      {type: 'pill', text: 'Bantu dari DALAM', x: 540, y: 400, atMs: 25500, color: GREEN, size: 52},
    ],
  },
  // 7. "Dalam ni ada parsley, peppermint dan klorofilin."
  {
    startMs: 26050,
    endMs: 28600,
    theme: 'velto', lab: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'leaf', x: 240, y: 620, size: 190, atMs: 26670, label: 'Parsley', color: GREEN},
      {type: 'icon', name: 'leaf', x: 540, y: 620, size: 190, atMs: 27270, label: 'Peppermint', color: '#7AFFE6'},
      {type: 'icon', name: 'drop', x: 840, y: 620, size: 190, atMs: 27930, label: 'Klorofilin', color: GREEN},
    ],
  },
  // 8. "Halal dan ada lab test."  (bottle in a card)
  {
    startMs: 28600,
    endMs: 30300,
    theme: 'mint',
    video: 'card',
    card: {x: 320, y: 640, w: 400, h: 600},
    src: PRODUCT_CLIP,
    srcStartMs: 4600,
    items: [
      {type: 'icon', name: 'shield', x: 770, y: 500, size: 190, atMs: 28670, label: 'Halal', color: GREEN},
      {type: 'icon', name: 'flask', x: 770, y: 840, size: 170, atMs: 29630, label: 'Lab test', color: GREEN},
    ],
  },
  // 9. "Sehari satu biji je. Satu botol tiga puluh biji, cukup sebulan."
  {
    startMs: 30300,
    endMs: 33850,
    theme: 'velto',
    video: 'card',
    card: {x: 320, y: 640, w: 400, h: 600},
    src: PRODUCT_CLIP,
    srcStartMs: 0,
    items: [
      {type: 'pill', text: '1 biji sehari', x: 770, y: 400, atMs: 30380, color: GOLD},
      {type: 'counter', x: 770, y: 650, from: 1, to: 30, atMs: 32270, durMs: 900, caption: 'BIJI'},
      {type: 'pill', text: 'Cukup sebulan', x: 770, y: 920, atMs: 33400},
    ],
  },
  // 10. "Amalkan dua ke tiga minggu secara konsisten."
  {
    startMs: 33850,
    endMs: 36100,
    theme: 'mint', lab: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'calendar', x: 540, y: 560, size: 230, atMs: 33930},
      {type: 'pill', text: '2–3 minggu', x: 540, y: 850, atMs: 34400, color: GOLD, size: 50},
      {type: 'bar', label: 'KONSISTEN', x: 540, y: 1000, width: 760, from: 0.05, to: 1, color: GREEN, atMs: 35570, durMs: 500},
    ],
  },
  // 11. "Tak payah buang deodoran. Velto bantu dari dalam, deodoran jaga dari luar."
  {
    startMs: 36100,
    endMs: 40250,
    theme: 'velto',
    video: 'none',
    items: [
      {type: 'pill', text: 'Tak payah buang deodoran', x: 540, y: 380, atMs: 36200, size: 38},
      {type: 'icon', name: 'capsule', x: 330, y: 650, size: 220, atMs: 37570, label: 'Dalam', color: GREEN},
      {type: 'icon', name: 'deodorant', x: 750, y: 650, size: 220, atMs: 38870, label: 'Luar', color: GOLD},
      {type: 'icon', name: 'check', x: 540, y: 1000, size: 140, atMs: 39870, color: GREEN},
    ],
  },
  // 12. CTA: "Nak rasa segar dari ketiak sampai ke mulut, klik beg kuning dekat bawah ni."
  {
    startMs: 40250,
    endMs: 44900,
    theme: 'mint',
    video: 'card',
    card: {x: 760, y: 560, w: 400, h: 600},
    src: PRODUCT_CLIP,
    srcStartMs: 2000,
    items: [
      {type: 'pill', text: 'Segar ketiak → mulut', x: 540, y: 1000, atMs: 41130, size: 36},
      {type: 'icon', name: 'bag', x: 290, y: 470, size: 210, atMs: 42500, color: YELLOW},
      {type: 'pill', text: 'Klik beg kuning', x: 290, y: 740, atMs: 42730, color: YELLOW, size: 38},
      {type: 'icon', name: 'arrowDown', x: 290, y: 870, size: 100, atMs: 43000, color: YELLOW},
    ],
  },
];

// SFX: whoosh on every scene change, pop on labels, whoosh on pictures, sparkle on icons, ding on the CTA.
const sfx: SfxCue[] = [{sfx: 'riser', atMs: 0, volume: 0.22}];
scenes.forEach((s, i) => {
  if (i > 0) sfx.push({sfx: 'whoosh', atMs: Math.max(0, s.startMs - 120), volume: 0.35});
  (s.items ?? []).forEach((it) => {
    if (it.type === 'pill') sfx.push({sfx: 'pop', atMs: it.atMs, volume: 0.4});
    if (it.type === 'image' && it.atMs > 0) sfx.push({sfx: 'whoosh', atMs: it.atMs, volume: 0.3});
    if (it.type === 'icon') sfx.push({sfx: 'sparkle', atMs: it.atMs, volume: 0.18});
    if (it.type === 'counter' || it.type === 'bar') sfx.push({sfx: 'riser', atMs: it.atMs, volume: 0.25});
    if (it.type === 'icon' && it.name === 'bag') sfx.push({sfx: 'ding', atMs: it.atMs + 200, volume: 0.45});
  });
});

export const VELTO2_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 3,
  handle: '@sifu_pat4',
  keywords: [
    'deodoran', 'deodoran,', 'deodoran.', 'satu', 'tiga', 'tempat', 'tempat.', 'bau', 'ketiak', 'ketiak.', 'mulut', 'mulut.', 'mulut,',
    'sulit.', 'panas.', 'luar', 'velto', 'dalam', 'dalam.', 'dalam,', 'parsley,', 'peppermint', 'klorofilin.',
    'halal', 'lab', 'test.', 'sehari', '30', 'sebulan.', 'konsisten.', 'segar', 'beg', 'kuning',
  ],
  disclaimer:
    'Visual hanya ilustrasi. Produk ini makanan tambahan, bukan ubat. Keputusan setiap individu berbeza.',
};
