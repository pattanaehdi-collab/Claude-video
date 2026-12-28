import React from 'react';
import {fontFamily} from '../fonts';

/**
 * Sticker-style icons: flat filled shapes, a dark outline and a thick white
 * "die-cut" border with a drop shadow, like a WhatsApp sticker.
 * Shapes live on a 100x100 grid (they may poke outside it).
 */
type Shape = {
  d?: string;
  circle?: [number, number, number];
  text?: string;
  x?: number;
  y?: number;
  size?: number;
  fill?: string;
  /** outline colour; 'none' for no outline */
  stroke?: string;
  sw?: number;
  /** leave this shape out of the white border */
  noBorder?: boolean;
  /** take the icon's colour instead of fill */
  tint?: boolean;
  /** placement: translate then scale (outline widths stay the same on screen) */
  dx?: number;
  dy?: number;
  k?: number;
};

const INK = '#2B1030';
const W = '#FFFFFF';
const PINK = '#FF8FB8';
const PINK_DK = '#D9558A';
const RED = '#FF4D6D';
const YEL = '#FFD21E';
const AQUA = '#7CE0FF';
const BLUE = '#3BA9FF';
const GREEN = '#7CFF6B';
const PURPLE = '#6B2BD9';

const BRAIN =
  'M50 18 C42 10 26 12 24 26 C12 28 8 42 16 50 C8 58 12 74 26 74 C28 86 44 90 50 80 C56 90 72 86 74 74 C88 74 92 58 84 50 C92 42 88 28 76 26 C74 12 58 10 50 18 Z';
const BRAIN_LINES: Shape[] = [
  {d: 'M50 20 L50 78', fill: 'none', sw: 2.4, noBorder: true},
  {d: 'M30 40 C36 40 40 44 40 50 M70 40 C64 40 60 44 60 50 M30 62 C36 62 40 58 40 54 M70 62 C64 62 60 58 60 54', fill: 'none', stroke: PINK_DK, sw: 2.6, noBorder: true},
];
const bubble = (x: number, y: number, r: number, fill: string, t = '?'): Shape[] => [
  {circle: [x, y, r], fill},
  {text: t, x, y: y + r * 0.42, size: r * 1.25, fill: INK},
];
const star = (x: number, y: number, r: number, fill = YEL): Shape => ({
  d: `M${x} ${y - r} L${x + r * 0.3} ${y - r * 0.3} L${x + r} ${y} L${x + r * 0.3} ${y + r * 0.3} L${x} ${y + r} L${x - r * 0.3} ${y + r * 0.3} L${x - r} ${y} L${x - r * 0.3} ${y - r * 0.3} Z`,
  fill,
});
const BOTTLE_BODY = 'M40 30 L40 24 L60 24 L60 30 C70 36 72 44 72 52 L72 88 C72 92 70 94 66 94 L34 94 C30 94 28 92 28 88 L28 52 C28 44 30 36 40 30 Z';
const bottleInside: Shape[] = [
  {d: 'M30 62 L70 62 L70 88 C70 91 68 92 66 92 L34 92 C32 92 30 91 30 88 Z', fill: BLUE, stroke: 'none', noBorder: true},
  {d: 'M30 46 L70 46 L70 58 L30 58 Z', fill: YEL, sw: 2, noBorder: true},
  {circle: [42, 76, 3], fill: W, stroke: 'none', noBorder: true},
  {circle: [56, 70, 2.2], fill: W, stroke: 'none', noBorder: true},
  {circle: [52, 84, 2.6], fill: W, stroke: 'none', noBorder: true},
];
const GAUGE: Shape[] = [
  {d: 'M50 70 L10 70 A40 40 0 0 1 30 35.4 Z', fill: GREEN},
  {d: 'M50 70 L30 35.4 A40 40 0 0 1 70 35.4 Z', fill: YEL},
  {d: 'M50 70 L70 35.4 A40 40 0 0 1 90 70 Z', fill: RED},
  {d: 'M28 70 A22 22 0 0 1 72 70 Z', fill: INK, stroke: 'none', noBorder: true},
  {d: 'M6 70 L94 70 L94 80 L6 80 Z', fill: INK},
];

