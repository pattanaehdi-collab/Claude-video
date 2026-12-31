import type {SfxCue} from '../../types';
import type {S2Item, S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: Pentavite Collagen, symptom -> ingredient (skrip/pentavite-kendur-style2.md).
 *
 * Timings match the Aisyah voice-over at 1.2x (public/vo/pk-aisyah-1.2x.mp3, captions public/vo/pk-aisyah-1.2x.json).
 * Render with: npm run render:pentavite-kendur  (composition "PentaviteKendurStyle2").
 * Cartoon symptom pictures (public/hook/pk-*.png, woman in red hijab, fully covered), then neon labelled bottles on the ingredient.
 */
const CLIP = 'broll/pentavite-product.mp4';
const CX = 540;
const CY = 740;
const ICON = 620;
const RED = '#FF4D6D';
const GOLD = '#FFD26A';
const YELLOW = '#FFD21E';
const KOLAGEN = '#FF8FD1';
const DELIMA = '#FF4D6D';
const OREN = '#FF9F45';
const RASBERI = '#E040FB';

const IMG_W = 980;
const IMG_H = 653;
const st = (name: string, atMs: number, extra: Partial<S2Item> = {}): S2Item =>
  ({type: 'icon', name, x: CX, y: CY, size: ICON, atMs, color: KOLAGEN, ...extra}) as S2Item;
const neonBottle = (text: string, color: string, atMs: number, x = CX, y = CY, size = ICON): S2Item =>
  ({type: 'icon', name: 'bottle', text, color, atMs, x, y, size}) as S2Item;
/** symptom picture until the ingredient is named, then the neon labelled bottle */
const hook = (img: string, startMs: number, botAtMs: number, text: string, color: string): S2Item[] => [
  {type: 'image', src: `hook/${img}.png`, x: CX, y: CY, w: IMG_W, h: IMG_H, atMs: startMs, endMs: botAtMs, tilt: -2} as S2Item,
  neonBottle(text, color, botAtMs),
];

const scenes: S2Scene[] = [
  // 1. "Kalau lepas buka bra, buah dada korang kendur sampai nak jatuh, korang perlukan kolagen."
  {startMs: 0, endMs: 5100, theme: 'red', video: 'none', items: [
    {type: 'image', src: 'hook/pk-bra.png', x: CX, y: CY, w: IMG_W, h: IMG_H, atMs: 0, endMs: 1333, tilt: -2} as S2Item,
    ...hook('pk-sisi', 1333, 4367, 'KOLAGEN', KOLAGEN),
  ]},
  // 2. "Kalau tengok cermin, garis halus makin banyak, korang perlukan ekstrak delima."
  {startMs: 5100, endMs: 9700, theme: 'purple', video: 'none', items: hook('pk-cermin', 5120, 8667, 'DELIMA', DELIMA)},
  // 3. "Kalau muka nampak kusam, tak berseri, korang perlukan blood orange."
  {startMs: 9700, endMs: 13650, theme: 'ember', video: 'none', items: hook('pk-kusam', 9720, 12833, 'BLOOD ORANGE', OREN)},
  // 4. "Kalau nak bangun solat, lutut bunyi krat krup, korang perlukan kolagen ikan."
  {startMs: 13650, endMs: 18150, theme: 'rust', video: 'none', items: hook('pk-lutut', 13670, 17200, 'KOLAGEN', KOLAGEN)},
  // 5. "Tak payah cari asing-asing."  (three bottles, crossed out)
  {
    startMs: 18150, endMs: 19800, theme: 'ember', video: 'none',
    items: [
      neonBottle('KOLAGEN', KOLAGEN, 18170, 290, 560, 340),
      neonBottle('DELIMA', DELIMA, 18320, 790, 560, 340),
      neonBottle('BLOOD ORANGE', OREN, 18470, CX, 960, 340),
      st('cross', 19000, {size: 520, color: RED}),
    ],
  },
  // 6. "Pentavite Collagen ni dah ada semua sekali."  (b-roll card)
  {startMs: 19800, endMs: 22250, theme: 'purple', video: 'card', card: {x: CX, y: 700, w: 560, h: 900}, src: CLIP, srcStartMs: 0},
  // 7. "Sebiji ada 900 mg fish collagen peptide, ekstrak delima dari Sepanyol, blood orange dengan serbuk rasberi."
  {
    startMs: 22250, endMs: 29200, theme: 'purple', video: 'card',
    card: {x: CX, y: 560, w: 480, h: 680}, src: CLIP, srcStartMs: 9000,
    items: [
      neonBottle('KOLAGEN', KOLAGEN, 24267, 165, 1160, 220),
      neonBottle('DELIMA', DELIMA, 25533, 415, 1160, 220),
      neonBottle('BLOOD ORANGE', OREN, 27200, 665, 1160, 220),
      neonBottle('RASBERI', RASBERI, 28067, 915, 1160, 220),
    ],
  },
  // 8. "Kunyah je, rasa masam manis, tak pahit langsung."  (full B-roll)
  {startMs: 29200, endMs: 32250, theme: 'purple', video: 'full', src: CLIP, srcStartMs: 3500},
  // 9. "Sehari sebiji lepas makan."
  {
    startMs: 32250, endMs: 33950, theme: 'purple', video: 'card',
    card: {x: 330, y: CY, w: 440, h: 700}, src: CLIP, srcStartMs: 6000,
    items: [{type: 'counter', x: 800, y: CY, from: 0, to: 1, atMs: 32733, durMs: 200, size: 340, color: GOLD}],
  },
  // 10. CTA: "Nak try, tekan beg kuning kat bawah."
  {
    startMs: 33950, endMs: 36600, theme: 'amber', video: 'card',
    card: {x: CX, y: 640, w: 560, h: 760}, src: CLIP, srcStartMs: 10500,
    items: [st('bag', 35000, {y: 1130, size: 220, color: YELLOW})],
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

export const PENTAVITE_KENDUR_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 3,
  handle: '@sifu_pat4',
  keywords: [
    'kolagen.', 'kolagen', 'delima.', 'delima', 'blood', 'orange.', 'orange', 'ikan.', 'kendur', 'jatuh,', 'banyak,', 'berseri,',
    'krup,', 'asing-asing.', 'pentavite', 'collagen', '900', 'rasberi.', 'manis,', 'sebiji', 'beg', 'kuning',
  ],
  disclaimer: 'Suplemen, bukan ubat. Kalau alah ikan, mengandung atau ada masalah kesihatan, tanya doktor dulu.',
};
