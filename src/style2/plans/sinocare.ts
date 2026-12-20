import type {SfxCue} from '../../types';
import type {S2Scene, Style2Plan} from '../types';

/**
 * STYLE 2 plan: Sinocare Multi-function M101 (skrip/sinocare-m101.md).
 *
 * Timings match the Rizq Khalid voice-over take 1 at 1.2x
 * (public/vo/sinocare-rizq-take1-1.2x.mp3, captions in public/vo/sinocare-rizq-take1-1.2x.json).
 * Render with: npm run render:sinocare  (composition "SinocareStyle2").
 */
/** 8s B-roll, top view: open kit (0–2s), strip bottle picked up (2–4s), meter in hand (5s), reading on screen (6–8s). */
const PRODUCT_CLIP = 'broll/sinocare-product.mp4';
const BOX_PHOTO = 'broll/sinocare-box.jpg';
const GOLD = '#FFD26A';
const GREEN = '#7CFF6B';
const RED = '#FF4D6D';
const YELLOW = '#FFD21E';

const scenes: S2Scene[] = [
  // 1. HOOK: "Mak ayah korang, bila kali terakhir check gula, asid urik dengan kolesterol?"
  {
    startMs: 0,
    endMs: 4050,
    theme: 'rust',
    video: 'none',
    items: [
      {type: 'pill', text: 'Bila last check?', x: 540, y: 330, atMs: 0, color: RED, size: 46},
      {type: 'image', src: 'hook/sinocare-1.png', x: 540, y: 740, w: 780, h: 520, atMs: 0, tilt: -2},
      {type: 'pill', text: 'Gula?', x: 230, y: 1110, atMs: 2070, color: GOLD, size: 34},
      {type: 'pill', text: 'Asid urik?', x: 540, y: 1110, atMs: 2600, color: GOLD, size: 34},
      {type: 'pill', text: 'Kolesterol?', x: 850, y: 1110, atMs: 3270, color: GOLD, size: 34},
    ],
  },
  // 2. "Ramai tunggu sampai badan rasa tak sedap, baru nak check."
  {
    startMs: 4050,
    endMs: 6980,
    theme: 'ember',
    video: 'none',
    items: [
      {type: 'icon', name: 'tired', x: 540, y: 600, size: 290, atMs: 4130},
      {type: 'icon', name: 'warning', x: 820, y: 420, size: 130, atMs: 6530, color: RED},
      {type: 'pill', text: 'Tunggu badan tak sedap', x: 540, y: 960, atMs: 5070},
    ],
  },
  // 3. "Lepas tu kena pergi klinik, beratur, tunggu giliran."
  {
    startMs: 6980,
    endMs: 10300,
    theme: 'rust', lab: true,
    video: 'none',
    items: [
      {type: 'icon', name: 'building', x: 320, y: 620, size: 230, atMs: 7870, label: 'Klinik'},
      {type: 'pill', text: 'Beratur lama', x: 540, y: 1000, atMs: 8470, color: RED},
      {type: 'icon', name: 'clock', x: 760, y: 620, size: 220, atMs: 9200, label: 'Tunggu giliran', color: GOLD},
    ],
  },
  // 4. "Sebab tu sekarang ramai simpan alat ni dekat rumah."
  {
    startMs: 10300,
    endMs: 12700,
    theme: 'mint',
    video: 'none',
    items: [
      {type: 'icon', name: 'house', x: 540, y: 600, size: 290, atMs: 10380, color: GREEN},
      {type: 'pill', text: 'Simpan dekat rumah', x: 540, y: 960, atMs: 11600, color: GOLD},
    ],
  },
  // 5. PRODUCT HERO (B-roll full screen): "Sinocare Multi-function M101."
  {
    startMs: 12700,
    endMs: 15300,
    theme: 'velto',
    video: 'full',
    src: PRODUCT_CLIP,
    srcStartMs: 0,
    items: [
      {type: 'pill', text: 'Sinocare M101', x: 540, y: 380, atMs: 13000, color: GREEN, size: 56},
    ],
  },
  // 6. "Satu mesin, boleh check tiga benda. Gula dalam darah, asid urik dan kolesterol."
  {
    startMs: 15300,
    endMs: 19650,
    theme: 'velto', lab: true,
    video: 'none',
    items: [
      {type: 'pill', text: '3 in 1', x: 540, y: 400, atMs: 16400, color: GOLD, size: 64},
      {type: 'icon', name: 'drop', x: 240, y: 700, size: 190, atMs: 17200, label: 'Gula', color: RED},
      {type: 'icon', name: 'bone', x: 540, y: 700, size: 190, atMs: 18230, label: 'Asid urik'},
      {type: 'icon', name: 'heart', x: 840, y: 700, size: 190, atMs: 19000, label: 'Kolesterol', color: RED},
    ],
  },
  // 7. "Tak payah setting kod. Masukkan strip, mesin kenal sendiri strip mana satu."  (strips in a card)
  {
    startMs: 19650,
    endMs: 23420,
    theme: 'mint',
    video: 'card',
    card: {x: 320, y: 640, w: 400, h: 600},
    src: PRODUCT_CLIP,
    srcStartMs: 1800,
    items: [
      {type: 'pill', text: 'No coding', x: 770, y: 400, atMs: 20330, color: GOLD, size: 46},
      {type: 'icon', name: 'check', x: 770, y: 650, size: 160, atMs: 21930, color: GREEN},
      {type: 'pill', text: 'Auto kenal strip', x: 770, y: 900, atMs: 21930},
    ],
  },
  // 8. "Cucuk sikit hujung jari, tunggu sekejap, bacaan keluar dekat skrin."  (meter + reading in the card)
  {
    startMs: 23420,
    endMs: 26900,
    theme: 'velto',
    video: 'card',
    card: {x: 320, y: 640, w: 400, h: 600},
    src: PRODUCT_CLIP,
    srcStartMs: 4600,
    items: [
      {type: 'icon', name: 'drop', x: 770, y: 450, size: 130, atMs: 24200, label: 'Hujung jari', color: RED},
      {type: 'pill', text: 'Tunggu sekejap', x: 770, y: 720, atMs: 24700},
      {type: 'pill', text: 'Bacaan di skrin', x: 770, y: 860, atMs: 25470, color: GOLD},
    ],
  },
  // 9. "Dalam kotak dah ada strip percuma untuk ketiga-tiga ujian. Ada ISO, dengan waranti lima tahun."  (box photo)
  {
    startMs: 26900,
    endMs: 32150,
    theme: 'mint',
    video: 'none',
    items: [
      {type: 'image', src: BOX_PHOTO, x: 320, y: 660, w: 420, h: 600, atMs: 26930, tilt: -2},
      {type: 'pill', text: 'Strip percuma', x: 770, y: 400, atMs: 27770, color: GOLD},
      {type: 'icon', name: 'shield', x: 770, y: 630, size: 160, atMs: 30000, label: 'ISO', color: GREEN},
      {type: 'counter', x: 770, y: 920, from: 0, to: 5, atMs: 30870, durMs: 500, caption: 'TAHUN'},
      {type: 'pill', text: 'Waranti', x: 770, y: 1090, atMs: 30870, color: GOLD},
    ],
  },
  // 10. "Senang nak pantau dekat rumah, lagi-lagi untuk mak ayah... Bacaan tu boleh tunjuk dekat doktor..."
  {
    startMs: 32150,
    endMs: 38550,
    theme: 'velto',
    video: 'none',
    items: [
      {type: 'icon', name: 'house', x: 330, y: 600, size: 220, atMs: 33130, label: 'Pantau di rumah', color: GREEN},
      {type: 'pill', text: 'Untuk mak ayah', x: 540, y: 380, atMs: 34330, color: GOLD},
      {type: 'icon', name: 'chat', x: 750, y: 600, size: 220, atMs: 37030, label: 'Tunjuk doktor'},
    ],
  },
  // 11. CTA: "Nak senang pantau kesihatan family dekat rumah, klik beg kuning dekat bawah ni."
  {
    startMs: 38550,
    endMs: 43200,
    theme: 'mint',
    video: 'card',
    card: {x: 760, y: 560, w: 400, h: 600},
    src: PRODUCT_CLIP,
    srcStartMs: 4800,
    items: [
      {type: 'pill', text: 'Pantau kesihatan family', x: 540, y: 1000, atMs: 39400, size: 36},
      {type: 'icon', name: 'bag', x: 290, y: 470, size: 210, atMs: 40700, color: YELLOW},
      {type: 'pill', text: 'Klik beg kuning', x: 290, y: 740, atMs: 40930, color: YELLOW, size: 38},
      {type: 'icon', name: 'arrowDown', x: 290, y: 870, size: 100, atMs: 41200, color: YELLOW},
    ],
  },
];

