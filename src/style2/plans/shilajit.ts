import type {SfxCue} from '../../types';
import type {S2Item, S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: Careleaf Shilajit Gummies, "Abang Hisyam" (skrip/careleaf-shilajit-gummies.md).
 *
 * Timings match the Aisyah voice-over take 2 at 1.2x
 * (public/vo/shilajit-aisyah-take2-1.2x.mp3, captions in public/vo/shilajit-aisyah-take2-1.2x.json).
 * Render with: npm run render:shilajit  (composition "ShilajitStyle2").
 * Product moments use the Careleaf B-roll; no words on screen except the subtitles.
 */
const GOLD = '#FFD26A';
const GREEN = '#7CFF6B';
const RED = '#FF4D6D';
const YELLOW = '#FFD21E';
const AQUA = '#86DDFF';

/** 2D ingredient pictures generated for this video (public/hook/). */
const SHILAJIT = 'hook/sj-shilajit.png';
const ASHWA = 'hook/sj-ashwagandha.png';
const HABBA = 'hook/sj-habbatussauda.png';
/** Careleaf B-roll: bottle in hand 0-3.5s, opening 3.5-5s, gummy picked out and held 5-8s. */
const PRODUCT_CLIP = 'broll/shilajit-product.mp4';

/** Visuals fill the middle of the screen; the only words on screen are the subtitles. */
const CX = 540;
const CY = 740;
const BIG_W = 980;
const BIG_H = 653;
const ICON = 640;

const big = (src: string, atMs: number, endMs?: number, tilt = -2): S2Item => ({
  type: 'image', src, x: CX, y: CY, w: BIG_W, h: BIG_H, atMs, endMs, tilt,
});

/** the three ingredients stacked down the middle */
const trio = (atMs: number, step = 0): S2Item[] => [
  {type: 'image', src: SHILAJIT, x: CX, y: 420, w: 480, h: 320, atMs, tilt: -2},
  {type: 'image', src: ASHWA, x: CX, y: 750, w: 480, h: 320, atMs: atMs + step, tilt: 2},
  {type: 'image', src: HABBA, x: CX, y: 1080, w: 480, h: 320, atMs: atMs + step * 2, tilt: -2},
];

const scenes: S2Scene[] = [
  // 1. HOOK 1: "Abang Hisyam, kalau nak air banyak, ambil shilajit."  (shaken soda bottle pops, then shilajit)
  {
    startMs: 0,
    endMs: 3370,
    theme: 'red',
    video: 'none',
    items: [
      {type: 'icon', name: 'soda', x: CX, y: CY, size: ICON, atMs: 0, endMs: 1500, color: AQUA, shake: true},
      {type: 'icon', name: 'sodaOpen', x: CX, y: CY, size: ICON, atMs: 1500, endMs: 2450, color: AQUA, instant: true},
      {type: 'icon', name: 'sodaJet', x: CX, y: CY, size: ICON, atMs: 1500, endMs: 2450, color: AQUA},
      big(SHILAJIT, 2450),
    ],
  },
  // 2. HOOK 2: "Abang Hisyam, kalau tak boleh stop tengok hamster, ambil ashwagandha."
  {
    startMs: 3370,
    endMs: 7170,
    theme: 'rust',
    video: 'none',
    items: [
      {type: 'icon', name: 'man', x: CX, y: CY, size: ICON, atMs: 3400, endMs: 4800, color: GOLD},
      {type: 'image', src: 'hook/mg-hamster.png', x: CX, y: CY, w: 900, h: 750, atMs: 4800, endMs: 6350, tilt: 2},
      big(ASHWA, 6350),
    ],
  },
  // 3. HOOK 3: "Abang Hisyam, kalau selalu demam, ambil Habbatussauda."
  {
    startMs: 7170,
    endMs: 10650,
    theme: 'red',
    video: 'none',
    items: [
      {type: 'icon', name: 'tired', x: CX, y: CY, size: ICON, atMs: 7330, endMs: 9650, color: GOLD},
      big(HABBA, 9650, undefined, 2),
    ],
  },
  // 4. "Tapi masalahnya, nak beli semua ni mahal weh."
  {
    startMs: 10650,
    endMs: 14430,
    theme: 'ember',
    video: 'none',
    items: [
      ...trio(10700, 250),
    ],
  },
  // 5. "Abang ambil shilajit gummies ni je, dah ada semua bahan tadi."  (Careleaf bottle in hand)
  {
    startMs: 14430,
    endMs: 17870,
    theme: 'amber',
    video: 'full',
    src: PRODUCT_CLIP,
    srcStartMs: 0,
  },
  // 6. "Atuk nenek kita dulu ambil shilajit resin, pekat, bau macam kambing. Pahit, tak sedap."
  {
    startMs: 17870,
    endMs: 23650,
    theme: 'rust',
    video: 'none',
    items: [
      big(SHILAJIT, 17930),
      {type: 'icon', name: 'smell', x: CX, y: CY, size: 560, atMs: 21130, endMs: 22200, color: RED},
      {type: 'icon', name: 'cross', x: CX, y: CY, size: 560, atMs: 22200, color: RED},
    ],
  },
  // 7. "Zaman sekarang ada bentuk gummies. Kemam sehari 2 biji."  (opening the bottle, gummy picked out)
  {
    startMs: 23650,
    endMs: 27250,
    theme: 'amber',
    video: 'full',
    src: PRODUCT_CLIP,
    srcStartMs: 4400,
  },
  // 8. "InsyaAllah abang akan rasa lebih sharp, tenaga mencanak, dan badan lebih ringan."
  {
    startMs: 27250,
    endMs: 31650,
    theme: 'green', lab: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'bulb', x: CX, y: CY, size: ICON, atMs: 27400, endMs: 29400, color: GOLD},
      {type: 'icon', name: 'battery', x: CX, y: CY, size: ICON, atMs: 29400, endMs: 30470, color: GREEN},
      {type: 'icon', name: 'man', x: CX, y: CY, size: ICON, atMs: 30470, color: GREEN},
    ],
  },
  // 9. CTA: "Kalau korang nak badan bertenaga, boleh cuba produk ni. Beg kuning ada kat bawah."
  {
    startMs: 31650,
    endMs: 36800,
    theme: 'amber',
    video: 'card',
    card: {x: CX, y: 640, w: 560, h: 760},
    src: PRODUCT_CLIP,
    srcStartMs: 300,
    items: [
      {type: 'icon', name: 'bag', x: CX, y: 1130, size: 210, atMs: 34400, color: YELLOW},
    ],
  },
];

