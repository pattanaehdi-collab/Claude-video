import type {SfxCue} from '../../types';
import type {S2Item, S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: Gentle Care Japanese balm, dishwashing pain point (skrip/krim-gentle-pinggan.md).
 * Voice: public/vo/kp-aisyah-1.2x.mp3 (35s), captions public/vo/kp-aisyah-1.2x.json.
 * Render: npm run render:krim-pinggan  (composition "KrimPingganStyle2").
 * Photoreal pictures public/hook/kp-*.png (cropped from one generated 2x2 grid; woman in maroon hijab).
 */
const CLIP = 'broll/krim-product.mp4';
const CX = 540;
const CY = 740;
const GOLD = '#FFD26A';
const AQUA = '#86DDFF';
const GREEN = '#7CFF6B';
const YELLOW = '#FFD21E';

const IMG_W = 980;
const IMG_H = 653;
const img = (src: string, atMs: number, endMs?: number, tilt = -2): S2Item =>
  ({type: 'image', src: `hook/${src}.png`, x: CX, y: CY, w: IMG_W, h: IMG_H, atMs, endMs, tilt}) as S2Item;
const st = (name: string, atMs: number, extra: Partial<S2Item> = {}): S2Item =>
  ({type: 'icon', name, x: CX, y: CY, size: 620, atMs, color: AQUA, ...extra}) as S2Item;
const sq = (src: string, atMs: number, endMs?: number, tilt = 2): S2Item =>
  ({type: 'image', src: `hook/${src}.png`, x: CX, y: CY, w: 760, h: 760, atMs, endMs, tilt}) as S2Item;
const pill = (text: string, atMs: number, y: number, color = GOLD, endMs?: number): S2Item =>
  ({type: 'pill', text, x: CX, y, atMs, endMs, size: 80, color}) as S2Item;

const scenes: S2Scene[] = [
  // 1. "Baru basuh dua tiga pinggan, tangan dah pedih. Sabun kena celah jari, terus perit."
  {startMs: 0, endMs: 5150, theme: 'red', video: 'none', items: [img('kp-basuh', 0, 1733), sq('kp-pedih', 1733, 3000), img('kp-sabun', 3000, 4267, 2), sq('kp-paip', 4267, undefined, -2)]},
  // 2. "Kulit tangan merah, gatal, kering sampai merekah. Makin digaru, makin melarat."
  {startMs: 5150, endMs: 10350, theme: 'rust', video: 'none', items: [sq('kp-merah', 5267, 6400), sq('kp-gatal', 6400, 7133, -2), sq('kp-kering', 7133, 7733), img('kp-merekah', 7733, 9733), sq('kp-melarat', 9733, undefined, -2)]},
  // 3. "Siapa yang tangan macam ni, cuba krim Gentle Care ni. Dibangunkan di Jepun, guna herba terpilih, sesuai untuk kulit ekzema dan merengsa."
  {
    startMs: 10350, endMs: 17700, theme: 'teal', video: 'card',
    card: {x: CX, y: 600, w: 540, h: 740}, src: CLIP, srcStartMs: 0,
    items: [
      pill('DARI JEPUN', 13800, 1060, AQUA, 14633),
      pill('HERBA TERPILIH', 14633, 1060, GREEN, 16333),
      pill('KULIT EKZEMA', 16333, 1060, GOLD),
    ],
  },
  // 4. "Sehari 2 kali, sapu kat bahagian yang gatal, gosok sikit, biar kering."
  {
    startMs: 17700, endMs: 21950, theme: 'teal', video: 'card',
    card: {x: 330, y: CY, w: 440, h: 700}, src: CLIP, srcStartMs: 4000,
    items: [{type: 'counter', x: 800, y: CY, from: 0, to: 2, atMs: 18167, durMs: 280, size: 340, color: GOLD, caption: 'SEHARI'} as S2Item],
  },
  // 5. "Bau herba dia wangi, rasa sejuk-sejuk kat kulit."
  {
    startMs: 21950, endMs: 25200, theme: 'mint', video: 'none',
    items: [st('leaf', 22000, {x: 300, size: 400, color: GREEN}), st('drop', 23867, {x: 780, size: 400, color: AQUA})],
  },
  // 6. "Bayangkan lepas ni basuh pinggan banyak pun tangan dah tak rasa pedih."
  {startMs: 25200, endMs: 29100, theme: 'green', video: 'none', items: [img('kp-senyum', 25333)]},
  // 7. "Harga pun murah bawah 10, baik beli 3 lagi berbaloi. Simpan letak kat rumah. Beg kuning ada kat bawah."
  {
    startMs: 29100, endMs: 36400, theme: 'amber', video: 'card',
    card: {x: CX, y: 600, w: 540, h: 720}, src: CLIP, srcStartMs: 5000,
    items: [
      pill('BAWAH RM10', 30267, 1040, GREEN, 31333),
      pill('BELI 3 BERBALOI', 31333, 1040, GOLD, 33933),
      st('bag', 33933, {y: 1110, size: 220, color: YELLOW}),
    ],
  },
];

const sfx: SfxCue[] = [{sfx: 'riser', atMs: 0, volume: 0.22}];
scenes.forEach((s, i) => {
  if (i > 0) sfx.push({sfx: 'whoosh', atMs: Math.max(0, s.startMs - 120), volume: 0.35});
  (s.items ?? []).forEach((it) => {
    if (it.type === 'icon') {
      sfx.push({sfx: 'sparkle', atMs: it.atMs, volume: 0.18});
      if (it.name === 'bag') sfx.push({sfx: 'ding', atMs: it.atMs + 200, volume: 0.45});
    }
    if (it.type === 'image') sfx.push({sfx: 'whoosh', atMs: it.atMs, volume: 0.25});
    if (it.type === 'pill') sfx.push({sfx: 'pop', atMs: it.atMs, volume: 0.3});
    if (it.type === 'counter') sfx.push({sfx: 'click', atMs: it.atMs, volume: 0.35});
  });
});

export const KRIM_PINGGAN_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 3,
  handle: '@sifu_pat4',
  keywords: [
    'pinggan,', 'pedih.', 'perit.', 'merah,', 'gatal,', 'merekah.', 'melarat.', 'gentle', 'care', 'jepun,', 'herba', 'ekzema',
    'merengsa.', '2', 'wangi,', 'sejuk-sejuk', 'pinggan', 'murah', '10,', '3', 'berbaloi.', 'beg', 'kuning',
  ],
  disclaimer: 'Untuk kegunaan luar sahaja. Jangan sapu atas luka terbuka. Kalau kulit makin teruk, jumpa doktor.',
};
