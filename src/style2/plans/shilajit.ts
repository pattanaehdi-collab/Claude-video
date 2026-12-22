import type {SfxCue} from '../../types';
import type {S2Item, S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: Careleaf Shilajit Gummies, "Abang Hisyam" (skrip/careleaf-shilajit-gummies.md).
 *
 * Timings match the Aisyah voice-over take 2 at 1.2x
 * (public/vo/shilajit-aisyah-take2-1.2x.mp3, captions in public/vo/shilajit-aisyah-take2-1.2x.json).
 * Render with: npm run render:shilajit  (composition "ShilajitStyle2").
 * No product B-roll yet: the product moments use a neon gummy icon as a placeholder.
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
const ING_W = 640;
const ING_H = 427;

/** the three ingredients side by side, small */
const trio = (atMs: number, y: number, step = 0): S2Item[] => [
  {type: 'image', src: SHILAJIT, x: 200, y, w: 290, h: 194, atMs, tilt: -2},
  {type: 'image', src: ASHWA, x: 540, y, w: 290, h: 194, atMs: atMs + step, tilt: 1},
  {type: 'image', src: HABBA, x: 880, y, w: 290, h: 194, atMs: atMs + step * 2, tilt: -1},
];

const scenes: S2Scene[] = [
  // 1. HOOK 1: "Abang Hisyam, kalau nak air banyak, ambil shilajit."  (shaken soda bottle pops, then shilajit)
  {
    startMs: 0,
    endMs: 3370,
    theme: 'red',
    video: 'none',
    items: [
      {type: 'pill', text: 'Abang Hisyam!', x: 540, y: 330, atMs: 0, color: RED, size: 52},
      {type: 'icon', name: 'soda', x: 540, y: 680, size: 320, atMs: 300, endMs: 1500, color: AQUA, shake: true},
      {type: 'icon', name: 'sodaOpen', x: 540, y: 680, size: 320, atMs: 1500, endMs: 2450, color: AQUA, instant: true},
      {type: 'icon', name: 'sodaJet', x: 540, y: 680, size: 320, atMs: 1500, endMs: 2450, color: AQUA, instant: false},
      {type: 'image', src: SHILAJIT, x: 540, y: 720, w: ING_W, h: ING_H, atMs: 2450, label: 'Shilajit', tilt: -2},
    ],
  },
  // 2. HOOK 2: "Abang Hisyam, kalau tak boleh stop tengok hamster, ambil ashwagandha."
  {
    startMs: 3370,
    endMs: 7170,
    theme: 'rust',
    video: 'none',
    items: [
      {type: 'pill', text: 'Abang Hisyam!', x: 540, y: 330, atMs: 3400, color: RED, size: 52},
      {type: 'image', src: 'hook/mg-hamster.png', x: 540, y: 720, w: 560, h: 467, atMs: 4800, endMs: 6350, tilt: 2},
      {type: 'image', src: ASHWA, x: 540, y: 720, w: ING_W, h: ING_H, atMs: 6350, label: 'Ashwagandha', tilt: -2},
    ],
  },
  // 3. HOOK 3: "Abang Hisyam, kalau selalu demam, ambil Habbatussauda."
  {
    startMs: 7170,
    endMs: 10650,
    theme: 'red',
    video: 'none',
    items: [
      {type: 'pill', text: 'Abang Hisyam!', x: 540, y: 330, atMs: 7330, color: RED, size: 52},
      {type: 'icon', name: 'tired', x: 540, y: 680, size: 300, atMs: 8800, endMs: 9650, label: 'Selalu demam', color: GOLD},
      {type: 'image', src: HABBA, x: 540, y: 720, w: ING_W, h: ING_H, atMs: 9650, label: 'Habbatussauda', tilt: 2},
    ],
  },
  // 4. "Tapi masalahnya, nak beli semua ni mahal weh."
  {
    startMs: 10650,
    endMs: 14430,
    theme: 'ember',
    video: 'none',
    items: [
      ...trio(11630, 620, 180),
      {type: 'pill', text: 'Beli semua?', x: 540, y: 380, atMs: 12800, color: GOLD},
      {type: 'pill', text: 'Mahal weh!', x: 540, y: 960, atMs: 13500, color: RED, size: 52},
    ],
  },
  // 5. "Abang ambil shilajit gummies ni je, dah ada semua bahan tadi."  (product placeholder: neon gummy)
  {
    startMs: 14430,
    endMs: 17870,
    theme: 'amber',
    video: 'none',
    items: [
      {type: 'icon', name: 'gummy', x: 540, y: 520, size: 270, atMs: 15000, label: 'Shilajit Gummies', color: GOLD},
      ...trio(16930, 950),
      {type: 'pill', text: 'Semua dalam 1', x: 540, y: 1150, atMs: 17100, color: GREEN, size: 40},
    ],
  },
  // 6. "Atuk nenek kita dulu ambil shilajit resin, pekat, bau macam kambing. Pahit, tak sedap."
  {
    startMs: 17870,
    endMs: 23650,
    theme: 'rust', lab: true,
    video: 'none',
    items: [
      {type: 'pill', text: 'Zaman atuk nenek', x: 540, y: 330, atMs: 17930, color: GOLD},
      {type: 'image', src: SHILAJIT, x: 540, y: 640, w: 560, h: 373, atMs: 19330, stamp: 'RESIN', label: 'Pekat', tilt: -2},
      {type: 'icon', name: 'smell', x: 830, y: 450, size: 150, atMs: 21130, color: RED},
      {type: 'pill', text: 'Bau kambing', x: 540, y: 960, atMs: 21530, color: RED},
      {type: 'pill', text: 'Pahit, tak sedap', x: 540, y: 1080, atMs: 22200, color: RED},
    ],
  },
  // 7. "Zaman sekarang ada bentuk gummies. Kemam sehari 2 biji."
  {
    startMs: 23650,
    endMs: 27250,
    theme: 'amber',
    video: 'none',
    items: [
      {type: 'pill', text: 'Zaman sekarang', x: 540, y: 330, atMs: 23790, color: GREEN},
      {type: 'icon', name: 'gummy', x: 400, y: 640, size: 240, atMs: 24970, color: GOLD},
      {type: 'icon', name: 'gummy', x: 680, y: 640, size: 240, atMs: 26530, color: '#FF9BE8'},
      {type: 'pill', text: 'Kemam 2 biji sehari', x: 540, y: 990, atMs: 25670, color: GOLD, size: 44},
    ],
  },
  // 8. "InsyaAllah abang akan rasa lebih sharp, tenaga mencanak, dan badan lebih ringan."
  {
    startMs: 27250,
    endMs: 31650,
    theme: 'green', lab: true,
    video: 'none',
    items: [
      {type: 'pill', text: 'InsyaAllah', x: 540, y: 380, atMs: 27330, color: GREEN},
      {type: 'icon', name: 'bulb', x: 240, y: 640, size: 190, atMs: 28600, label: 'Lebih sharp', color: GOLD},
      {type: 'icon', name: 'battery', x: 540, y: 640, size: 190, atMs: 29400, label: 'Tenaga', color: GREEN},
      {type: 'icon', name: 'man', x: 840, y: 640, size: 190, atMs: 30470, label: 'Badan ringan'},
    ],
  },
  // 9. CTA: "Kalau korang nak badan bertenaga, boleh cuba produk ni. Beg kuning ada kat bawah."
  {
    startMs: 31650,
    endMs: 36800,
    theme: 'amber',
    video: 'none',
    items: [
      {type: 'pill', text: 'Badan bertenaga', x: 540, y: 330, atMs: 32570, color: GREEN, size: 46},
      {type: 'icon', name: 'gummy', x: 330, y: 650, size: 230, atMs: 33470, label: 'Cuba produk ni', color: GOLD},
      {type: 'icon', name: 'bag', x: 760, y: 620, size: 230, atMs: 34400, color: YELLOW},
      {type: 'pill', text: 'Beg kuning', x: 760, y: 870, atMs: 34530, color: YELLOW, size: 40},
      {type: 'icon', name: 'arrowDown', x: 760, y: 1000, size: 110, atMs: 34800, color: YELLOW},
    ],
  },
];

// SFX: whoosh on scene changes, pop on labels, whoosh on pictures, sparkle on icons, impact on the soda pop, ding on the CTA.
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
