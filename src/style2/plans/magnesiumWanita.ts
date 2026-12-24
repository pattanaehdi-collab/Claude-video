import type {SfxCue} from '../../types';
import type {S2Item, S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: VTEAY Magnesium, women's version (skrip/magnesium-vteay-wanita.md).
 *
 * Timings match the Aisyah voice-over take 1 at 1.2x
 * (public/vo/mgw-aisyah-take1-1.2x.mp3, captions in public/vo/mgw-aisyah-take1-1.2x.json).
 * Render with: npm run render:magnesium-wanita  (composition "MagnesiumWanitaStyle2").
 * Visuals fill the middle of the screen; the only words on screen are the subtitles.
 */
/** 8s B-roll: bottle opened (0–3s), softgels poured (4s), softgels in the palm (5–8s). */
const PRODUCT_CLIP = 'broll/magnesium-product.mp4';
const CX = 540;
const CY = 740;
const ICON = 620;
const PINK = '#FF9BE8';
const RED = '#FF4D6D';
const GOLD = '#FFD26A';
const AQUA = '#86DDFF';
const PURPLE = '#D58CFF';
const ORANGE = '#FFA94D';
const SILVER = '#E6EEF5';
const GREEN = '#7CFF6B';
const YELLOW = '#FFD21E';

/** one symptom hook: the symptom picture, then labelled supplement bottle(s) on "korang perlukan ..." */
const IMG_W = 980;
const IMG_H = 653;
const hook = (img: string, startMs: number, botAtMs: number, bottles: {text: string; color: string}[]): S2Item[] => [
  {type: 'image', src: `hook/${img}.png`, x: CX, y: CY, w: IMG_W, h: IMG_H, atMs: startMs, endMs: botAtMs, tilt: -2},
  ...bottles.map(
    (b, i): S2Item => ({
      type: 'icon', name: 'bottle', text: b.text, color: b.color, atMs: botAtMs + i * 150,
      x: bottles.length === 1 ? CX : i === 0 ? 290 : 790, y: CY, size: bottles.length === 1 ? ICON : 440,
    }),
  ),
];

const scenes: S2Scene[] = [
  // 1. "Kalau lepas buka bra, buah dada korang kendur sampai nak jatuh, korang perlukan kolagen."
  {
    startMs: 0, endMs: 5600, theme: 'purple', video: 'none',
    items: [
      // bra picture on "lepas buka bra", then the sagging-chest picture on "buah dada ... jatuh"
      {type: 'image', src: 'hook/mgw-bra.png', x: CX, y: CY, w: IMG_W, h: IMG_H, atMs: 0, endMs: 1333, tilt: -2},
      ...hook('mgw-sag', 1333, 3733, [{text: 'KOLAGEN', color: PINK}]),
    ],
  },
  // 2. "Kalau kawasan intim berbau, korang perlukan zinc."
  {startMs: 5600, endMs: 8533, theme: 'red', video: 'none', items: hook('mgw-intim', 5650, 7133, [{text: 'ZINC', color: SILVER}])},
  // 3. "Kalau perut buncit macam mengandung, korang perlukan vitamin D3."
  {startMs: 8533, endMs: 12533, theme: 'purple', video: 'none', items: hook('mgw-perut', 8550, 10367, [{text: 'VITAMIN D3', color: GOLD}])},
  // 4. "Kalau susah nak tidur, korang perlukan magnesium glisinat dan vitamin B6."
  {
    startMs: 12533, endMs: 17133, theme: 'blue', video: 'none',
    items: hook('mgw-tidur', 12550, 13867, [{text: 'MAGNESIUM GLISINAT', color: AQUA}, {text: 'VITAMIN B6', color: PURPLE}]),
  },
  // 5. "Kalau pencernaan lambat, perut rasa berat, korang perlukan vitamin D dan vitamin C."
  {
    startMs: 17133, endMs: 22067, theme: 'rust', video: 'none',
    items: hook('mgw-cerna', 17150, 19467, [{text: 'VITAMIN D', color: GOLD}, {text: 'VITAMIN C', color: ORANGE}]),
  },
  // 6. "Kalau selalu kejang otot, korang perlukan magnesium."
  {startMs: 22067, endMs: 25267, theme: 'red', video: 'none', items: hook('mgw-kejang', 22100, 23633, [{text: 'MAGNESIUM', color: AQUA}])},
  // 7. "Tak payah beli semua suplemen ni asing-asing. Dah la mahal, leceh pulak nak makan hari-hari."
  {
    startMs: 25267, endMs: 30933, theme: 'ember', video: 'none',
    items: [
      {type: 'icon', name: 'bottle', text: 'KOLAGEN', x: 300, y: 430, size: 340, atMs: 25700, color: PINK},
      {type: 'icon', name: 'bottle', text: 'ZINC', x: 780, y: 430, size: 340, atMs: 25900, color: SILVER},
      {type: 'icon', name: 'bottle', text: 'D3', x: 540, y: 750, size: 340, atMs: 26100, color: GOLD},
      {type: 'icon', name: 'bottle', text: 'B6', x: 300, y: 1070, size: 340, atMs: 26300, color: PURPLE},
      {type: 'icon', name: 'bottle', text: 'VITAMIN C', x: 780, y: 1070, size: 340, atMs: 26500, color: ORANGE},
    ],
  },
  // 8. "Korang ambil je supplement magnesium daripada VTEAY ni."  (full B-roll)
  {startMs: 30933, endMs: 34333, theme: 'teal', video: 'full', src: PRODUCT_CLIP, srcStartMs: 0},
  // 9. "Dalam ni ada 120 softgels."  (softgels in the palm + counter)
  {
    startMs: 34333, endMs: 36800, theme: 'teal', video: 'card',
    card: {x: 330, y: CY, w: 440, h: 700}, src: PRODUCT_CLIP, srcStartMs: 5000,
    items: [{type: 'counter', x: 800, y: CY, from: 0, to: 120, atMs: 35133, durMs: 700, size: 340, color: GOLD}],
  },
  // 10. "Sehari ambil 2 softgels."
  {
    startMs: 36800, endMs: 38600, theme: 'teal', video: 'none',
    items: [
      {type: 'icon', name: 'capsule', x: 250, y: CY, size: 280, atMs: 36850, color: AQUA},
      {type: 'icon', name: 'capsule', x: 830, y: CY, size: 280, atMs: 36850, color: AQUA},
      {type: 'counter', x: CX, y: CY, from: 0, to: 2, atMs: 37400, durMs: 300, size: 340, color: GOLD},
    ],
  },
  // 11. "Satu botol tahan 2 bulan."
  {
    startMs: 38600, endMs: 40400, theme: 'green', video: 'none',
    items: [
      {type: 'icon', name: 'calendar', x: CX, y: 560, size: 380, atMs: 38650, color: GREEN},
      {type: 'counter', x: CX, y: 1020, from: 0, to: 2, atMs: 39350, durMs: 300, size: 260, color: GOLD},
    ],
  },
  // 12. CTA: "Tapi harga promosi dekat beg kuning ni, saya tak tahu sampai bila tau. So klik sekarang!"
  {
    startMs: 40400, endMs: 46533, theme: 'amber', video: 'card',
    card: {x: CX, y: 640, w: 560, h: 760}, src: PRODUCT_CLIP, srcStartMs: 3000,
    items: [{type: 'icon', name: 'bag', x: CX, y: 1130, size: 210, atMs: 41867, color: YELLOW}],
  },
];

// SFX: whoosh on scene changes, pop on bottles and capsules, whoosh on pictures, click on counters, sparkle on icons, ding on the bag.
const sfx: SfxCue[] = [{sfx: 'riser', atMs: 0, volume: 0.22}];
scenes.forEach((s, i) => {
  if (i > 0) sfx.push({sfx: 'whoosh', atMs: Math.max(0, s.startMs - 120), volume: 0.35});
  (s.items ?? []).forEach((it) => {
    if (it.type === 'icon' && (it.name === 'capsule' || it.name === 'bottle')) sfx.push({sfx: 'pop', atMs: it.atMs, volume: 0.4});
    else if (it.type === 'icon') sfx.push({sfx: 'sparkle', atMs: it.atMs, volume: 0.18});
    if (it.type === 'counter') sfx.push({sfx: 'click', atMs: it.atMs, volume: 0.35});
    if (it.type === 'image') sfx.push({sfx: 'whoosh', atMs: it.atMs, volume: 0.25});
    if (it.type === 'icon' && it.name === 'bag') sfx.push({sfx: 'ding', atMs: it.atMs + 200, volume: 0.45});
  });
});

export const MAGNESIUM_WANITA_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 3,
  handle: '@sifu_pat4',
  keywords: [
    'kolagen.', 'zinc.', 'd3.', 'glisinat', 'b6.', 'd', 'c.', 'magnesium.', 'magnesium', 'mahal,', 'vteay',
    '120', '2', 'bulan.', 'promosi', 'beg', 'kuning', 'sekarang!',
  ],
  disclaimer:
    'Visual hanya ilustrasi. Produk ini makanan tambahan, bukan ubat. Keputusan setiap individu berbeza.',
};