const place = (shapes: Shape[], dx: number, dy: number, k: number): Shape[] => shapes.map((x) => ({...x, dx, dy, k}));
const SKIN = '#F2C29B';
const SHIRT = '#FF8A3D';
/** a young man, head and shoulders, right arm raised to hold something at about (74, 60) */
const MAN: Shape[] = [
  {d: 'M6 100 C6 80 18 70 36 70 C54 70 66 80 66 100 Z', fill: SHIRT},
  {d: 'M30 58 L42 58 L42 72 L30 72 Z', fill: SKIN},
  {circle: [18, 44, 4.5], fill: SKIN},
  {circle: [54, 44, 4.5], fill: SKIN},
  {circle: [36, 42, 18], fill: SKIN},
  {d: 'M18 41 C15 22 30 17 38 19 C49 17 59 26 54 41 C50 32 44 30 38 32 C30 28 22 32 18 41 Z', fill: INK},
  {d: 'M26 37 L33 35.5 M40 35.5 L47 37', fill: 'none', sw: 2.4, noBorder: true},
  {circle: [30, 44, 2.4], fill: INK, stroke: 'none', noBorder: true},
  {circle: [43, 44, 2.4], fill: INK, stroke: 'none', noBorder: true},
  {circle: [25, 50, 3], fill: '#FF9BB8', stroke: 'none', noBorder: true},
  {circle: [48, 50, 3], fill: '#FF9BB8', stroke: 'none', noBorder: true},
  {d: 'M29 51 C33 58 41 58 45 51 Z', fill: W, sw: 2, noBorder: true},
  {d: 'M48 77 C58 76 66 70 69 62 L80 64 C76 77 66 86 52 89 Z', fill: SHIRT},
];
const HAND: Shape[] = [
  {d: 'M65 55 C65 50 83 50 83 55 L83 64 C83 68 65 68 65 64 Z', fill: SKIN},
  {d: 'M65 58.5 L83 58.5 M65 62 L83 62', fill: 'none', sw: 1.6, noBorder: true},
];
const BOTTLE_AT = (shapes: Shape[]) => place(shapes, 54, 22, 0.46);

export const STICKERS: Record<string, Shape[]> = {
  soda: [{d: BOTTLE_BODY, fill: AQUA}, ...bottleInside, {d: 'M37 14 L63 14 L63 25 L37 25 Z', fill: RED}],
  sodaOpen: [{d: BOTTLE_BODY, fill: AQUA}, ...bottleInside],
  sodaJet: [
    {d: 'M46 24 C43 12 45 2 50 -6 C55 2 57 12 54 24 Z', fill: '#BFF3FF'},
    {d: 'M43 26 C32 16 18 12 4 16 C16 22 30 26 41 30 Z', fill: '#BFF3FF'},
    {d: 'M57 26 C68 16 82 12 96 16 C84 22 70 26 59 30 Z', fill: '#BFF3FF'},
    {circle: [20, 2, 4], fill: '#BFF3FF'},
    {circle: [82, 0, 3.4], fill: '#BFF3FF'},
    {circle: [6, 30, 3], fill: '#BFF3FF'},
    {circle: [94, 32, 3.6], fill: '#BFF3FF'},
    {circle: [34, -6, 2.8], fill: '#BFF3FF'},
    {d: 'M70 -10 L84 -4 L79 6 L65 0 Z', fill: RED},
  ],
  manSoda: [] as Shape[],
  manSodaOpen: [] as Shape[],
  hamster: [
    {circle: [28, 30, 11], fill: '#F4B26B'},
    {circle: [72, 30, 11], fill: '#F4B26B'},
    {circle: [28, 30, 5.5], fill: '#FF9BB8', stroke: 'none', noBorder: true},
    {circle: [72, 30, 5.5], fill: '#FF9BB8', stroke: 'none', noBorder: true},
    {d: 'M18 58 C18 34 34 24 50 24 C66 24 82 34 82 58 C82 80 66 90 50 90 C34 90 18 80 18 58 Z', fill: '#F4B26B'},
    {d: 'M32 68 C32 56 68 56 68 68 C68 80 32 80 32 68 Z', fill: '#FFF1DE', stroke: 'none', noBorder: true},
    {circle: [25, 66, 6], fill: '#FF9BB8', stroke: 'none', noBorder: true},
    {circle: [75, 66, 6], fill: '#FF9BB8', stroke: 'none', noBorder: true},
    {circle: [38, 50, 5], fill: INK, stroke: 'none', noBorder: true},
    {circle: [62, 50, 5], fill: INK, stroke: 'none', noBorder: true},
    {circle: [39.6, 48.4, 1.7], fill: W, stroke: 'none', noBorder: true},
    {circle: [63.6, 48.4, 1.7], fill: W, stroke: 'none', noBorder: true},
    {d: 'M46 60 L54 60 L50 64 Z', fill: '#FF6F9C', sw: 1.6, noBorder: true},
    {d: 'M50 64 L50 67 M43 67 C46 70 50 69 50 67 C50 69 54 70 57 67', fill: 'none', sw: 1.8, noBorder: true},
    {d: 'M46.5 68.5 L53.5 68.5 L53.5 75 L46.5 75 Z', fill: W, sw: 1.6, noBorder: true},
  ],
  brain: [{d: BRAIN, fill: PINK}, ...BRAIN_LINES, star(14, 16, 8), star(88, 22, 6), star(86, 86, 5)],
  brainFog: [
    {d: BRAIN, fill: PINK},
    ...BRAIN_LINES,
    {d: 'M50 50 C50 45 57 45 57 50 C57 57 43 57 43 50 C43 39 64 39 64 50 C64 64 36 64 36 50', fill: 'none', stroke: PURPLE, sw: 3.4, noBorder: true},
    ...bubble(86, 14, 10, YEL),
    ...bubble(14, 18, 8, AQUA),
  ],
  brainCrack: [
    {d: BRAIN, fill: '#B9A2B0'},
    {d: 'M30 40 C36 40 40 44 40 50 M70 40 C64 40 60 44 60 50', fill: 'none', stroke: '#8C7684', sw: 2.6, noBorder: true},
    {d: 'M47 14 L55 32 L43 48 L57 64 L47 84', fill: 'none', sw: 3.4, noBorder: true},
    {d: 'M24 82 C24 82 19 90 24 93 C29 90 24 82 24 82 Z', fill: AQUA},
    {d: 'M76 82 C76 82 71 90 76 93 C81 90 76 82 76 82 Z', fill: AQUA},
  ],
  gaugeHigh: [...GAUGE, {d: 'M46.5 67 L84 50 L53.5 73 Z', fill: W}, {circle: [50, 70, 6], fill: W}],
  gaugeLow: [...GAUGE, {d: 'M53.5 67 L16 50 L46.5 73 Z', fill: W}, {circle: [50, 70, 6], fill: W}],
  capsule: [
    {d: 'M38 38 L48 28 C56 20 70 16 78 24 C86 32 82 46 74 52 L62 62 Z', fill: AQUA},
    {d: 'M38 38 L28 48 C20 54 14 66 24 76 C34 86 46 80 54 72 L62 62 Z', fill: W},
    {d: 'M56 28 C62 24 70 24 74 28', fill: 'none', stroke: W, sw: 3, noBorder: true},
  ],
  plate: [
    {d: 'M6 24 L12 24 L12 40 C12 44 11 46 10.5 46 L10.5 88 L7.5 88 L7.5 46 C7 46 6 44 6 40 Z', fill: '#C9D3DD'},
    {d: 'M90 22 C82 30 82 48 89 52 L89 88 L93 88 L93 22 Z', fill: '#C9D3DD'},
    {circle: [50, 56, 32], fill: W},
    {circle: [50, 56, 21], fill: '#EAF6FF', sw: 1.6},
    {d: 'M38 58 C34 48 46 42 52 46 C60 42 66 52 60 60 C58 68 42 68 38 58 Z', fill: W, sw: 1.8, noBorder: true},
    {circle: [50, 55, 6], fill: YEL, sw: 1.6, noBorder: true},
  ],
  cross: [{d: 'M20 30 L30 20 L50 40 L70 20 L80 30 L60 50 L80 70 L70 80 L50 60 L30 80 L20 70 L40 50 Z', fill: RED}],
  calendar: [
    {d: 'M14 22 L86 22 L86 90 L14 90 Z', fill: W},
    {d: 'M14 22 L86 22 L86 40 L14 40 Z', fill: RED, noBorder: true},
    {d: 'M30 12 L36 12 L36 30 L30 30 Z M64 12 L70 12 L70 30 L64 30 Z', fill: '#C9D3DD', noBorder: true},
  ],
  bag: [
    {d: 'M36 36 C36 12 64 12 64 36', fill: 'none', sw: 7},
    {d: 'M18 36 L82 36 L76 90 L24 90 Z', fill: YEL},
    {d: 'M36 36 C36 14 64 14 64 36', fill: 'none', stroke: '#E0A800', sw: 4, noBorder: true},
  ],
};

