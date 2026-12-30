import type {SfxCue} from '../../types';
import type {S2Item, S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: Gentle Care Japanese balm, listing version (skrip/krim-kurap.md, versi B).
 *
 * Timings match the Aisyah voice-over at 1.2x (public/vo/krim-aisyah-1.2x.mp3, captions public/vo/krim-aisyah-1.2x.json).
 * Render with: npm run render:krim-gentle  (composition "KrimGentleStyle2").
 * Photorealistic 3D symptom pictures (public/hook/krm-*.png, a man's arm), neon icons, product b-roll.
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
const img = (src: string, atMs: number, endMs?: number): S2Item =>
  ({type: 'image', src: `hook/${src}.png`, x: CX, y: CY, w: IMG_W, h: IMG_H, atMs, endMs, tilt: -2}) as S2Item;
const st = (name: string, atMs: number, extra: Partial<S2Item> = {}): S2Item =>
  ({type: 'icon', name, x: CX, y: CY, size: 620, atMs, color: AQUA, ...extra}) as S2Item;

const scenes: S2Scene[] = [
  // 1. "Makin digaru, makin sedap kan?"
  {startMs: 0, endMs: 2600, theme: 'red', video: 'none', items: [{...img('krm-garu', 0), src: 'hook/krm-garu.mp4'} as S2Item]},
  // 2. "Siapa kat sini kulit selalu gatal, merah, merengsa, atau ada ekzema kat celah-celah ni?"
  {startMs: 2600, endMs: 8240, theme: 'rust', video: 'none', items: [{...img('krm-ekzema', 2620, 6200), src: 'hook/krm-ekzema.mp4'} as S2Item, {...img('krm-leher', 6200), src: 'hook/krm-leher.mp4'} as S2Item]},
  // 3. "Sebenarnya makin korang garu, bukan makin hilang tau. Makin merah, makin melarat."
  {startMs: 8240, endMs: 13456, theme: 'red', video: 'none', items: [{...img('krm-melarat', 8260, 11467), src: 'hook/krm-melarat.mp4'} as S2Item, {...img('krm-teruk', 11467), src: 'hook/krm-teruk.mp4'} as S2Item]},
  // 4. "Korang boleh cuba krim ni. Dibangunkan di Jepun, guna herba terpilih."
  {
    startMs: 13456, endMs: 17333, theme: 'teal', video: 'card',
    card: {x: CX, y: 620, w: 540, h: 740}, src: CLIP, srcStartMs: 0,
    items: [st('leaf', 16267, {y: 1150, size: 230, color: GREEN})],
  },
  // 5. "Jangan biar ruam merah ni, nanti makin luas."
  {startMs: 17333, endMs: 20200, theme: 'red', video: 'none', items: [img('krm-merebak', 17350)]},
  // 6. "Sehari 2 kali, sapu kat bahagian yang gatal, gosok-gosok sikit, biar dia kering."
  {
    startMs: 20200, endMs: 24858, theme: 'teal', video: 'card',
    card: {x: 330, y: CY, w: 440, h: 700}, src: CLIP, srcStartMs: 4000,
    items: [{type: 'counter', x: 800, y: CY, from: 0, to: 2, atMs: 20533, durMs: 280, size: 340, color: GOLD}],
  },
  // 7. "Bau herba dia wangi, rasa sejuk-sejuk kat kulit."
  {
    startMs: 24858, endMs: 28100, theme: 'mint', video: 'none',
    items: [st('leaf', 24880, {x: 300, size: 400, color: GREEN}), st('drop', 26600, {x: 780, size: 400, color: AQUA})],
  },
  // 8. "So siapa ada masalah kulit gatal macam ni, jangan biar. Cuba krim ni."
  {startMs: 28100, endMs: 32133, theme: 'teal', video: 'full', src: CLIP, srcStartMs: 2000},
  // 9. "Harga murah je. Senang simpan satu kat rumah."
  {
    startMs: 32133, endMs: 34667, theme: 'green', video: 'none',
    items: [st('money', 32400, {x: 300, size: 400, color: GREEN}), st('house', 34133, {x: 780, size: 400, color: GOLD})],
  },
  // 10. CTA: "Link kat bawah ni."
  {
    startMs: 34667, endMs: 36600, theme: 'amber', video: 'card',
    card: {x: CX, y: 640, w: 560, h: 760}, src: CLIP, srcStartMs: 5000,
    items: [st('bag', 34900, {y: 1130, size: 220, color: YELLOW})],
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
    if (it.type === 'counter') sfx.push({sfx: 'click', atMs: it.atMs, volume: 0.35});
  });
});

export const KRIM_GENTLE_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 3,
  handle: '@sifu_pat4',
  keywords: [
    'digaru,', 'sedap', 'gatal,', 'merah,', 'merengsa,', 'ekzema', 'garu,', 'melarat.', 'jepun,', 'herba', 'terpilih.',
    'luas.', '2', 'wangi,', 'sejuk-sejuk', 'murah', 'rumah.', 'link', 'bawah',
  ],
  disclaimer: 'Untuk kegunaan luar sahaja. Kalau kulit makin teruk atau tak baik, jumpa doktor. Keputusan setiap individu berbeza.',
};
