import type {SfxCue} from '../../types';
import type {S2Item, S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: Hillside Shilajit Gummies (skrip/hillside-shilajit-gummies.md).
 *
 * Timings match the Aisyah voice-over take 2 at 1.2x
 * (public/vo/hillside-aisyah-take2-1.2x.mp3, captions in public/vo/hillside-aisyah-take2-1.2x.json).
 * Render with: npm run render:hillside  (composition "HillsideStyle2").
 * Mix of generated pictures (hook, the five herbs) and our own stickers; the only words on screen are the subtitles.
 */
const PACK = 'broll/hillside-pack.mp4';
const SACHET = 'broll/hillside-sachet.mp4';
const CX = 540;
const CY = 740;
const ICON = 620;
const GOLD = '#FFD26A';
const RED = '#FF4D6D';
const YELLOW = '#FFD21E';

const IMG = {
  penat: 'hook/hs-penat.png',
  shilajit: 'hook/sj-shilajit.png',
  ashwa: 'hook/sj-ashwagandha.png',
  lion: 'hook/hs-lionsmane.png',
  habba: 'hook/sj-habbatussauda.png',
  burdock: 'hook/hs-burdock.png',
};
const big = (src: string, atMs: number, endMs?: number): S2Item => ({type: 'image', src, x: CX, y: CY, w: 980, h: 653, atMs, endMs});
const small = (src: string, x: number, y: number, atMs: number, endMs: number): S2Item => ({type: 'image', src, x, y, w: 440, h: 293, atMs, endMs});
const st = (name: string, atMs: number, extra: Partial<S2Item> = {}): S2Item =>
  ({type: 'icon', sticker: true, name, x: CX, y: CY, size: ICON, atMs, ...extra}) as S2Item;
/** symptom (picture or sticker) until "ambil", then the herb picture */
const hook = (symptom: S2Item, herb: string, herbAtMs: number): S2Item[] => [{...symptom, endMs: herbAtMs} as S2Item, big(herb, herbAtMs)];

const scenes: S2Scene[] = [
  // 1. "Badan asyik penat? Ambil shilajit."
  {startMs: 0, endMs: 2417, theme: 'ember', video: 'none', items: hook(big(IMG.penat, 0), IMG.shilajit, 1217)},
  // 2. "Stres tak sudah-sudah? Ambil ashwagandha."
  {startMs: 2417, endMs: 4933, theme: 'red', video: 'none', items: hook(st('stressHead', 2450), IMG.ashwa, 3767)},
  // 3. "Otak selalu blur? Ambil lion's mane."
  {startMs: 4933, endMs: 7433, theme: 'purple', video: 'none', items: hook(st('brainFog', 4960), IMG.lion, 6183)},
  // 4. "Kerap demam sampai selalu MC? Ambil habbatussauda."
  {startMs: 7433, endMs: 10700, theme: 'ocean', video: 'none', items: hook(st('fever', 7460), IMG.habba, 9417)},
  // 5. "Badan rasa berat, macam penuh toksin? Ambil akar burdock."
  {startMs: 10700, endMs: 14600, theme: 'rust', video: 'none', items: hook(st('weight', 10730, {shake: true}), IMG.burdock, 13000)},
  // 6. "Tapi kalau nak beli semua ni satu-satu,"
  {startMs: 14600, endMs: 17150, theme: 'amber', video: 'none', items: [st('money', 14630)]},
  // 7. "hujung bulan memang hadap Maggi je la."
  {startMs: 17150, endMs: 19183, theme: 'amber', video: 'none', items: [st('noodles', 17180)]},
  // 8. "Senang je, korang ambil shilajit gummy ni."  (full B-roll of the pack)
  {startMs: 19183, endMs: 21850, theme: 'teal', video: 'full', src: PACK, srcStartMs: 0},
  // 9. "Semua benda tadi dah ada dalam satu gummy."  (the five herbs pop in, then one gummy)
  {
    startMs: 21850, endMs: 24350, theme: 'green', video: 'none',
    items: [
      small(IMG.shilajit, 290, 470, 21880, 23383),
      small(IMG.ashwa, 790, 470, 22080, 23383),
      small(IMG.lion, 290, 800, 22280, 23383),
      small(IMG.habba, 790, 800, 22480, 23383),
      small(IMG.burdock, 540, 1110, 22680, 23383),
      st('sachet', 23383),
    ],
  },
  // 10. "Selalunya shilajit ni rasa macam tanah kan? Tak sedap,"
  {startMs: 24350, endMs: 27667, theme: 'rust', video: 'none', items: [big(IMG.shilajit, 24380, 26033), st('yuck', 26033)]},
  // 11. "sebab tu susah nak makan hari-hari."
  {startMs: 27667, endMs: 29467, theme: 'rust', video: 'none', items: [st('calendar', 27700, {shake: true})]},
  // 12. "Yang ni lain. Dia gummy perisa strawberi, sedap."
  {
    startMs: 29467, endMs: 32683, theme: 'red', video: 'card',
    card: {x: 330, y: CY, w: 440, h: 700}, src: SACHET, srcStartMs: 0,
    items: [st('strawberry', 31233, {x: 800, size: 380})],
  },
  // 13. "Sehari ambil 2 biji je."
  {
    startMs: 32683, endMs: 34233, theme: 'teal', video: 'none',
    items: [
      st('sachet', 32710, {x: 250, size: 300}),
      st('sachet', 32710, {x: 830, size: 300}),
      {type: 'counter', x: CX, y: CY, from: 0, to: 2, atMs: 33333, durMs: 280, size: 340, color: GOLD},
    ],
  },
  // 14. "Satu pek ada 60 gummies, cukup untuk sebulan."
  {
    startMs: 34233, endMs: 37183, theme: 'teal', video: 'card',
    card: {x: 330, y: CY, w: 440, h: 700}, src: PACK, srcStartMs: 3000,
    items: [{type: 'counter', x: 800, y: CY, from: 0, to: 60, atMs: 35050, durMs: 600, size: 340, color: GOLD}],
  },
  // 15. "Bila dah makan konsisten, jangan pelik kalau yang tidur boleh bangun, yang fokus makin clear."
  {startMs: 37183, endMs: 41950, theme: 'green', lab: true, video: 'none', items: [st('sunUp', 37210, {endMs: 40667}), st('brain', 40667)]},
  // 16. CTA: "Tapi masalahnya, sale ni tak lama ... promosi sampai 60% off ... terus checkout!"
  {
    startMs: 41950, endMs: 52300, theme: 'amber', video: 'card',
    card: {x: CX, y: 640, w: 560, h: 760}, src: PACK, srcStartMs: 1000,
    items: [
      st('saleTag', 45167, {y: 1130, size: 230, endMs: 48783}),
      st('bag', 48783, {y: 1130, size: 210, color: YELLOW}),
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
    if (it.type === 'image') sfx.push({sfx: 'pop', atMs: it.atMs, volume: 0.25});
    if (it.type === 'counter') sfx.push({sfx: 'click', atMs: it.atMs, volume: 0.35});
  });
});

export const HILLSIDE_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 3,
  handle: '@sifu_pat4',
  keywords: [
    'penat?', 'shilajit.', 'stres', 'ashwagandha.', 'blur?', "lion's", 'mane.', 'demam', 'mc?', 'habbatussauda.',
    'berat', 'toksin?', 'burdock.', 'satu-satu,', 'maggi', 'gummy', 'gummy.', 'tanah', 'strawberi,', 'sedap.',
    '2', '60', 'sebulan.', 'bangun,', 'fokus', 'clear.', 'sale', '60%', 'checkout!',
  ],
  disclaimer:
    'Suplemen, bukan ubat. Kalau mengandung, menyusu, ada penyakit atau makan ubat, tanya doktor dulu.',
};