STICKERS.manSoda = [...MAN, ...BOTTLE_AT(STICKERS.soda), ...HAND];
STICKERS.manSodaOpen = [...MAN, ...BOTTLE_AT(STICKERS.sodaOpen), ...HAND, ...place(STICKERS.sodaJet, 42, 16, 0.7)];

STICKERS.toilet = [
  {d: 'M58 30 L88 30 L88 54 L58 54 Z', fill: W},
  {d: 'M12 54 L88 54 C88 70 76 78 64 80 L68 94 L32 94 L36 80 C22 76 12 68 12 54 Z', fill: W},
  {d: 'M12 52 L88 52 L88 60 L12 60 Z', fill: AQUA},
  {circle: [28, 24, 18], fill: YEL},
  {d: 'M28 24 L28 12 M28 24 L38 24', fill: 'none', sw: 3.2, noBorder: true},
  {circle: [28, 24, 2.4], fill: INK, stroke: 'none', noBorder: true},
];
const ICE = '#BFE9FF';
const ICE_DK = '#6CB8E6';
const HAND_SH: Shape[] = [
  {d: 'M28 94 L28 58 C28 51 37 51 37 58 L37 30 C37 23 46 23 46 30 L46 24 C46 17 55 17 55 24 L55 28 C55 21 64 21 64 28 L64 36 C64 29 73 29 73 36 L73 74 C73 86 64 94 52 94 Z', fill: ICE},
  {d: 'M37 60 L37 68 M46 58 L46 68 M55 58 L55 68 M64 60 L64 68', fill: 'none', stroke: ICE_DK, sw: 2, noBorder: true},
];
/** a cold hand and a cold foot with a snowflake */
STICKERS.coldHand = [
  ...place(HAND_SH, -8, 36, 0.62),
  {d: 'M66 94 C56 94 52 82 54 68 C56 54 58 46 68 44 C80 42 88 52 88 66 C88 82 80 94 66 94 Z', fill: ICE},
  {circle: [60, 38, 4], fill: ICE},
  {circle: [68, 34, 4.6], fill: ICE},
  {circle: [76, 35, 4], fill: ICE},
  {circle: [83, 39, 3.5], fill: ICE},
  {circle: [88, 45, 3], fill: ICE},
  {d: 'M62 72 L70 66 M66 82 L76 76', fill: 'none', stroke: ICE_DK, sw: 2, noBorder: true},
  {d: 'M46 0 L46 28 M34 7 L58 21 M34 21 L58 7', fill: 'none', stroke: BLUE, sw: 4.5},
  {d: 'M42 3 L46 7 L50 3 M42 25 L46 21 L50 25', fill: 'none', stroke: BLUE, sw: 2.6, noBorder: true},
];
STICKERS.batteryLow = [
  {d: 'M10 34 L80 34 L80 78 L10 78 Z', fill: W},
  {d: 'M80 46 L90 46 L90 66 L80 66 Z', fill: W},
  {d: 'M16 40 L30 40 L30 72 L16 72 Z', fill: RED, stroke: 'none', noBorder: true},
  {text: 'Z', x: 76, y: 24, size: 20, fill: W},
  {text: 'Z', x: 92, y: 10, size: 14, fill: W},
  {d: 'M60 46 C60 46 54 56 60 60 C66 56 60 46 60 46 Z', fill: AQUA, sw: 2, noBorder: true},
];
/** bent leg seen from the side, the knee glowing red with pain */
STICKERS.kneePain = [
  {d: 'M4 30 L58 30 C72 30 78 40 78 52 L78 96 L54 96 L54 58 L4 58 Z', fill: SKIN},
  {d: 'M4 28 L30 28 L30 60 L4 60 Z', fill: BLUE},
  {circle: [66, 44, 15], fill: RED, sw: 2.4, noBorder: true},
  {circle: [66, 44, 7], fill: YEL, stroke: 'none', noBorder: true},
  {d: 'M84 22 L94 12 M88 42 L100 42 M84 62 L94 70', fill: 'none', stroke: RED, sw: 4},
  {d: 'M60 74 L60 86 M70 74 L70 86', fill: 'none', stroke: '#D9A07A', sw: 2, noBorder: true},
];
STICKERS.heartFlow = [
  {d: 'M50 90 C20 68 8 50 14 33 C20 16 42 14 50 30 C58 14 80 16 86 33 C92 50 80 68 50 90 Z', fill: RED},
  {d: 'M50 32 L50 52 L38 64 M50 52 L62 64 M38 64 L32 72 M62 64 L68 72', fill: 'none', stroke: '#B5172F', sw: 3, noBorder: true},
  {d: 'M24 34 C26 26 32 24 36 26', fill: 'none', stroke: W, sw: 3, noBorder: true},
  ...bubble(86, 14, 11, YEL, '!'),
];
STICKERS.money = [
  {d: 'M20 22 L52 10 L58 28 L26 40 Z', fill: '#7BD88F'},
  {circle: [39, 25, 5], fill: '#3FAE5A', stroke: 'none', noBorder: true},
  {d: 'M54 24 L86 20 L88 38 L56 42 Z', fill: '#7BD88F'},
  {circle: [71, 31, 5], fill: '#3FAE5A', stroke: 'none', noBorder: true},
  {d: 'M12 42 L82 42 L82 90 L12 90 Z', fill: '#A86F3A'},
  {d: 'M58 56 L90 56 L90 76 L58 76 Z', fill: '#C98A4B'},
  {circle: [70, 66, 4], fill: YEL},
  {d: 'M30 62 L40 72 M40 62 L30 72', fill: 'none', stroke: '#FFE3C4', sw: 3, noBorder: true},
];
STICKERS.suppBottle = [
  {d: 'M28 6 L72 6 L72 24 L28 24 Z', fill: W},
  {d: 'M32 24 L68 24 L68 30 C76 34 82 40 82 48 L82 90 C82 94 79 96 75 96 L25 96 C21 96 18 94 18 90 L18 48 C18 40 24 34 32 30 Z', fill: '#FF9A2E', tint: true},
  {d: 'M18 48 L82 48 L82 84 L18 84 Z', fill: W, sw: 2.4, noBorder: true},
];

