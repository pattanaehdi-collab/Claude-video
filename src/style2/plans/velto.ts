import type {SfxCue} from '../../types';
import type {S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: Velto Nutrition Body Deodorizing Supplement (script in skrip/velto-style2.md).
 *
 * Underarm-only version. Timings are ESTIMATES for a ~49s voice-over at a natural pace. After you record and
 * run `npm run transcribe`, move each scene's startMs/endMs to the first word of its
 * line in public/captions.json (items keep their positions; shift their atMs too).
 *
 * To use: in src/style2/plan2.ts set `export const STYLE2_MANUAL = VELTO_PLAN;`
 */
const scenes: S2Scene[] = [
  // 1. HOOK: "Kenapa ketiak masih bau, walaupun pagi tadi dah pakai deodoran?"
  {
    startMs: 0,
    endMs: 3800,
    theme: 'blue',
    video: 'card',
    card: {y: 820, w: 760, h: 640},
    items: [
      {type: 'pill', text: 'Dah pakai deodoran', x: 330, y: 1250, atMs: 1200},
      {type: 'pill', text: 'Masih bau?!', x: 760, y: 1250, atMs: 2600, color: '#FF5C7A'},
    ],
  },
  // 2. "Padahal, peluh sebenarnya tak berbau."
  {
    startMs: 3800,
    endMs: 6600,
    theme: 'red',
    video: 'none',
    items: [
      {type: 'icon', name: 'drop', x: 540, y: 800, size: 300, atMs: 3900},
      {type: 'icon', name: 'check', x: 790, y: 640, size: 120, atMs: 5600, color: '#52FFAA'},
      {type: 'pill', text: 'Peluh = tak berbau', x: 540, y: 1100, atMs: 5200},
    ],
  },
  // 3. "Yang bau tu sebenarnya bakteria kat ketiak,"
  {
    startMs: 6600,
    endMs: 9400,
    theme: 'teal',
    video: 'none',
    items: [
      {type: 'icon', name: 'bacteria', x: 380, y: 760, size: 200, atMs: 6700},
      {type: 'icon', name: 'bacteria', x: 690, y: 690, size: 160, atMs: 7300},
      {type: 'icon', name: 'bacteria', x: 600, y: 1000, size: 180, atMs: 7800},
      {type: 'pill', text: 'Bakteria ketiak', x: 540, y: 1250, atMs: 7000},
    ],
  },
  // 4. "yang pecahkan peluh, jadi bau busuk."
  {
    startMs: 9400,
    endMs: 12400,
    theme: 'amber',
    video: 'none',
    items: [
      {type: 'icon', name: 'drop', x: 280, y: 800, size: 190, atMs: 9500},
      {type: 'icon', name: 'bacteria', x: 540, y: 800, size: 160, atMs: 10000},
      {type: 'icon', name: 'smell', x: 800, y: 780, size: 210, atMs: 10800, color: '#FF8A5C'},
      {type: 'pill', text: 'Peluh + bakteria = bau', x: 540, y: 1100, atMs: 11200},
    ],
  },
  // 5. "Ketiak pula panas dan lembap, tempat bakteria paling suka membiak."
  {
    startMs: 12400,
    endMs: 16400,
    theme: 'red',
    video: 'none',
    items: [
      {type: 'icon', name: 'warning', x: 540, y: 700, size: 180, atMs: 12600, color: '#FFD26A'},
      {type: 'bar', label: 'PANAS & LEMBAP', x: 540, y: 960, width: 560, from: 0.2, to: 0.95, atMs: 13200, durMs: 1200},
      {type: 'icon', name: 'bacteria', x: 250, y: 1200, size: 120, atMs: 14600},
      {type: 'icon', name: 'bacteria', x: 420, y: 1230, size: 100, atMs: 14900},
      {type: 'icon', name: 'bacteria', x: 660, y: 1230, size: 110, atMs: 15200},
      {type: 'icon', name: 'bacteria', x: 830, y: 1200, size: 120, atMs: 15500},
    ],
  },
  // 6. "Deodoran cuma tutup bau dekat permukaan, sebab tu petang dah bau balik."
  {
    startMs: 16400,
    endMs: 20600,
    theme: 'purple',
    video: 'none',
    items: [
      {type: 'icon', name: 'shield', x: 540, y: 760, size: 270, atMs: 16500},
      {type: 'bar', label: 'PERMUKAAN JE', x: 540, y: 1080, width: 560, to: 0.35, atMs: 17400},
      {type: 'pill', text: 'Petang bau balik', x: 540, y: 1290, atMs: 19000, color: '#FF5C7A'},
    ],
  },
  // 7. "Sebab tu sekarang ada supplement yang bantu jaga bau ketiak dari dalam."
  {
    startMs: 20600,
    endMs: 24000,
    theme: 'green',
    video: 'none',
    items: [
      {type: 'icon', name: 'bulb', x: 540, y: 720, size: 210, atMs: 20700, color: '#FFD26A'},
      {type: 'icon', name: 'capsule', x: 540, y: 1030, size: 190, atMs: 21900},
      {type: 'pill', text: 'Jaga dari dalam', x: 540, y: 1260, atMs: 22600},
    ],
  },
  // 8. PRODUCT HERO (footage full screen): "Ni Velto, Body Deodorizing Supplement."
  {
    startMs: 24000,
    endMs: 27600,
    theme: 'green',
    video: 'full',
    items: [
      {type: 'pill', text: 'Velto Nutrition', x: 540, y: 560, atMs: 24400, color: '#52FFAA'},
      {type: 'pill', text: 'Body Deodorizing Supplement', x: 540, y: 650, atMs: 25200, size: 28, color: '#52FFAA'},
    ],
  },
  // 9. "Label dia sendiri tulis, Fresh Underarms. Ketiak lebih segar."
  {
    startMs: 27600,
    endMs: 32000,
    theme: 'teal',
    video: 'card',
    card: {y: 780, w: 640, h: 560},
    items: [
      {type: 'pill', text: 'Fresh Underarms', x: 540, y: 1150, atMs: 28800, size: 40},
      {type: 'icon', name: 'check', x: 540, y: 1290, size: 100, atMs: 30400, color: '#52FFAA'},
    ],
  },
  // 10. "Bukan ganti deodoran, tapi pelengkap dari dalam."
  {
    startMs: 32000,
    endMs: 35600,
    theme: 'blue',
    video: 'none',
    items: [
      {type: 'icon', name: 'shield', x: 320, y: 800, size: 210, atMs: 32100, label: 'Deodoran'},
      {type: 'icon', name: 'capsule', x: 760, y: 800, size: 200, atMs: 33000, label: 'Dari dalam'},
      {type: 'pill', text: 'Pelengkap, bukan pengganti', x: 540, y: 1230, atMs: 34000},
    ],
  },
  // 11. "Satu botol 30 biji. Kuncinya, ambil konsisten setiap hari."
  {
    startMs: 35600,
    endMs: 40000,
    theme: 'red',
    video: 'none',
    items: [
      {type: 'counter', x: 320, y: 790, from: 1, to: 30, atMs: 35800, durMs: 2800, caption: 'HARI'},
      {type: 'icon', name: 'leaf', x: 770, y: 790, size: 210, atMs: 36200, color: '#52FFAA'},
      {type: 'bar', label: 'KONSISTEN', x: 540, y: 1130, width: 600, from: 0.08, to: 1, atMs: 36000, durMs: 2800},
    ],
  },
  // 12. "Kau pula, ketiak kau mula bau pukul berapa? Pagi, tengah hari, atau petang? Komen."
  {
    startMs: 40000,
    endMs: 45000,
    theme: 'amber',
    video: 'none',
    items: [
      {type: 'icon', name: 'question', x: 540, y: 700, size: 170, atMs: 40300},
      {type: 'pill', text: 'Pagi', x: 310, y: 960, atMs: 41800},
      {type: 'pill', text: 'Tengah hari', x: 540, y: 960, atMs: 42400},
      {type: 'pill', text: 'Petang', x: 800, y: 960, atMs: 43000},
      {type: 'icon', name: 'chat', x: 540, y: 1220, size: 170, atMs: 43800},
    ],
  },
  // 13. CTA: "Link di bawah. Follow untuk lagi rahsia pelik badan manusia."
  {startMs: 45000, endMs: 49500, theme: 'purple', video: 'none', items: [{type: 'follow', atMs: 45100}]},
];

// SFX: whoosh on every scene change, pop on every label, sparkle on icons, ding on the CTA.
const sfx: SfxCue[] = [{sfx: 'riser', atMs: 0, volume: 0.22}];
scenes.forEach((s, i) => {
  if (i > 0) sfx.push({sfx: 'whoosh', atMs: Math.max(0, s.startMs - 120), volume: 0.35});
  (s.items ?? []).forEach((it) => {
    if (it.type === 'pill') sfx.push({sfx: 'pop', atMs: it.atMs, volume: 0.4});
    if (it.type === 'icon') sfx.push({sfx: 'sparkle', atMs: it.atMs, volume: 0.18});
    if (it.type === 'counter') sfx.push({sfx: 'riser', atMs: it.atMs, volume: 0.25});
    if (it.type === 'follow') sfx.push({sfx: 'ding', atMs: it.atMs + 300, volume: 0.45});
  });
});

export const VELTO_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 7,
  keywords: [
    'ketiak', 'bau', 'deodoran', 'peluh', 'bakteria', 'busuk', 'panas', 'lembap', 'membiak', 'permukaan',
    'petang', 'dalam', 'velto', 'underarms', 'segar', 'pelengkap', 'konsisten', '30', 'komen', 'follow', 'rahsia',
  ],
  wordFixes: {deodorant: 'deodoran', velto: 'Velto', veltu: 'Velto', supplemen: 'supplement'},
  disclaimer:
    'Visual hanya ilustrasi. Produk ini makanan tambahan, bukan ubat. Keputusan setiap individu berbeza.',
};
