import type {SfxCue} from '../../types';
import type {S2Item, S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: VTEAY Magnesium, symptom version (skrip/magnesium-vteay-simptom.md).
 *
 * Timings match the Aisyah voice-over take 2 at 1.2x
 * (public/vo/mgs-aisyah-take2-1.2x.mp3, captions in public/vo/mgs-aisyah-take2-1.2x.json).
 * Render with: npm run render:magnesium-simptom  (composition "MagnesiumSimptomStyle2").
 * Every visual is our own sticker drawing, big in the middle; the only words on screen are the subtitles
 * (the supplement names printed on the bottle labels are part of the drawing).
 */
const PRODUCT_CLIP = 'broll/magnesium-product.mp4';
const CX = 540;
const CY = 740;
const ICON = 620;
const RED = '#FF4D6D';
const GOLD = '#FFD26A';
const AQUA = '#86DDFF';
const GREEN = '#7CFF6B';
const YELLOW = '#FFD21E';
/** label colours for the supplement bottles */
const ZINC = '#B8C4D6';
const D3 = '#FFB627';
const MG = '#B07CFF';
const B6 = '#FF7AA8';

const st = (name: string, atMs: number, extra: Partial<S2Item> = {}): S2Item =>
  ({type: 'icon', sticker: true, name, x: CX, y: CY, size: ICON, atMs, color: AQUA, ...extra}) as S2Item;
const bottle = (text: string, color: string, atMs: number, x = CX, y = CY, size = ICON): S2Item =>
  st('suppBottle', atMs, {text, color, x, y, size});
/** symptom sticker until the supplement is named, then one or two labelled bottles */
const hook = (symptom: string, startMs: number, botAtMs: number, bottles: [string, string][]): S2Item[] => [
  st(symptom, startMs + 30, {endMs: botAtMs}),
  ...(bottles.length === 1
    ? [bottle(bottles[0][0], bottles[0][1], botAtMs)]
    : bottles.map(([t, c], i) => bottle(t, c, botAtMs + i * 300, i === 0 ? 290 : 790, CY, 440))),
];

const scenes: S2Scene[] = [
  // 1. "Kalau selalu terjaga pukul 3 pagi nak ke tandas, korang perlukan zinc."
  {startMs: 0, endMs: 4400, theme: 'deepsea', video: 'none', items: hook('toilet', 0, 3333, [['ZINC', ZINC]])},
  // 2. "Kalau tangan kaki selalu sejuk, korang perlukan vitamin D3."
  {startMs: 4400, endMs: 8333, theme: 'ocean', video: 'none', items: hook('coldHand', 4400, 6667, [['D3', D3]])},
  // 3. "Kalau selalu rasa letih, korang perlukan magnesium glisinat."
  {startMs: 8333, endMs: 12000, theme: 'purple', video: 'none', items: hook('batteryLow', 8333, 10200, [['MAGNESIUM GLISINAT', MG]])},
  // 4. "Kalau bangun pagi sendi kaku, kaki sakit, korang perlukan vitamin D3."
  {startMs: 12000, endMs: 17000, theme: 'rust', video: 'none', items: hook('kneePain', 12000, 15333, [['D3', D3]])},
  // 5. "Kalau peredaran darah kurang baik, korang perlukan magnesium dan vitamin B6."
  {startMs: 17000, endMs: 21400, theme: 'red', video: 'none', items: hook('heartFlow', 17000, 19000, [['MAGNESIUM', MG], ['B6', B6]])},
  // 6. "Tak payah beli semua suplemen ni asing-asing."  (4 bottles, crossed out)
  {
    startMs: 21400, endMs: 23800, theme: 'ember', video: 'none',
    items: [
      bottle('ZINC', ZINC, 21450, 300, 560, 340),
      bottle('D3', D3, 21650, 780, 560, 340),
      bottle('MAGNESIUM', MG, 21850, 300, 960, 340),
      bottle('B6', B6, 22050, 780, 960, 340),
      st('cross', 22867, {size: 520, color: RED}),
    ],
  },
  // 7. "Dah la mahal,"
  {startMs: 23800, endMs: 24800, theme: 'ember', video: 'none', items: [st('money', 23830)]},
  // 8. "leceh pulak nak makan hari-hari."
  {startMs: 24800, endMs: 26533, theme: 'ember', video: 'none', items: [st('calendar', 24830, {shake: true})]},
  // 9. "Korang ambil je supplement magnesium daripada VTEAY ni."  (full B-roll)
  {startMs: 26533, endMs: 30000, theme: 'teal', video: 'full', src: PRODUCT_CLIP, srcStartMs: 0},
  // 10. "Dalam ni ada 120 softgels."
  {
    startMs: 30000, endMs: 32400, theme: 'teal', video: 'card',
    card: {x: 330, y: CY, w: 440, h: 700}, src: PRODUCT_CLIP, srcStartMs: 5000,
    items: [{type: 'counter', x: 800, y: CY, from: 0, to: 120, atMs: 30800, durMs: 700, size: 340, color: GOLD}],
  },
  // 11. "Sehari ambil 2 softgels."
  {
    startMs: 32400, endMs: 34267, theme: 'teal', video: 'none',
    items: [
      st('capsule', 32450, {x: 250, size: 280}),
      st('capsule', 32450, {x: 830, size: 280}),
      {type: 'counter', x: CX, y: CY, from: 0, to: 2, atMs: 33267, durMs: 280, size: 340, color: GOLD},
    ],
  },
  // 12. "Satu botol tahan 2 bulan."
  {
    startMs: 34267, endMs: 36000, theme: 'green', video: 'none',
    items: [
      st('calendar', 34300, {y: 560, size: 380, color: GREEN}),
      {type: 'counter', x: CX, y: 1020, from: 0, to: 2, atMs: 35200, durMs: 280, size: 260, color: GOLD},
    ],
  },
  // 13. CTA: "Tapi harga promosi dekat beg kuning ni ... kalau korang tak klik sekarang, kortisol korang tinggi!"
  {
    startMs: 36000, endMs: 44200, theme: 'amber', video: 'card',
    card: {x: CX, y: 640, w: 560, h: 760}, src: PRODUCT_CLIP, srcStartMs: 3000,
    items: [
      st('bag', 37467, {y: 1130, size: 210, endMs: 41567, color: YELLOW}),
      st('gaugeHigh', 41567, {y: 1130, size: 230, color: RED}),
    ],
  },
];

const sfx: SfxCue[] = [{sfx: 'riser', atMs: 0, volume: 0.22}];
scenes.forEach((s, i) => {
  if (i > 0) sfx.push({sfx: 'whoosh', atMs: Math.max(0, s.startMs - 120), volume: 0.35});
  (s.items ?? []).forEach((it) => {
    if (it.type === 'icon') {
      const loud = it.name === 'gaugeHigh' || it.name === 'cross';
      sfx.push({sfx: loud ? 'pop' : 'sparkle', atMs: it.atMs, volume: loud ? 0.4 : 0.18});
      if (it.name === 'bag') sfx.push({sfx: 'ding', atMs: it.atMs + 200, volume: 0.45});
    }
    if (it.type === 'counter') sfx.push({sfx: 'click', atMs: it.atMs, volume: 0.35});
  });
});

export const MAGNESIUM_SIMPTOM_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 3,
  handle: '@sifu_pat4',
  keywords: [
    'tandas,', 'zinc.', 'sejuk,', 'd3.', 'letih,', 'magnesium', 'glisinat.', 'kaku,', 'sakit,', 'darah', 'b6.',
    'asing-asing.', 'mahal,', 'vteay', '120', '2', 'bulan.', 'promosi', 'beg', 'kuning', 'kortisol', 'tinggi!',
  ],
  disclaimer:
    'Visual hanya ilustrasi. Produk ini makanan tambahan, bukan ubat. Keputusan setiap individu berbeza.',
};