STICKERS.stressHead = [
  {d: 'M14 30 C8 24 14 16 20 20 C22 12 32 14 30 22 C36 24 32 32 26 30 Z', fill: W},
  {d: 'M86 30 C92 24 86 16 80 20 C78 12 68 14 70 22 C64 24 68 32 74 30 Z', fill: W},
  {circle: [50, 58, 30], fill: SKIN},
  {d: 'M22 50 C20 28 36 24 50 26 C64 24 80 30 78 50 C72 40 62 36 50 38 C38 36 28 40 22 50 Z', fill: INK},
  {d: 'M34 52 L46 56 M66 52 L54 56', fill: 'none', sw: 3.2, noBorder: true},
  {circle: [40, 62, 3], fill: INK, stroke: 'none', noBorder: true},
  {circle: [60, 62, 3], fill: INK, stroke: 'none', noBorder: true},
  {d: 'M38 71 L62 71 L62 79 L38 79 Z', fill: W, sw: 2, noBorder: true},
  {d: 'M38 75 L62 75 M44 71 L44 79 M50 71 L50 79 M56 71 L56 79', fill: 'none', sw: 1.4, noBorder: true},
  {d: 'M54 -2 L42 16 L50 16 L44 30 L62 10 L53 10 L60 -2 Z', fill: YEL},
];
STICKERS.fever = [
  {circle: [46, 54, 32], fill: '#FFB3A0'},
  {circle: [30, 64, 5], fill: RED, stroke: 'none', noBorder: true},
  {circle: [62, 64, 5], fill: RED, stroke: 'none', noBorder: true},
  {d: 'M30 48 L40 51 M52 51 L62 48', fill: 'none', sw: 3, noBorder: true},
  {d: 'M34 74 C38 70 42 78 46 74 C50 70 54 78 58 74', fill: 'none', sw: 2.6, noBorder: true},
  {d: 'M56 72 L88 56 L92 63 L60 79 Z', fill: W},
  {d: 'M61 74 L80 64.5', fill: 'none', stroke: RED, sw: 2.6, noBorder: true},
  {circle: [59, 76, 5.5], fill: RED},
  {d: 'M74 14 C74 14 67 25 74 29 C81 25 74 14 74 14 Z', fill: AQUA},
];
STICKERS.weight = [
  {d: 'M34 42 C34 14 66 14 66 42', fill: 'none', stroke: '#4A4A5A', sw: 10},
  {circle: [50, 64, 30], fill: '#4A4A5A'},
  {d: 'M30 58 C32 48 40 42 48 42', fill: 'none', stroke: '#8A8A9A', sw: 3.4, noBorder: true},
  {d: 'M14 34 C14 34 8 44 14 48 C20 44 14 34 14 34 Z', fill: AQUA},
  {d: 'M88 30 C88 30 82 40 88 44 C94 40 88 30 88 30 Z', fill: AQUA},
];
STICKERS.noodles = [
  {d: 'M56 2 L76 44 M68 0 L86 42', fill: 'none', stroke: '#C98A4B', sw: 5},
  {d: 'M20 50 C24 40 28 48 32 40 C36 48 40 40 44 48 C48 40 52 48 56 40 C60 48 64 40 68 48 C72 40 76 48 80 50 Z', fill: YEL},
  {d: 'M10 50 L90 50 C90 72 72 88 50 88 C28 88 10 72 10 50 Z', fill: RED},
  {circle: [40, 66, 2.6], fill: INK, stroke: 'none', noBorder: true},
  {circle: [60, 66, 2.6], fill: INK, stroke: 'none', noBorder: true},
  {d: 'M43 76 C47 72 53 72 57 76', fill: 'none', sw: 2.2, noBorder: true},
  {d: 'M26 34 C22 26 30 22 26 14 M40 32 C36 24 44 20 40 12', fill: 'none', stroke: W, sw: 3, noBorder: true},
];
STICKERS.sachet = [
  {d: 'M22 12 L78 12 L76 22 L24 22 Z', fill: '#2E2E36'},
  {d: 'M24 80 L76 80 L78 90 L22 90 Z', fill: '#2E2E36'},
  {d: 'M24 20 L76 20 L76 82 L24 82 Z', fill: '#1E1E24'},
  {d: 'M30 60 L42 42 L50 52 L58 38 L70 60 Z', fill: W, stroke: 'none', noBorder: true},
  {d: 'M54.5 43.5 L58 38 L61.5 43.5 Z', fill: RED, stroke: 'none', noBorder: true},
  {d: 'M30 65 L70 65 L70 71 L30 71 Z', fill: RED, stroke: 'none', noBorder: true},
];
STICKERS.yuck = [
  {d: 'M14 22 C10 16 18 12 14 6 M86 22 C82 16 90 12 86 6', fill: 'none', stroke: '#A8E06A', sw: 3.4},
  {circle: [50, 54, 34], fill: '#A8E06A'},
  {d: 'M32 42 L40 50 M40 42 L32 50 M60 42 L68 50 M68 42 L60 50', fill: 'none', sw: 3.2, noBorder: true},
  {d: 'M34 68 C42 62 58 62 66 68', fill: 'none', sw: 3, noBorder: true},
  {d: 'M46 66 L58 66 L58 76 C58 82 46 82 46 76 Z', fill: '#FF7AA8', sw: 2, noBorder: true},
];
STICKERS.strawberry = [
  {d: 'M50 92 C24 80 14 56 22 38 C30 26 70 26 78 38 C86 56 76 80 50 92 Z', fill: RED},
  {d: 'M28 34 L38 18 L45 30 L50 12 L55 30 L62 18 L72 34 C60 28 40 28 28 34 Z', fill: '#4CC46A'},
  ...[[38, 46], [52, 44], [64, 50], [32, 60], [46, 60], [60, 64], [40, 74], [54, 78]].map(([x, y]) => ({circle: [x, y, 2.4] as [number, number, number], fill: YEL, stroke: 'none', noBorder: true})),
];
STICKERS.sunUp = [
  {d: 'M94.0 50.0 L76.9 57.7 L76.9 42.3 Z M81.1 81.1 L63.6 74.5 L74.5 63.6 Z M50.0 94.0 L42.3 76.9 L57.7 76.9 Z M18.9 81.1 L25.5 63.6 L36.4 74.5 Z M6.0 50.0 L23.1 42.3 L23.1 57.7 Z M18.9 18.9 L36.4 25.5 L25.5 36.4 Z M50.0 6.0 L57.7 23.1 L42.3 23.1 Z M81.1 18.9 L74.5 36.4 L63.6 25.5 Z', fill: '#FFB627'},
  {circle: [50, 50, 24], fill: YEL},
  {circle: [42, 46, 2.6], fill: INK, stroke: 'none', noBorder: true},
  {circle: [58, 46, 2.6], fill: INK, stroke: 'none', noBorder: true},
  {d: 'M40 56 C45 63 55 63 60 56', fill: 'none', sw: 2.6, noBorder: true},
];
STICKERS.saleTag = [
  {d: 'M6 50 L34 20 L90 20 L90 80 L34 80 Z', fill: YEL},
  {circle: [32, 50, 5.5], fill: W},
  {text: '%', x: 64, y: 65, size: 42, fill: INK},
];