// SFX: whoosh on every scene change, pop on labels, sparkle on icons, ding on the CTA.
const sfx: SfxCue[] = [{sfx: 'riser', atMs: 0, volume: 0.22}];
scenes.forEach((s, i) => {
  if (i > 0) sfx.push({sfx: 'whoosh', atMs: Math.max(0, s.startMs - 120), volume: 0.35});
  (s.items ?? []).forEach((it) => {
    if (it.type === 'pill') sfx.push({sfx: 'pop', atMs: it.atMs, volume: 0.4});
    if (it.type === 'image' && it.atMs > 0) sfx.push({sfx: 'whoosh', atMs: it.atMs, volume: 0.3});
    if (it.type === 'icon') sfx.push({sfx: 'sparkle', atMs: it.atMs, volume: 0.18});
    if (it.type === 'counter') sfx.push({sfx: 'riser', atMs: it.atMs, volume: 0.25});
    if (it.type === 'icon' && it.name === 'bag') sfx.push({sfx: 'ding', atMs: it.atMs + 200, volume: 0.45});
  });
});

export const SINOCARE_PLAN: Partial<Style2Plan> = {
  scenes,
  sfx,
  wordsPerPage: 3,
  handle: '@sifu_pat4',
  keywords: [
    'gula', 'gula,', 'asid', 'urik', 'kolesterol?', 'kolesterol.', 'klinik,', 'beratur,', 'rumah.', 'rumah,',
    'sinocare', 'm101.', 'tiga', 'kod.', 'strip', 'strip,', 'jari,', 'skrin.', 'percuma', 'iso,', '5', 'tahun.',
    'doktor', 'family', 'beg', 'kuning',
  ],
  disclaimer: 'Visual hanya ilustrasi. Alat ini untuk pemantauan sendiri, bukan pengganti nasihat dan diagnosis doktor.',
};
