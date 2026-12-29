import type {SfxCue} from '../../types';
import type {S2Item, S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: VTEAY Omega-3, common symptoms (skrip/omega3-kawal-diri.md).
 *
 * Timings match the Aisyah voice-over at 1.2x (public/vo/omega-simptom-aisyah-1.2x.mp3, captions public/vo/omega-simptom-aisyah-1.2x.json).
 * Render with: npm run render:omega-simptom  (composition "OmegaSimptomStyle2").
 * Symptom pictures (public/hook/oms-*.png, women in hijab, fully covered), then neon labelled bottles on "Ambil".
 */
const CLIP = 'broll/omega3-product.mp4';
const CX = 540;
const CY = 740;
const ICON = 620;
const RED = '#FF4D6D';
const GOLD = '#FFD26A';
const AQUA = '#86DDFF';
const GREEN = '#7CFF6B';
const YELLOW = '#FFD21E';
const OMEGA = '#FFB627';
const EPA = '#86DDFF';
const DHA = '#7CFF6B';

const IMG_W = 980;
const IMG_H = 653;
const st = (name: string, atMs: number, extra: Partial<S2Item> = {}): S2Item =>
  ({type: 'icon', name, x: CX, y: CY, size: ICON, atMs, color: AQUA, ...extra}) as S2Item;
const neonBottle = (text: string, color: string, atMs: number, x = CX, y = CY, size = ICON): S2Item =>
  ({type: 'icon', name: 'bottle', text, color, atMs, x, y, size}) as S2Item;
/** symptom picture until "Ambil", then the neon labelled bottle */
const hook = (img: string, startMs: number, botAtMs: number, text: string, color: string): S2Item[] => [
  {type: 'image', src: `hook/${img}.png`, x: CX, y: CY, w: IMG_W, h: IMG_H, atMs: startMs, endMs: botAtMs, tilt: -2} as S2Item,
  neonBottle(text, color, botAtMs),
];

const scenes: S2Scene[] = [
  // 1. "Kulit kering, bersisik? Ambil Omega-3."
  {startMs: 0, endMs: 3133, theme: 'deepsea', video: 'none', items: hook('oms-kulit', 0, 1667, 'OMEGA-3', OMEGA)},
  // 2. "Mata selalu kering, cepat penat? Ambil DHA."
  {startMs: 3133, endMs: 6400, theme: 'blue', video: 'none', items: hook('oms-mata', 3150, 5067, 'DHA', DHA)},
  // 3. "Selalu lupa, susah nak fokus? Ambil DHA."
  {startMs: 6400, endMs: 9867, theme: 'purple', video: 'none', items: hook('oms-lupa', 6420, 8467, 'DHA', DHA)},
  // 4. "Sendi kaku bila bangun pagi? Ambil EPA."
  {startMs: 9867, endMs: 12933, theme: 'rust', video: 'none', items: hook('oms-sendi', 9890, 11533, 'EPA', EPA)},
  // 5. "Mood naik turun, cepat sangat naik angin? Ambil EPA."
  {startMs: 12933, endMs: 16428, theme: 'red', video: 'none', items: hook('oms-mood', 12950, 15133, 'EPA', EPA)},
  // 6. "Tak payah cari asing-asing."  (three bottles, crossed out)
  {
    startMs: 16428, endMs: 18267, theme: 'ember', video: 'none',
    items: [
      neonBottle('OMEGA-3', OMEGA, 16450, 290, 560, 340),
      neonBottle('EPA', EPA, 16600, 790, 560, 340),
      neonBottle('DHA', DHA, 16750, CX, 960, 340),
      st('cross', 17233, {size: 520, color: RED}),
    ],
  },
  // 7. "VTEAY Omega-3 ni dah ada EPA dengan DHA sekali."  (b-roll card, EPA and DHA bottles pop on their words)
  {
    startMs: 18267, endMs: 22311, theme: 'ocean', video: 'card',
    card: {x: CX, y: 600, w: 520, h: 700}, src: CLIP, srcStartMs: 0,
    items: [
      neonBottle('EPA', EPA, 20333, 300, 1150, 260),
      neonBottle('DHA', DHA, 21067, 780, 1150, 260),
    ],
  },
  // 8. "Kalau seminggu sekali pun jarang jumpa ikan,"
  {
    startMs: 22311, endMs: 24600, theme: 'teal', video: 'none',
    items: [st('calendar', 22330, {x: 300, size: 400, color: GREEN, shake: true}), st('fish', 23200, {x: 780, size: 400, color: AQUA})],
  },
  // 9. "cuba tengok VTEAY Omega-3 ni."  (full B-roll)
  {startMs: 24600, endMs: 26867, theme: 'ocean', video: 'full', src: CLIP, srcStartMs: 2000},
  // 10. "Sehari 2 kapsul je, lepas makan."
  {
    startMs: 26867, endMs: 29067, theme: 'ocean', video: 'card',
    card: {x: 330, y: CY, w: 440, h: 700}, src: CLIP, srcStartMs: 5000,
    items: [{type: 'counter', x: 800, y: CY, from: 0, to: 2, atMs: 27267, durMs: 280, size: 340, color: GOLD}],
  },
  // 11. CTA: "Nak try, tekan beg kuning kat bawah."
  {
    startMs: 29067, endMs: 32100, theme: 'amber', video: 'card',
    card: {x: CX, y: 640, w: 560, h: 760}, src: CLIP, srcStartMs: 3000,
    items: [st('bag', 30000, {y: 1130, size: 220, color: YELLOW})],
  },
];

const sfx: SfxCue[] = [{sfx: 'riser', atMs: 0, volume: 0.22}];
scenes.forEach((s, i) => {
  if (i > 0) sfx.push({sfx: 'whoosh', atMs: Math.max(0, s.startMs - 120), volume: 0.35});
  (s.items ?? []).forEach((it) => {
    if (it.type === 'icon') {
      const loud = it.name === 'cross' || it.name === 'bottle';
      sfx.push({sfx: loud ? 'pop' : 'sparkle', atMs: it.atMs, volume: loud ? 0.4 : 0.18});
      if (it.name === 'bag') sfx.push({sfx: 'ding', atMs: it.atMs + 200, volume: 0.45});
    }
    if (it.type === 'image') sfx.push({sfx: 'whoosh', atMs: it.atMs, volume: 0.25});
    if (it.type === 'counter') sfx.push({sfx: 'click', atMs: it.atMs, volume: 0.35});
  });
});

export const OMEGA_SIMPTOM_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 3,
  handle: '@sifu_pat4',
  keywords: [
    'omega-3.', 'omega-3', 'dha.', 'dha', 'epa.', 'epa', 'bersisik?', 'penat?', 'fokus?', 'pagi?', 'angin?',
    'asing-asing.', 'vteay', 'ikan,', '2', 'beg', 'kuning',
  ],
  disclaimer:
    'Suplemen, bukan ubat. Kalau makan ubat (terutama ubat cair darah), mengandung atau alah ikan, tanya doktor dulu.',
};