const GOLDC = '#FFC23A';
STICKERS.omegaCap = [
  {d: 'M18 66 C8 52 24 28 48 22 C72 16 92 32 84 48 C76 64 30 82 18 66 Z', fill: GOLDC},
  {d: 'M32 44 C40 34 54 30 62 31', fill: 'none', stroke: W, sw: 4, noBorder: true},
];
STICKERS.hair = [
  {d: 'M26 80 C20 62 32 48 24 22 M44 78 C40 58 50 44 44 14 M62 78 C66 58 56 42 62 18 M78 80 C84 62 74 50 80 28', fill: 'none', stroke: INK, sw: 4.5},
  {d: 'M2 76 C30 64 70 64 98 76 L98 98 L2 98 Z', fill: SKIN},
  {circle: [26, 84, 5], fill: '#C98A6B', stroke: 'none', noBorder: true},
  {circle: [44, 82, 5], fill: '#C98A6B', stroke: 'none', noBorder: true},
  {circle: [62, 82, 5], fill: '#C98A6B', stroke: 'none', noBorder: true},
  {circle: [78, 84, 5], fill: '#C98A6B', stroke: 'none', noBorder: true},
];
STICKERS.mirror = [
  {d: 'M43 70 L57 70 L59 97 L41 97 Z', fill: '#C98A4B'},
  {circle: [50, 40, 33], fill: '#C9D3DD'},
  {circle: [50, 40, 26], fill: SKIN, sw: 2, noBorder: true},
  {d: 'M26 38 C26 16 74 16 74 38 C66 28 34 28 26 38 Z', fill: INK, stroke: 'none', noBorder: true},
  {circle: [42, 40, 2.6], fill: INK, stroke: 'none', noBorder: true},
  {circle: [58, 40, 2.6], fill: INK, stroke: 'none', noBorder: true},
  {d: 'M41 56 C45 50 55 50 59 56', fill: 'none', sw: 2.6, noBorder: true},
  {d: 'M63 44 C63 44 59 51 63 53 C67 51 63 44 63 44 Z', fill: AQUA, sw: 1.6, noBorder: true},
];
STICKERS.omegaBurst = [
  {d: 'M8 58 C2 44 16 28 34 26 L40 50 C30 60 14 68 8 58 Z', fill: GOLDC},
  {d: 'M58 22 C76 16 94 30 88 46 C84 54 72 58 64 54 Z', fill: GOLDC},
  {d: 'M50 54 C50 54 43 66 50 70 C57 66 50 54 50 54 Z', fill: GOLDC},
  {d: 'M38 72 C38 72 32 82 38 86 C44 82 38 72 38 72 Z', fill: GOLDC},
  {d: 'M62 74 C62 74 56 84 62 88 C68 84 62 74 62 74 Z', fill: GOLDC},
  star(50, 34, 9, W),
];
STICKERS.ruler = [
  {d: 'M30 82 C26 72 34 66 30 56', fill: 'none', stroke: INK, sw: 4.5},
  {d: 'M4 94 L52 94 L52 84 C38 80 18 80 4 84 Z', fill: SKIN},
  {d: 'M40 56 L46 56 L46 82 L40 82', fill: 'none', stroke: RED, sw: 3},
  {d: 'M62 4 L86 4 L86 96 L62 96 Z', fill: YEL},
  {d: 'M62 14 L72 14 M62 24 L68 24 M62 34 L72 34 M62 44 L68 44 M62 54 L72 54 M62 64 L68 64 M62 74 L72 74 M62 84 L68 84', fill: 'none', sw: 2, noBorder: true},
];
STICKERS.drawer = [
  {d: 'M44 2 L58 2 L58 9 C64 11 67 15 67 20 L67 38 L35 38 L35 20 C35 15 38 11 44 9 Z', fill: BLUE},
  {d: 'M35 22 L67 22 L67 30 L35 30 Z', fill: W, sw: 2, noBorder: true},
  {d: 'M14 30 L86 30 L84 46 L16 46 Z', fill: '#A86F3A'},
  {d: 'M10 44 L90 44 L90 96 L10 96 Z', fill: '#C98A4B'},
  {d: 'M16 52 L84 52 L84 72 L16 72 Z', fill: '#E0A867', sw: 2, noBorder: true},
  {d: 'M42 62 L58 62', fill: 'none', sw: 4, noBorder: true},
  {d: 'M22 6 L30 16 M80 6 L72 16', fill: 'none', stroke: W, sw: 3, noBorder: true},
];
STICKERS.snail = [
  {d: 'M8 76 C6 60 16 56 22 62 L28 76 Z', fill: '#A8E06A'},
  {d: 'M6 84 C6 76 16 74 26 74 L86 74 C94 74 96 84 88 86 L12 86 C8 86 6 86 6 84 Z', fill: '#A8E06A'},
  {d: 'M12 60 L8 46 M18 58 L20 44', fill: 'none', sw: 2.6},
  {circle: [8, 45, 3], fill: INK},
  {circle: [20, 43, 3], fill: INK},
  {circle: [58, 52, 26], fill: '#F4B26B'},
  {d: 'M58 52 C58 46 66 46 66 52 C66 60 50 60 50 52 C50 40 74 40 74 52', fill: 'none', stroke: '#C98A4B', sw: 3, noBorder: true},
  {d: 'M44 8 L72 8 L72 32 L44 32 Z', fill: W},
  {d: 'M44 8 L72 8 L72 16 L44 16 Z', fill: RED, noBorder: true},
];
STICKERS.study = [
  {d: 'M18 12 L82 12 L82 94 L18 94 Z', fill: W},
  {d: 'M38 5 L62 5 L62 18 L38 18 Z', fill: '#C9D3DD'},
  {d: 'M28 80 L40 80 L40 64 L28 64 Z', fill: BLUE, sw: 2, noBorder: true},
  {d: 'M44 80 L56 80 L56 52 L44 52 Z', fill: BLUE, sw: 2, noBorder: true},
  {d: 'M60 80 L72 80 L72 38 L60 38 Z', fill: GREEN, sw: 2, noBorder: true},
  {d: 'M28 56 L42 44 L54 46 L70 28 M70 28 L63 29 M70 28 L69 35', fill: 'none', stroke: RED, sw: 3, noBorder: true},
];
STICKERS.doctor = [
  {d: 'M8 100 C8 76 20 64 38 64 C56 64 68 76 68 100 Z', fill: W},
  {d: 'M30 64 L38 78 L46 64', fill: 'none', sw: 2.4, noBorder: true},
  {d: 'M28 66 C26 80 38 86 44 80 L44 74', fill: 'none', sw: 2.4, noBorder: true},
  {circle: [44, 72, 3], fill: '#C9D3DD', sw: 2, noBorder: true},
  {d: 'M18 82 L26 82 M22 78 L22 86', fill: 'none', stroke: RED, sw: 2.6, noBorder: true},
  {d: 'M30 54 L46 54 L46 66 L30 66 Z', fill: SKIN},
  {circle: [38, 38, 18], fill: SKIN},
  {d: 'M20 34 C20 16 56 16 56 34 C50 26 26 26 20 34 Z', fill: INK},
  {circle: [32, 40, 2.3], fill: INK, stroke: 'none', noBorder: true},
  {circle: [44, 40, 2.3], fill: INK, stroke: 'none', noBorder: true},
  {d: 'M33 48 L43 48', fill: 'none', sw: 2.2, noBorder: true},
  {d: 'M60 76 L72 52 L80 56 L70 82 Z', fill: W},
  {d: 'M72 52 L72 32 C72 28 77 28 77 32 L77 40 L77 26 C77 22 82 22 82 26 L82 40 L82 28 C82 24 87 24 87 28 L87 42 L87 32 C87 29 92 29 92 32 L92 54 C92 60 87 64 81 64 L77 64 C74 62 72 58 72 52 Z', fill: SKIN},
];
STICKERS.fishPlate = [
  {circle: [50, 58, 36], fill: W},
  {circle: [50, 58, 26], fill: '#EAF6FF', sw: 1.6, noBorder: true},
  {d: 'M64 58 L78 46 L78 70 Z', fill: '#FF9A6B', sw: 2.2, noBorder: true},
  {d: 'M24 58 C32 44 54 44 64 58 C54 72 32 72 24 58 Z', fill: '#FF9A6B', sw: 2.2, noBorder: true},
  {circle: [33, 56, 2.3], fill: INK, stroke: 'none', noBorder: true},
  {d: 'M44 50 C46 55 46 61 44 66 M52 50 C54 55 54 61 52 66', fill: 'none', stroke: '#D9704A', sw: 1.6, noBorder: true},
  {circle: [72, 80, 6.5], fill: YEL, sw: 2, noBorder: true},
];

