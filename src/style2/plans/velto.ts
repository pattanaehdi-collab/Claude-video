import type {SfxCue} from '../../types';
import type {S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: Velto Nutrition Body Deodorizing Supplement (script in skrip/velto-style2.md).
 *
 * Underarm-only version. Timings match the Rizq Khalid voice-over (ElevenLabs,
 * public/vo/velto-rizq-take1.mp3, captions in public/vo/velto-rizq-take1.captions.json).
 * Render with: npm run render:velto  (composition "VeltoStyle2").
 * If you record a new voice-over, move each scene's startMs/endMs to the first word
 * of its line and shift the items' atMs to the word they illustrate.
 *
 * Also selectable in any Style 2 composition with the prop planId: "velto".
 */
/** 8s B-roll: Velto bottle held in hand in a car (public/broll/velto-product.mp4). */
const PRODUCT_CLIP = 'broll/velto-product.mp4';

const scenes: S2Scene[] = [
  // 1. HOOK: "Kenapa ketiak masih bau, walaupun pagi tadi dah pakai deodoran?"
  {
    startMs: 0,
    endMs: 3900,
    theme: 'rust',
    // Neon hook. If you film the "sniff armpit" shot, switch to video: 'card' with src set to that clip.
    video: 'none',
    items: [
      {type: 'icon', name: 'smell', x: 540, y: 580, size: 260, atMs: 200, color: '#FF8A5C'},
      {type: 'icon', name: 'question', x: 830, y: 400, size: 130, atMs: 900},
      {type: 'pill', text: 'Masih bau?!', x: 540, y: 880, atMs: 1240, color: '#FF5C7A', size: 44},
      {type: 'pill', text: 'Walaupun dah pakai deodoran', x: 540, y: 990, atMs: 2900},
    ],
  },
  // 2. "Padahal, peluh sebenarnya tak berbau."
  {
    startMs: 3900,
    endMs: 6850,
    theme: 'ember',
    video: 'none',
    items: [
      {type: 'icon', name: 'drop', x: 540, y: 650, size: 300, atMs: 4010},
      {type: 'icon', name: 'check', x: 790, y: 490, size: 120, atMs: 5800, color: '#52FFAA'},
      {type: 'pill', text: 'Peluh = tak berbau', x: 540, y: 950, atMs: 5900},
    ],
  },
  // 3. "Yang bau tu sebenarnya bakteria kat ketiak,"
  {
    startMs: 6850,
    endMs: 9600,
    theme: 'rust', microscope: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'bacteria', x: 380, y: 610, size: 200, atMs: 6950},
      {type: 'icon', name: 'bacteria', x: 690, y: 540, size: 160, atMs: 7540},
      {type: 'icon', name: 'bacteria', x: 600, y: 850, size: 180, atMs: 8030},
      {type: 'pill', text: 'Bakteria ketiak', x: 540, y: 1030, atMs: 8370},
    ],
  },
  // 4. "yang pecahkan peluh, jadi bau busuk."
  {
    startMs: 9600,
    endMs: 11950,
    theme: 'ember', lab: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'drop', x: 280, y: 650, size: 190, atMs: 9680},
      {type: 'icon', name: 'bacteria', x: 540, y: 650, size: 160, atMs: 10070},
      {type: 'icon', name: 'smell', x: 800, y: 630, size: 210, atMs: 10700, color: '#FF8A5C'},
      {type: 'pill', text: 'Peluh + bakteria = bau', x: 540, y: 950, atMs: 10900},
    ],
  },
  // 5. "Ketiak pula panas dan lembap, tempat bakteria paling suka membiak."
  {
    startMs: 11950,
    endMs: 16500,
    theme: 'rust', microscope: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'warning', x: 540, y: 550, size: 180, atMs: 12180, color: '#FFD26A'},
      {type: 'bar', label: 'PANAS & LEMBAP', x: 540, y: 810, width: 560, from: 0.2, to: 0.95, atMs: 12860, durMs: 1200},
      {type: 'icon', name: 'bacteria', x: 290, y: 1000, size: 110, atMs: 14450},
      {type: 'icon', name: 'bacteria', x: 440, y: 1020, size: 90, atMs: 14790},
      {type: 'icon', name: 'bacteria', x: 640, y: 1020, size: 100, atMs: 15140},
      {type: 'icon', name: 'bacteria', x: 790, y: 1000, size: 110, atMs: 15480},
    ],
  },
  // 6. "Deodoran cuma tutup bau dekat permukaan, sebab tu petang dah bau balik."
  {
    startMs: 16500,
    endMs: 21100,
    theme: 'ember', lab: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'shield', x: 540, y: 610, size: 270, atMs: 16610},
      {type: 'bar', label: 'PERMUKAAN JE', x: 540, y: 930, width: 560, to: 0.35, atMs: 17600},
      {type: 'pill', text: 'Petang bau balik', x: 540, y: 1140, atMs: 19760, color: '#FF5C7A'},
    ],
  },
  // 7. PRODUCT HERO (B-roll full screen, close-up of the bottle): "Nah, kena guna Velto ni."
  {
    startMs: 21100,
    endMs: 23450,
    theme: 'velto',
    video: 'full',
    src: PRODUCT_CLIP,
    srcStartMs: 3500,
    items: [
      {type: 'pill', text: 'Velto Nutrition', x: 540, y: 410, atMs: 21640, color: '#52FFAA'},
      {type: 'pill', text: 'Body Deodorizing Supplement', x: 540, y: 500, atMs: 22180, size: 28, color: '#52FFAA'},
    ],
  },
  // 8. "Sebab dalam ni ada parsley, peppermint dan klorofilin."
  {
    startMs: 23450,
    endMs: 26980,
    theme: 'velto',
    video: 'none',
    items: [
      {type: 'icon', name: 'leaf', x: 250, y: 670, size: 170, atMs: 24640, label: 'Parsley', color: '#52FFAA'},
      {type: 'icon', name: 'leaf', x: 540, y: 670, size: 170, atMs: 25360, label: 'Peppermint', color: '#86DDFF'},
      {type: 'icon', name: 'drop', x: 820, y: 670, size: 170, atMs: 26200, label: 'Klorofilin', color: '#7CFF6B'},
    ],
  },
  // 9. "Yang paling penting, halal dan ada lab test."
  {
    startMs: 26980,
    endMs: 30230,
    theme: 'mint', lab: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'shield', x: 320, y: 670, size: 220, atMs: 28440, label: 'Halal', color: '#52FFAA'},
      {type: 'icon', name: 'flask', x: 760, y: 670, size: 210, atMs: 29440, label: 'Lab test'},
    ],
  },
  // 10. "Sehari kau ambil satu biji je,"
  {
    startMs: 30230,
    endMs: 32150,
    theme: 'velto',
    video: 'none',
    items: [
      {type: 'icon', name: 'capsule', x: 540, y: 640, size: 280, atMs: 30300},
      {type: 'pill', text: '1 biji sehari', x: 540, y: 970, atMs: 31040, size: 42},
    ],
  },
  // 11. "satu botol ni cukup untuk tiga puluh hari."
  {
    startMs: 32150,
    endMs: 34900,
    theme: 'mint',
    video: 'card',
    card: {x: 330, y: 670, w: 400, h: 560},
    src: PRODUCT_CLIP,
    srcStartMs: 4600,
    items: [
      {type: 'counter', x: 770, y: 670, from: 1, to: 30, atMs: 32840, durMs: 2000, caption: 'HARI'},
      {type: 'pill', text: '1 botol = 30 hari', x: 540, y: 1080, atMs: 33760},
    ],
  },
  // 12. "Amalkan secara konsisten sekurang-kurangnya dua ke tiga minggu untuk korang nampak hasil."
  {
    startMs: 34900,
    endMs: 40050,
    theme: 'velto', lab: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'calendar', x: 540, y: 550, size: 200, atMs: 35000},
      {type: 'bar', label: 'KONSISTEN', x: 540, y: 830, width: 600, from: 0.05, to: 1, atMs: 35490, durMs: 3000},
      {type: 'pill', text: 'Sekurang-kurangnya 2–3 minggu', x: 540, y: 1050, atMs: 37280, size: 32},
    ],
  },
  // 13. CTA: "Kalau tak nak orang tegur bau busuk, klik beg kuning dekat bawah ni."
  //     Product B-roll in a card on the right (from the start: hand turns + points at the bottle)
  {
    startMs: 40050,
    endMs: 44500,
    theme: 'mint',
    video: 'card',
    card: {x: 720, y: 580, w: 420, h: 620},
    src: PRODUCT_CLIP,
    srcStartMs: 0,
    items: [
      {type: 'icon', name: 'smell', x: 270, y: 420, size: 150, atMs: 40130, color: '#FF8A5C'},
      {type: 'icon', name: 'cross', x: 270, y: 420, size: 190, atMs: 40860, color: '#FF4D6D'},
      {type: 'icon', name: 'bag', x: 270, y: 720, size: 200, atMs: 42000, color: '#FFD21E'},
      {type: 'pill', text: 'Klik beg kuning', x: 330, y: 1000, atMs: 42240, color: '#FFD21E', size: 40},
      {type: 'icon', name: 'arrowDown', x: 330, y: 1150, size: 110, atMs: 42560, color: '#FFD21E'},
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
  handle: '@sifu_pat4',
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
