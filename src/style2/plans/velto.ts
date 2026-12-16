import type {SfxCue} from '../../types';
import type {S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: Velto Nutrition Body Deodorizing Supplement (script in skrip/velto-style2.md).
 *
 * Underarm-only version. Timings are ESTIMATES for a ~47.5s voice-over at a natural pace. After you record and
 * run `npm run transcribe`, move each scene's startMs/endMs to the first word of its
 * line in public/captions.json (items keep their positions; shift their atMs too).
 *
 * To use: in src/style2/plan2.ts set `export const STYLE2_MANUAL = VELTO_PLAN;`
 */
/** 8s B-roll: Velto bottle held in hand in a car (public/broll/velto-product.mp4). */
const PRODUCT_CLIP = 'broll/velto-product.mp4';

const scenes: S2Scene[] = [
  // 1. HOOK: "Kenapa ketiak masih bau, walaupun pagi tadi dah pakai deodoran?"
  {
    startMs: 0,
    endMs: 3800,
    theme: 'rust',
    video: 'card',
    card: {y: 670, w: 760, h: 640},
    items: [
      {type: 'pill', text: 'Dah pakai deodoran', x: 330, y: 1100, atMs: 1200},
      {type: 'pill', text: 'Masih bau?!', x: 760, y: 1100, atMs: 2600, color: '#FF5C7A'},
    ],
  },
  // 2. "Padahal, peluh sebenarnya tak berbau."
  {
    startMs: 3800,
    endMs: 6600,
    theme: 'ember',
    video: 'none',
    items: [
      {type: 'icon', name: 'drop', x: 540, y: 650, size: 300, atMs: 3900},
      {type: 'icon', name: 'check', x: 790, y: 490, size: 120, atMs: 5600, color: '#52FFAA'},
      {type: 'pill', text: 'Peluh = tak berbau', x: 540, y: 950, atMs: 5200},
    ],
  },
  // 3. "Yang bau tu sebenarnya bakteria kat ketiak,"
  {
    startMs: 6600,
    endMs: 9400,
    theme: 'rust', microscope: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'bacteria', x: 380, y: 610, size: 200, atMs: 6700},
      {type: 'icon', name: 'bacteria', x: 690, y: 540, size: 160, atMs: 7300},
      {type: 'icon', name: 'bacteria', x: 600, y: 850, size: 180, atMs: 7800},
      {type: 'pill', text: 'Bakteria ketiak', x: 540, y: 1030, atMs: 7000},
    ],
  },
  // 4. "yang pecahkan peluh, jadi bau busuk."
  {
    startMs: 9400,
    endMs: 12400,
    theme: 'ember', lab: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'drop', x: 280, y: 650, size: 190, atMs: 9500},
      {type: 'icon', name: 'bacteria', x: 540, y: 650, size: 160, atMs: 10000},
      {type: 'icon', name: 'smell', x: 800, y: 630, size: 210, atMs: 10800, color: '#FF8A5C'},
      {type: 'pill', text: 'Peluh + bakteria = bau', x: 540, y: 950, atMs: 11200},
    ],
  },
  // 5. "Ketiak pula panas dan lembap, tempat bakteria paling suka membiak."
  {
    startMs: 12400,
    endMs: 16400,
    theme: 'rust', microscope: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'warning', x: 540, y: 550, size: 180, atMs: 12600, color: '#FFD26A'},
      {type: 'bar', label: 'PANAS & LEMBAP', x: 540, y: 810, width: 560, from: 0.2, to: 0.95, atMs: 13200, durMs: 1200},
      {type: 'icon', name: 'bacteria', x: 290, y: 1000, size: 110, atMs: 14600},
      {type: 'icon', name: 'bacteria', x: 440, y: 1020, size: 90, atMs: 14900},
      {type: 'icon', name: 'bacteria', x: 640, y: 1020, size: 100, atMs: 15200},
      {type: 'icon', name: 'bacteria', x: 790, y: 1000, size: 110, atMs: 15500},
    ],
  },
  // 6. "Deodoran cuma tutup bau dekat permukaan, sebab tu petang dah bau balik."
  {
    startMs: 16400,
    endMs: 20600,
    theme: 'ember', lab: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'shield', x: 540, y: 610, size: 270, atMs: 16500},
      {type: 'bar', label: 'PERMUKAAN JE', x: 540, y: 930, width: 560, to: 0.35, atMs: 17400},
      {type: 'pill', text: 'Petang bau balik', x: 540, y: 1140, atMs: 19000, color: '#FF5C7A'},
    ],
  },
  // 7. PRODUCT HERO (B-roll full screen, close-up of the bottle): "Nah, kena guna Velto ni."
  {
    startMs: 20600,
    endMs: 23200,
    theme: 'velto',
    video: 'full',
    src: PRODUCT_CLIP,
    srcStartMs: 3500,
    items: [
      {type: 'pill', text: 'Velto Nutrition', x: 540, y: 410, atMs: 21200, color: '#52FFAA'},
      {type: 'pill', text: 'Body Deodorizing Supplement', x: 540, y: 500, atMs: 21800, size: 28, color: '#52FFAA'},
    ],
  },
  // 8. "Sebab dalam ni ada parsley, peppermint dan klorofilin."
  {
    startMs: 23200,
    endMs: 27600,
    theme: 'velto',
    video: 'none',
    items: [
      {type: 'icon', name: 'leaf', x: 250, y: 670, size: 170, atMs: 24600, label: 'Parsley', color: '#52FFAA'},
      {type: 'icon', name: 'leaf', x: 540, y: 670, size: 170, atMs: 25500, label: 'Peppermint', color: '#86DDFF'},
      {type: 'icon', name: 'drop', x: 820, y: 670, size: 170, atMs: 26500, label: 'Klorofilin', color: '#7CFF6B'},
    ],
  },
  // 9. "Yang paling penting, halal dan ada lab test."
  {
    startMs: 27600,
    endMs: 31000,
    theme: 'mint', lab: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'shield', x: 320, y: 670, size: 220, atMs: 28700, label: 'Halal', color: '#52FFAA'},
      {type: 'icon', name: 'flask', x: 760, y: 670, size: 210, atMs: 29700, label: 'Lab test'},
    ],
  },
  // 10. "Sehari kau ambil satu biji je,"
  {
    startMs: 31000,
    endMs: 33600,
    theme: 'velto',
    video: 'none',
    items: [
      {type: 'icon', name: 'capsule', x: 540, y: 640, size: 280, atMs: 31100},
      {type: 'pill', text: '1 biji sehari', x: 540, y: 970, atMs: 32200, size: 42},
    ],
  },
  // 11. "satu botol ni cukup untuk tiga puluh hari."
  {
    startMs: 33600,
    endMs: 36800,
    theme: 'mint',
    video: 'card',
    card: {x: 330, y: 670, w: 400, h: 560},
    src: PRODUCT_CLIP,
    srcStartMs: 4600,
    items: [
      {type: 'counter', x: 770, y: 670, from: 1, to: 30, atMs: 34400, durMs: 2000, caption: 'HARI'},
      {type: 'pill', text: '1 botol = 30 hari', x: 540, y: 1080, atMs: 35600},
    ],
  },
  // 12. "Amalkan secara konsisten sekurang-kurangnya dua ke tiga minggu untuk korang nampak hasil."
  {
    startMs: 36800,
    endMs: 42000,
    theme: 'velto', lab: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'calendar', x: 540, y: 550, size: 200, atMs: 36900},
      {type: 'bar', label: 'KONSISTEN', x: 540, y: 830, width: 600, from: 0.05, to: 1, atMs: 37400, durMs: 3000},
      {type: 'pill', text: 'Sekurang-kurangnya 2–3 minggu', x: 540, y: 1050, atMs: 38800, size: 32},
    ],
  },
  // 13. CTA: "Kalau tak nak orang tegur bau busuk, klik beg kuning dekat bawah ni."
  //     Product B-roll in a card on the right (from the start: hand turns + points at the bottle)
  {
    startMs: 42000,
    endMs: 47500,
    theme: 'mint',
    video: 'card',
    card: {x: 720, y: 580, w: 420, h: 620},
    src: PRODUCT_CLIP,
    srcStartMs: 0,
    items: [
      {type: 'icon', name: 'smell', x: 270, y: 420, size: 150, atMs: 42100, color: '#FF8A5C'},
      {type: 'icon', name: 'cross', x: 270, y: 420, size: 190, atMs: 43000, color: '#FF4D6D'},
      {type: 'icon', name: 'bag', x: 270, y: 720, size: 200, atMs: 44200, color: '#FFD21E'},
      {type: 'pill', text: 'Klik beg kuning', x: 330, y: 1000, atMs: 44700, color: '#FFD21E', size: 40},
      {type: 'icon', name: 'arrowDown', x: 330, y: 1150, size: 110, atMs: 45100, color: '#FFD21E'},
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
    if (it.type === 'counter') sfx.push({sfx: 'riser', atMs: it.atMs, volume: 0.25});
    if (it.type === 'follow') sfx.push({sfx: 'ding', atMs: it.atMs + 300, volume: 0.45});
    if (it.type === 'icon' && it.name === 'bag') sfx.push({sfx: 'ding', atMs: it.atMs + 200, volume: 0.45});
  });
});

export const VELTO_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 3,
  keywords: [
    'ketiak', 'bau', 'deodoran', 'peluh', 'bakteria', 'busuk', 'panas', 'lembap', 'membiak', 'permukaan',
    'petang', 'velto', 'parsley', 'peppermint', 'klorofilin', 'halal', 'lab', 'test', 'satu', 'biji',
    'tiga', 'puluh', 'hari', 'konsisten', 'minggu', 'hasil', 'beg', 'kuning',
  ],
  wordFixes: {
    deodorant: 'deodoran', velto: 'Velto', veltu: 'Velto', nih: 'ni', bek: 'beg', bag: 'beg',
    parsli: 'parsley', pepermin: 'peppermint', klorofilin: 'klorofilin', chlorophyllin: 'klorofilin', klorofil: 'klorofilin',
  },
  disclaimer:
    'Visual hanya ilustrasi. Produk ini makanan tambahan, bukan ubat. Keputusan setiap individu berbeza.',
};
