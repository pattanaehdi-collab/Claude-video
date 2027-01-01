import type {SfxCue} from '../../types';
import type {S2Item, S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: Kitsui Belloss Fiber + probiotic, raya angle (skrip/belloss-fiber-raya.md).
 * Voice: public/vo/belloss-aisyah-1.2x.mp3 (58s), captions public/vo/belloss-aisyah-1.2x.json.
 * Render: npm run render:belloss  (composition "BellossFiberStyle2").
 * Comparison scenes: the lower-fibre food pops in on the left, the product's own fruit/veg on the right,
 * then the "N kali ganda" counter. Pictures: public/hook/bf-*.png (cropped from one generated grid).
 */
const BOX = 'broll/belloss-box.mp4';
const SACHET = 'broll/belloss-sachet.mp4';
const CX = 540;
const GREEN = '#7CFF6B';
const LIME = '#C6FF3D';
const GOLD = '#FFD26A';
const YELLOW = '#FFD21E';

const L = 285;
const R = 795;
const Y = 640;
const S = 470;
const pic = (name: string, x: number, atMs: number, extra: Partial<S2Item> = {}): S2Item =>
  ({type: 'image', src: `hook/bf-${name}.png`, x, y: Y, w: S, h: Math.round(S*567/600), atMs, tilt: x < CX ? -3 : 3, ...extra}) as S2Item;
const times = (n: number, atMs: number): S2Item =>
  ({type: 'pill', text: `${n}X GANDA FIBER`, x: CX, y: 1060, atMs, size: 92, color: GOLD}) as S2Item;
const vs = (atMs: number): S2Item => ({type: 'pill', text: 'VS', x: CX, y: Y, atMs, size: 60, color: LIME}) as S2Item;

const scenes: S2Scene[] = [
  // 1. timun -> bayam 4x
  {startMs: 0, endMs: 6300, theme: 'green', video: 'none', items: [pic('timun', L, 900), pic('bayam', R, 3600), vs(3600), times(4, 4900)]},
  // 2. anggur -> markisa 10x
  {startMs: 6300, endMs: 11050, theme: 'teal', video: 'none', items: [pic('anggur', L, 6933), pic('markisa', R, 8467), vs(8467), times(10, 9667)]},
  // 3. tembikai -> kiwi 7x
  {startMs: 11050, endMs: 16450, theme: 'green', video: 'none', items: [pic('tembikai', L, 12067), pic('kiwi', R, 13867), vs(13867), times(7, 15067)]},
  // 4. pir & kiwi vs nanas 2x
  {startMs: 16450, endMs: 20050, theme: 'teal', video: 'none', items: [
    pic('pir', R, 16533, {y: 470, w: 340, h: 340}),
    pic('kiwi', R, 16933, {y: 830, w: 340, h: 340}),
    times(2, 17800),
    pic('nanas', L, 19433),
  ]},
  // 5. "bukan senang nak makan semua buah dan sayur ni setiap hari" -> raya table
  {startMs: 20050, endMs: 29200, theme: 'amber', video: 'none', items: [
    pic('timun', 250, 20400, {y: 480, w: 300, h: 300, endMs: 25433}),
    pic('bayam', 540, 20600, {y: 480, w: 300, h: 300, endMs: 25433}),
    pic('markisa', 830, 20800, {y: 480, w: 300, h: 300, endMs: 25433}),
    pic('kiwi', 250, 21000, {y: 830, w: 300, h: 300, endMs: 25433}),
    pic('pir', 540, 21200, {y: 830, w: 300, h: 300, endMs: 25433}),
    pic('nanas', 830, 21400, {y: 830, w: 300, h: 300, endMs: 25433}),
    {type: 'icon', name: 'cross', x: CX, y: 655, size: 560, color: '#FF4D6D', atMs: 23500, endMs: 25433} as S2Item,
    {type: 'image', src: 'hook/bf-raya.png', x: CX, y: 660, w: 640, h: 886, atMs: 25433, endMs: 27133, tilt: -2} as S2Item,
    {type: 'image', src: 'hook/bf-rendang.png', x: 190, y: 680, w: 320, h: 533, atMs: 27133, tilt: -3} as S2Item,
    {type: 'image', src: 'hook/bf-ketupat.png', x: 540, y: 680, w: 320, h: 533, atMs: 27667, tilt: 2} as S2Item,
    {type: 'image', src: 'hook/bf-kuih.png', x: 890, y: 680, w: 320, h: 533, atMs: 28433, tilt: -2} as S2Item,
  ]},
  // 6. baju raya ketat, perut kembung (wanita kiri, lelaki kanan)
  {startMs: 29200, endMs: 37250, theme: 'ember', video: 'none', items: [
    {type: 'image', src: 'hook/bf-wanita.png', x: L, y: 680, w: 450, h: 866, atMs: 29300, endMs: 33933, tilt: -2} as S2Item,
    {type: 'image', src: 'hook/bf-lelaki.png', x: R, y: 680, w: 450, h: 866, atMs: 31200, endMs: 33933, tilt: 2} as S2Item,
    // nak duduk pun susah
    {type: 'image', src: 'hook/bf-wanita-duduk.png', x: L, y: 680, w: 450, h: 866, atMs: 33933, tilt: 2} as S2Item,
    {type: 'image', src: 'hook/bf-lelaki-duduk.png', x: R, y: 680, w: 450, h: 866, atMs: 34300, tilt: -2} as S2Item,
  ]},
  // 7. product intro + ingredient list + probiotic
  {startMs: 37250, endMs: 48600, theme: 'green', video: 'card', card: {x: CX, y: 560, w: 520, h: 800}, src: BOX, srcStartMs: 0, items: [
    pic('nanas', 130, 40333, {y: 1130, w: 190, h: 190}),
    pic('kiwi', 335, 41500, {y: 1130, w: 190, h: 190}),
    pic('markisa', 540, 42000, {y: 1130, w: 190, h: 190}),
    pic('bayam', 745, 43767, {y: 1130, w: 190, h: 190}),
    pic('saderi', 950, 44733, {y: 1130, w: 190, h: 190}),
    {type: 'pill', text: '+ PROBIOTIK', x: CX, y: 900, atMs: 46133, size: 64, color: LIME} as S2Item,
  ]},
  // 8. satu sachet bancuh air
  {startMs: 48600, endMs: 54000, theme: 'green', video: 'full', src: SACHET, srcStartMs: 0},
  // 9. CTA
  {startMs: 54000, endMs: 59300, theme: 'amber', video: 'card', card: {x: CX, y: 640, w: 560, h: 760}, src: BOX, srcStartMs: 3000, items: [
    {type: 'icon', name: 'bag', x: CX, y: 1130, size: 220, color: YELLOW, atMs: 56933} as S2Item,
  ]},
];

const sfx: SfxCue[] = [{sfx: 'riser', atMs: 0, volume: 0.22}];
scenes.forEach((s, i) => {
  if (i > 0) sfx.push({sfx: 'whoosh', atMs: Math.max(0, s.startMs - 120), volume: 0.35});
  (s.items ?? []).forEach((it) => {
    if (it.type === 'icon') {
      sfx.push({sfx: it.name === 'cross' ? 'pop' : 'sparkle', atMs: it.atMs, volume: 0.35});
      if (it.name === 'bag') sfx.push({sfx: 'ding', atMs: it.atMs + 200, volume: 0.45});
    }
    if (it.type === 'image') sfx.push({sfx: 'pop', atMs: it.atMs, volume: 0.25});
    if (it.type === 'pill') sfx.push({sfx: 'ding', atMs: it.atMs, volume: 0.3});
    if (it.type === 'counter') sfx.push({sfx: 'click', atMs: it.atMs, volume: 0.35});
  });
});

export const BELLOSS_FIBER_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 3,
  handle: '@sifu_pat4',
  keywords: [
    'timun', 'bayam', 'anggur', 'markisa', 'tembikai', 'kiwi', 'pir', 'nanas.', '4', '10', '7', '2', 'fiber?', 'fiber',
    'raya,', 'raya.', 'kembung,', 'ketat', 'kitsui', 'belloss', 'probiotik', 'usus.', 'sachet,', 'selesa,', 'beg', 'kuning',
  ],
  disclaimer: 'Minuman campuran buah & sayur. Bukan ubat. Kalau ada masalah kesihatan, tanya doktor dulu.',
};