/** the young man bringing a golden Omega-3 softgel to his mouth */
STICKERS.manOmega = [
  ...MAN,
  {d: 'M66 100 C68 88 70 78 72 70 L84 72 C82 82 80 92 78 100 Z', fill: SHIRT},
  {d: 'M50 50 C48 44 54 40 62 41 C70 42 72 48 68 52 C64 56 52 56 50 50 Z', fill: GOLDC},
  {d: 'M55 45 C58 43 62 43 65 44', fill: 'none', stroke: W, sw: 1.8, noBorder: true},
  {d: 'M64 54 C64 49 82 49 82 54 L82 66 C82 72 64 72 64 66 Z', fill: SKIN},
  {d: 'M64 58 L82 58 M64 62 L82 62', fill: 'none', sw: 1.6, noBorder: true},
  star(80, 30, 7, '#FFE27A'),
];

/** a deflated, slumped sandbag (the "punggung kendur" metaphor, no body shown) */
STICKERS.sandbag = [
  {d: 'M14 92 C6 92 6 80 14 72 C20 64 26 58 34 40 L66 40 C74 58 80 64 86 72 C94 80 94 92 86 92 Z', fill: '#C9A06B'},
  {d: 'M34 40 C38 30 44 26 50 26 C56 26 62 30 66 40', fill: '#B88B55'},
  {d: 'M38 30 L62 30', fill: 'none', stroke: '#7A5530', sw: 4},
  {d: 'M24 78 C34 72 44 80 54 74 C64 70 72 78 80 76', fill: 'none', stroke: '#9E7442', sw: 2.4, noBorder: true},
  {d: 'M30 60 C38 56 46 62 52 58', fill: 'none', stroke: '#9E7442', sw: 2.2, noBorder: true},
  {d: 'M84 32 C84 32 78 42 84 46 C90 42 84 32 84 32 Z', fill: AQUA, sw: 1.8, noBorder: true},
  {d: 'M12 40 L20 48 M8 52 L18 54', fill: 'none', stroke: W, sw: 3, noBorder: true},
];
/** a man with a big round belly */
STICKERS.bellyMan = [
  {d: 'M34 96 L34 84 L46 84 L46 96 Z M54 96 L54 84 L66 84 L66 96 Z', fill: '#3D5A99'},
  {circle: [50, 62, 28], fill: SHIRT},
  {d: 'M24 52 C16 58 14 68 18 76 M76 52 C84 58 86 68 82 76', fill: 'none', stroke: SKIN, sw: 7},
  {circle: [50, 66, 2.6], fill: INK, stroke: 'none', noBorder: true},
  {circle: [50, 22, 14], fill: SKIN},
  {d: 'M36 20 C35 6 64 6 64 20 C58 14 42 14 36 20 Z', fill: INK},
  {circle: [45, 23, 2], fill: INK, stroke: 'none', noBorder: true},
  {circle: [55, 23, 2], fill: INK, stroke: 'none', noBorder: true},
  {d: 'M45 30 C48 28 52 28 55 30', fill: 'none', sw: 2, noBorder: true},
  {d: 'M84 44 L92 40 M86 54 L95 54', fill: 'none', stroke: W, sw: 3, noBorder: true},
];
/** a crumpled sheet of paper (wrinkled skin metaphor) */
STICKERS.crumpled = [
  {d: 'M14 22 L34 10 L52 18 L72 8 L90 26 L84 46 L94 64 L78 88 L56 82 L36 94 L16 78 L22 58 L8 42 Z', fill: '#F4F1E8'},
  {d: 'M34 10 L40 34 L22 58 M52 18 L48 40 L72 8 M40 34 L48 40 L62 52 L84 46 M62 52 L56 82 M48 40 L36 62 L36 94 M36 62 L16 78 M62 52 L78 88', fill: 'none', stroke: '#B9B3A3', sw: 1.8, noBorder: true},
];

