import type {SfxCue} from '../../types';
import type {S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: Velto Nutrition Body Deodorizing Supplement (script in skrip/velto-style2.md).
 *
 * Timings are ESTIMATES for a ~49s voice-over at a natural pace. After you record and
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
  // 3. "Yang bau tu sebenarnya bakteria kat kulit,"
  {
    startMs: 6600,
    endMs: 9400,
    theme: 'teal',
    video: 'none',
    items: [
      {type: 'icon', name: 'bacteria', x: 380, y: 760, size: 200, atMs: 6700},
      {type: 'icon', name: 'bacteria', x: 690, y: 690, size: 160, atMs: 7300},
      {type: 'icon', name: 'bacteria', x: 600, y: 1000, size: 180, atMs: 7800},
      {type: 'icon', name: 'bacteria', x: 300, y: 1040, size: 130, atMs: 8300},
      {type: 'pill', text: 'Bakteria', x: 540, y: 1250, atMs: 7000},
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
  // 5. "Deodoran cuma tutup bau dekat permukaan je."
  {
    startMs: 12400,
    endMs: 15400,
    theme: 'purple',
    video: 'none',
    items: [
      {type: 'icon', name: 'shield', x: 540, y: 790, size: 290, atMs: 12500},
      {type: 'bar', label: 'PERMUKAAN JE', x: 540, y: 1130, width: 560, to: 0.35, atMs: 13500},
    ],
  },
  // 6. "Tapi bau badan bukan dari ketiak je. Nafas dan kawasan sulit pun sama."
  {
    startMs: 15400,
    endMs: 20000,
    theme: 'red',
    video: 'none',
    items: [
      {type: 'icon', name: 'smell', x: 540, y: 740, size: 230, atMs: 15500},
      {type: 'pill', text: 'Ketiak', x: 260, y: 1010, atMs: 16600},
      {type: 'pill', text: 'Nafas', x: 540, y: 1100, atMs: 17600},
      {type: 'pill', text: 'Kawasan sulit', x: 750, y: 1010, atMs: 18600},
    ],
  },
  // 7. "Sebab tu sekarang ada supplement yang bantu jaga bau badan dari dalam."
  {
    startMs: 20000,
    endMs: 23400,
    theme: 'green',
    video: 'none',
    items: [
      {type: 'icon', name: 'bulb', x: 540, y: 720, size: 210, atMs: 20100, color: '#FFD26A'},
      {type: 'icon', name: 'capsule', x: 540, y: 1030, size: 190, atMs: 21300},
      {type: 'pill', text: 'Jaga dari dalam', x: 540, y: 1260, atMs: 22000},
    ],
  },
  // 8. PRODUCT HERO (footage full screen): "Ni Velto, Body Deodorizing Supplement."
  {
    startMs: 23400,
    endMs: 27000,
    theme: 'green',
    video: 'full',
    items: [
      {type: 'pill', text: 'Velto Nutrition', x: 540, y: 560, atMs: 23800, color: '#52FFAA'},
      {type: 'pill', text: 'Body Deodorizing Supplement', x: 540, y: 650, atMs: 24600, size: 28, color: '#52FFAA'},
    ],
  },
  // 9. "Satu botol, tiga fokus: ketiak, kawasan sulit, dan nafas lebih segar."
  {
    startMs: 27000,
    endMs: 33000,
    theme: 'teal',
    video: 'card',
    card: {y: 760, w: 600, h: 520},
    items: [
      {type: 'pill', text: 'Ketiak lebih segar', x: 540, y: 1110, atMs: 28000},
      {type: 'pill', text: 'Kawasan sulit lebih segar', x: 540, y: 1210, atMs: 29800},
      {type: 'pill', text: 'Nafas lebih segar', x: 540, y: 1310, atMs: 31600},
    ],
  },
  // 10. "Bukan ganti deodoran, tapi pelengkap dari dalam."
  {
    startMs: 33000,
    endMs: 36600,
    theme: 'blue',
    video: 'none',
    items: [
      {type: 'icon', name: 'shield', x: 320, y: 800, size: 210, atMs: 33100, label: 'Deodoran'},
      {type: 'icon', name: 'capsule', x: 760, y: 800, size: 200, atMs: 34000, label: 'Dari dalam'},
      {type: 'pill', text: 'Pelengkap, bukan pengganti', x: 540, y: 1230, atMs: 35000},
    ],
  },
  // 11. "Satu botol 30 biji. Kuncinya, ambil konsisten setiap hari."
  {
    startMs: 36600,
    endMs: 41000,
    theme: 'red',
    video: 'none',
    items: [
      {type: 'counter', x: 320, y: 790, from: 1, to: 30, atMs: 36800, durMs: 2800, caption: 'HARI'},
      {type: 'icon', name: 'leaf', x: 770, y: 790, size: 210, atMs: 37200, color: '#52FFAA'},
      {type: 'bar', label: 'KONSISTEN', x: 540, y: 1130, width: 600, from: 0.08, to: 1, atMs: 37000, durMs: 2800},
    ],
  },
  // 12. "Kau pula, bau mana yang paling buat kau tak yakin? Cuba komen."
  {
    startMs: 41000,
    endMs: 44600,
    theme: 'amber',
    video: 'none',
    items: [
      {type: 'icon', name: 'question', x: 790, y: 640, size: 130, atMs: 41500},
      {type: 'icon', name: 'chat', x: 540, y: 900, size: 230, atMs: 42600},
      {type: 'pill', text: 'Komen di bawah', x: 540, y: 1180, atMs: 43000},
    ],
  },
  // 13. CTA: "Link di bawah. Follow untuk lagi rahsia pelik badan manusia."
  {startMs: 44600, endMs: 49500, theme: 'purple', video: 'none', items: [{type: 'follow', atMs: 44700}]},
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
    'ketiak', 'bau', 'deodoran', 'peluh', 'bakteria', 'busuk', 'permukaan', 'nafas', 'sulit',
    'dalam', 'velto', 'segar', 'pelengkap', 'konsisten', '30', 'komen', 'follow', 'rahsia',
  ],
  wordFixes: {deodorant: 'deodoran', velto: 'Velto', veltu: 'Velto', supplemen: 'supplement'},
  disclaimer:
    'Visual hanya ilustrasi. Produk ini makanan tambahan, bukan ubat. Keputusan setiap individu berbeza.',
};
