import type {SfxCue} from '../../types';
import type {S2Item, S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: VTEAY Magnesium, "Haziq! Kortisol tinggi" (skrip/magnesium-vteay-kortisol.md).
 *
 * Timings match the Aisyah voice-over take 1 at 1.2x
 * (public/vo/haziq-aisyah-take1-1.2x.mp3, captions in public/vo/haziq-aisyah-take1-1.2x.json).
 * Render with: npm run render:magnesium-haziq  (composition "MagnesiumHaziqStyle2").
 * Every visual is our own sticker-style drawing, big in the middle; the only words on screen are the subtitles.
 */
/** 8s B-roll: bottle opened (0–3s), softgels poured (4s), softgels in the palm (5–8s). */
const PRODUCT_CLIP = 'broll/magnesium-product.mp4';
const CX = 540;
const CY = 740;
const ICON = 620;
const RED = '#FF4D6D';
const GOLD = '#FFD26A';
const AQUA = '#86DDFF';
const PINK = '#FF9BE8';
const GREEN = '#7CFF6B';
const YELLOW = '#FFD21E';

const icon = (name: string, atMs: number, color: string, extra: Partial<S2Item> = {}): S2Item =>
  ({type: 'icon', name, x: CX, y: CY, size: ICON, atMs, color, sticker: true, ...extra}) as S2Item;

const scenes: S2Scene[] = [
  // 1. "Haziq! Kalau selalu keluarkan air adik, kortisol tinggi!"  (shaken soda pops on "air adik", then the gauge hits red)
  {
    startMs: 0, endMs: 3867, theme: 'red', video: 'none',
    items: [
      icon('soda', 0, AQUA, {endMs: 1800, shake: true}),
      icon('sodaOpen', 1800, AQUA, {endMs: 2467, instant: true}),
      icon('sodaJet', 1800, AQUA, {endMs: 2467}),
      icon('gaugeHigh', 2467, RED),
    ],
  },
  // 2. "Haziq! Kalau ketagih tengok hamster, kortisol tinggi!"
  {
    startMs: 3867, endMs: 7467, theme: 'rust', video: 'none',
    items: [icon('hamster', 3900, PINK, {endMs: 6133}), icon('gaugeHigh', 6133, RED)],
  },
  // 3. "Haziq! Kalau otak tak boleh fokus, kortisol tinggi!"
  {
    startMs: 7467, endMs: 10933, theme: 'purple', video: 'none',
    items: [icon('brainFog', 7500, PINK, {endMs: 9733}), icon('gaugeHigh', 9733, RED)],
  },
  // 4. "Abang kena la kawal kortisol."  (needle in the red, then brought down)
  {
    startMs: 10933, endMs: 13133, theme: 'blue', video: 'none',
    items: [icon('gaugeHigh', 10950, RED, {endMs: 12167, shake: true}), icon('gaugeLow', 12167, GREEN)],
  },
  // 5. "Sebab lama-kelamaan, otak daripada bagus macam ni, end up jadi macam ni."
  {
    startMs: 13133, endMs: 17600, theme: 'purple', video: 'none',
    items: [icon('brain', 13150, GREEN, {endMs: 16467}), icon('brainCrack', 16467, RED)],
  },
  // 6. "Salah satu ikhtiar dia, boleh amalkan magnesium! Tapi takkan pernah cukup dengan makanan."
  {
    startMs: 17600, endMs: 22400, theme: 'teal', video: 'none',
    items: [
      icon('capsule', 17650, AQUA, {endMs: 20333}),
      icon('plate', 20333, GOLD),
      icon('cross', 21500, RED, {size: 420}),
    ],
  },
  // 7. "Abang kena ambil supplement magnesium daripada VTEAY ni."  (full B-roll)
  {startMs: 22400, endMs: 26000, theme: 'teal', video: 'full', src: PRODUCT_CLIP, srcStartMs: 0},
  // 8. "Dalam ni ada 120 softgels."  (softgels in the palm + counter)
  {
    startMs: 26000, endMs: 28400, theme: 'teal', video: 'card',
    card: {x: 330, y: CY, w: 440, h: 700}, src: PRODUCT_CLIP, srcStartMs: 5000,
    items: [{type: 'counter', x: 800, y: CY, from: 0, to: 120, atMs: 26667, durMs: 700, size: 340, color: GOLD}],
  },
  // 9. "Sehari ambil 2 softgels."
  {
    startMs: 28400, endMs: 30067, theme: 'teal', video: 'none',
    items: [
      {type: 'icon', sticker: true, name: 'capsule', x: 250, y: CY, size: 280, atMs: 28450, color: AQUA},
      {type: 'icon', sticker: true, name: 'capsule', x: 830, y: CY, size: 280, atMs: 28450, color: AQUA},
      {type: 'counter', x: CX, y: CY, from: 0, to: 2, atMs: 28850, durMs: 280, size: 340, color: GOLD},
    ],
  },
  // 10. "Satu botol tahan 2 bulan."
  {
    startMs: 30067, endMs: 31800, theme: 'green', video: 'none',
    items: [
      {type: 'icon', sticker: true, name: 'calendar', x: CX, y: 560, size: 380, atMs: 30100, color: GREEN},
      {type: 'counter', x: CX, y: 1020, from: 0, to: 2, atMs: 30700, durMs: 280, size: 260, color: GOLD},
    ],
  },
  // 11. "InsyaAllah, kortisol tu bolehlah abang kawal sendiri. Dia taklah spiking."
  {
    startMs: 31800, endMs: 36200, theme: 'green', lab: true, video: 'none',
    items: [icon('brain', 31850, GREEN, {endMs: 32700}), icon('gaugeLow', 32700, GREEN)],
  },
  // 12. CTA: "Tapi harga promosi dekat beg kuning ni ... kalau korang tak klik sekarang, kortisol korang tinggi!"
  {
    startMs: 36200, endMs: 44000, theme: 'amber', video: 'card',
    card: {x: CX, y: 640, w: 560, h: 760}, src: PRODUCT_CLIP, srcStartMs: 3000,
    items: [
      {type: 'icon', sticker: true, name: 'bag', x: CX, y: 1130, size: 210, atMs: 37600, endMs: 41567, color: YELLOW},
      {type: 'icon', sticker: true, name: 'gaugeHigh', x: CX, y: 1130, size: 230, atMs: 41567, color: RED},
    ],
  },
];

// SFX: whoosh on scene changes, sparkle on icons, impact on the soda pop, click on counters, ding on the bag.
const sfx: SfxCue[] = [{sfx: 'riser', atMs: 0, volume: 0.22}];
scenes.forEach((s, i) => {
  if (i > 0) sfx.push({sfx: 'whoosh', atMs: Math.max(0, s.startMs - 120), volume: 0.35});
  (s.items ?? []).forEach((it) => {
    if (it.type === 'icon') sfx.push({sfx: it.name === 'gaugeHigh' ? 'pop' : 'sparkle', atMs: it.atMs, volume: it.name === 'gaugeHigh' ? 0.4 : 0.18});
    if (it.type === 'icon' && it.name === 'sodaJet') sfx.push({sfx: 'impact', atMs: it.atMs, volume: 0.5});
    if (it.type === 'counter') sfx.push({sfx: 'click', atMs: it.atMs, volume: 0.35});
    if (it.type === 'icon' && it.name === 'bag') sfx.push({sfx: 'ding', atMs: it.atMs + 200, volume: 0.45});
  });
});

export const MAGNESIUM_HAZIQ_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 3,
  handle: '@sifu_pat4',
  keywords: [
    'haziq!', 'kortisol', 'kortisol.', 'tinggi!', 'hamster,', 'fokus,', 'bagus', 'magnesium!', 'makanan.', 'vteay',
    '120', '2', 'bulan.', 'insyaallah,', 'spiking.', 'promosi', 'beg', 'kuning',
  ],
  disclaimer:
    'Visual hanya ilustrasi. Produk ini makanan tambahan, bukan ubat. Keputusan setiap individu berbeza.',
};