const render = (s: Shape, i: number, border: boolean, tint?: string) => {
  const el = renderShape(s.tint && tint && !border ? {...s, fill: tint} : s, i, border);
  if (!el || s.k === undefined) return el;
  return <g key={i} transform={`translate(${s.dx ?? 0} ${s.dy ?? 0}) scale(${s.k})`}>{el}</g>;
};

const renderShape = (s: Shape, i: number, border: boolean) => {
  const fill = border ? W : s.fill ?? 'none';
  const stroke = border ? W : s.stroke === 'none' ? 'none' : s.stroke ?? INK;
  const sw = (border ? 12 + (s.sw ?? 3) : s.sw ?? 3) / (s.k ?? 1);
  if (s.text !== undefined) {
    if (border) return null;
    return (
      <text key={i} x={s.x} y={s.y} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={s.size} fill={s.fill ?? INK}>
        {s.text}
      </text>
    );
  }
  const common = {fill: border && s.fill === 'none' ? 'none' : fill, stroke, strokeWidth: sw, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  if (s.circle) return <circle key={i} cx={s.circle[0]} cy={s.circle[1]} r={s.circle[2]} {...common} />;
  return <path key={i} d={s.d} {...common} />;
};

export const StickerIcon: React.FC<{name: string; size: number; color?: string; label?: string}> = ({name, size, color, label}) => {
  const shapes = STICKERS[name] ?? [];
  const lines = label ? (label.length > 9 ? label.split(' ') : [label]) : [];
  const longest = Math.max(1, ...lines.map((l) => l.length));
  const fs = Math.min(26, 56 / (longest * 0.8));
  const top = 66 - ((lines.length - 1) * fs * 1.05) / 2 + fs * 0.36;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{overflow: 'visible', filter: 'drop-shadow(0 14px 14px rgba(0,0,0,0.45))'}}>
      <g>{shapes.filter((s) => !s.noBorder).map((s, i) => render(s, i, true))}</g>
      <g>{shapes.map((s, i) => render(s, i, false, color))}</g>
      {lines.map((l, i) => (
        <text key={'l' + i} x={50} y={top + i * fs * 1.05} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={fs} fill={INK}>
          {l}
        </text>
      ))}
    </svg>
  );
};