// SFX: whoosh on scene changes, whoosh on pictures, sparkle on icons, impact on the soda pop, ding on the CTA.
const sfx: SfxCue[] = [{sfx: 'riser', atMs: 0, volume: 0.22}];
scenes.forEach((s, i) => {
  if (i > 0) sfx.push({sfx: 'whoosh', atMs: Math.max(0, s.startMs - 120), volume: 0.35});
  (s.items ?? []).forEach((it) => {
    if (it.type === 'pill') sfx.push({sfx: 'pop', atMs: it.atMs, volume: 0.4});
    if (it.type === 'image') sfx.push({sfx: 'whoosh', atMs: it.atMs, volume: 0.25});
    if (it.type === 'icon') sfx.push({sfx: 'sparkle', atMs: it.atMs, volume: 0.18});
    if (it.type === 'icon' && it.name === 'sodaJet') sfx.push({sfx: 'impact', atMs: it.atMs, volume: 0.5});
    if (it.type === 'icon' && it.name === 'bag') sfx.push({sfx: 'ding', atMs: it.atMs + 200, volume: 0.45});
  });
});

export const SHILAJIT_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 3,
  handle: '@sifu_pat4',
  keywords: [
    'hisyam,', 'shilajit.', 'shilajit', 'hamster,', 'ashwagandha.', 'demam,', 'habbatussauda.', 'mahal', 'gummies',
    'gummies.', 'resin,', 'kambing.', 'pahit,', '2', 'sharp,', 'tenaga', 'mencanak,', 'ringan.', 'bertenaga,', 'beg', 'kuning',
  ],
  disclaimer:
    'Visual hanya ilustrasi. Produk ini makanan tambahan, bukan ubat. Keputusan setiap individu berbeza.',
};
