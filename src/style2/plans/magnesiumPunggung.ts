import type {SfxCue} from '../../types';
import type {S2Item, S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: VTEAY Magnesium softgels, "punggung" hook (skrip/magnesium-punggung.md).
 *
 * Timings match the Aisyah voice-over at 1.2x (public/vo/mgp-aisyah-1.2x.mp3, captions public/vo/mgp-aisyah-1.2x.json).
 * Render with: npm run render:magnesium-punggung  (composition "MagnesiumPunggungStyle2").
 * The "punggung kendur" line is shown as a deflated sandbag (the script's own metaphor), no body part drawn.
 */
const CLIP = 'broll/magnesium-product.mp4';
const CX = 540;
const CY = 740;
const ICON = 620;
const RED = '#FF4D6D';
const GOLD = '#FFD26A';
const AQUA = '#86DDFF';
const YELLOW = '#FFD21E';
const KOLAGEN = '#FF9BB8';
const ZINC = '#B8C4D6';
const D3 = '#FFB627';
const MG = '#B07CFF';

const st = (name: string, atMs: number, extra: Partial<S2Item> = {}): S2Item =>
  ({type: 'icon', sticker: true, name, x: CX, y: CY, size: ICON, atMs, color: AQUA, ...extra}) as S2Item;
const bottle = (text: string, color: string, atMs: number, x = CX, y = CY, size = ICON): S2Item =>
  st('suppBottle', atMs, {text, color, x, y, size});
/** symptom sticker until "Ambil", then one or two labelled bottles */
const hook = (symptom: string, startMs: number, botAtMs: number, bottles: [string, string][], extra: Partial<S2Item> = {}): S2Item[] => [
  st(symptom, startMs + 30, {endMs: botAtMs, ...extra}),
  ...(bottles.length === 1
    ? [bottle(bottles[0][0], bottles[0][1], botAtMs)]
    : bottles.map(([t, c], i) => bottle(t, c, botAtMs + i * 300, i === 0 ? 290 : 790, CY, 440))),
];

const scenes: S2Scene[] = [
  // 1. "Punggung leper, kendur macam guni kempis? Ambil kolagen."
  {startMs: 0, endMs: 3733, theme: 'deepsea', video: 'none', items: hook('sandbag', 0, 2533, [['KOLAGEN', KOLAGEN]], {shake: true})},
  // 2. "Perut buncit macam bola? Ambil zinc."
  {startMs: 3733, endMs: 6133, theme: 'rust', video: 'none', items: hook('bellyMan', 3733, 5133, [['ZINC', ZINC]])},
  // 3. "Kulit berkedut, kendur macam kertas renyuk? Ambil D3 dengan magnesium."
  {startMs: 6133, endMs: 10467, theme: 'purple', video: 'none', items: hook('crumpled', 6133, 8467, [['D3', D3], ['MAGNESIUM', MG]])},
  // 4. "Lutut sakit tiap kali naik tangga? Ambil D3 dengan zinc."
  {startMs: 10467, endMs: 14122, theme: 'red', video: 'none', items: hook('kneePain', 10467, 12333, [['D3', D3], ['ZINC', ZINC]])},
  // 5. "Tak payah beli semua suplemen ni asing-asing."  (4 bottles, crossed out)
  {
    startMs: 14122, endMs: 16467, theme: 'ember', video: 'none',
    items: [
      bottle('KOLAGEN', KOLAGEN, 14150, 300, 560, 340),
      bottle('ZINC', ZINC, 14350, 780, 560, 340),
      bottle('D3', D3, 14550, 300, 960, 340),
      bottle('MAGNESIUM', MG, 14750, 780, 960, 340),
      st('cross', 15567, {size: 520, color: RED}),
    ],
  },
  // 6. "Dah la mahal,"
  {startMs: 16467, endMs: 17400, theme: 'ember', video: 'none', items: [st('money', 16490)]},
  // 7. "leceh pulak nak makan hari-hari."
  {startMs: 17400, endMs: 19067, theme: 'ember', video: 'none', items: [st('calendar', 17430, {shake: true})]},
  // 8. "Ambil je magnesium VTEAY ni."  (full B-roll)
  {startMs: 19067, endMs: 21400, theme: 'teal', video: 'full', src: CLIP, srcStartMs: 0},
  // 9. "Dalam ni ada 120 softgels."
  {
    startMs: 21400, endMs: 23733, theme: 'teal', video: 'card',
    card: {x: 330, y: CY, w: 440, h: 700}, src: CLIP, srcStartMs: 5000,
    items: [{type: 'counter', x: 800, y: CY, from: 0, to: 120, atMs: 22167, durMs: 600, size: 340, color: GOLD}],
  },
  // 10. "Sehari ambil 1 ke 2 softgels je."
  {
    startMs: 23733, endMs: 26133, theme: 'teal', video: 'none',
    items: [st('omegaCap', 24467, {x: 320, size: 400}), st('omegaCap', 25000, {x: 760, size: 400})],
  },
  // 11. CTA: "Tapi harga promosi kat beg kuning ni, tak tahu sampai bila tau. So klik sekarang!"
  {
    startMs: 26133, endMs: 30700, theme: 'amber', video: 'card',
    card: {x: CX, y: 640, w: 560, h: 760}, src: CLIP, srcStartMs: 3000,
    items: [st('bag', 27400, {y: 1130, size: 220, color: YELLOW})],
  },
];

const sfx: SfxCue[] = [{sfx: 'riser', atMs: 0, volume: 0.22}];
scenes.forEach((s, i) => {
  if (i > 0) sfx.push({sfx: 'whoosh', atMs: Math.max(0, s.startMs - 120), volume: 0.35});
  (s.items ?? []).forEach((it) => {
    if (it.type === 'icon') {
      const loud = it.name === 'cross';
      sfx.push({sfx: loud ? 'pop' : 'sparkle', atMs: it.atMs, volume: loud ? 0.4 : 0.18});
      if (it.name === 'bag') sfx.push({sfx: 'ding', atMs: it.atMs + 200, volume: 0.45});
    }
    if (it.type === 'counter') sfx.push({sfx: 'click', atMs: it.atMs, volume: 0.35});
  });
});

export const MAGNESIUM_PUNGGUNG_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 3,
  handle: '@sifu_pat4',
  keywords: [
    'kolagen.', 'zinc.', 'd3', 'magnesium.', 'kempis?', 'bola?', 'renyuk?', 'tangga?', 'asing-asing.', 'mahal,',
    'vteay', '120', '1', '2', 'promosi', 'beg', 'kuning', 'sekarang!',
  ],
  disclaimer: 'Visual hanya ilustrasi. Produk ini makanan tambahan, bukan ubat. Keputusan setiap individu berbeza.',
};
