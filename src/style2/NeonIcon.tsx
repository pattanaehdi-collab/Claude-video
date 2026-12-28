import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {IconName} from './types';
import {glow} from './theme';

// Line-art icons drawn on a 100x100 grid. Each entry is a list of paths so the
// "draw-on" animation can trace every stroke.
const PATHS: Record<IconName, string[]> = {
  tooth: [
    'M30 12 C18 12 12 24 14 38 C16 52 22 58 24 72 C26 86 30 92 34 92 C40 92 40 70 50 62 C60 70 60 92 66 92 C70 92 74 86 76 72 C78 58 84 52 86 38 C88 24 82 12 70 12 C62 12 58 18 50 18 C42 18 38 12 30 12 Z',
  ],
  bone: [
    'M22 30 C14 22 22 10 30 18 C34 12 46 14 42 26 L74 58 C86 54 88 66 82 70 C90 78 78 90 70 82 C66 88 54 86 58 74 L26 42 C14 46 12 34 22 30 Z',
  ],
  crown: ['M14 72 L18 30 L36 50 L50 22 L64 50 L82 30 L86 72 Z', 'M14 82 L86 82'],
  check: ['M18 52 L40 74 L84 26'],
  cross: ['M24 24 L76 76', 'M76 24 L24 76'],
  cup: [
    'M20 40 L74 40 L68 84 L26 84 Z',
    'M74 50 C90 50 90 72 72 72',
    'M12 90 L82 90',
    'M36 30 C32 24 40 20 36 12',
    'M50 30 C46 24 54 20 50 12',
    'M64 30 C60 24 68 20 64 12',
  ],
  follow: [
    'M4 50 A46 46 0 1 0 96 50 A46 46 0 1 0 4 50 Z',
    'M30 38 A12 12 0 1 0 54 38 A12 12 0 1 0 30 38',
    'M20 74 C22 56 62 56 64 74',
    'M72 34 L72 54 M62 44 L82 44',
  ],
  arrowDown: ['M50 10 L50 86', 'M28 64 L50 88 L72 64'],
  warning: ['M50 10 L92 86 L8 86 Z', 'M50 38 L50 62', 'M50 72 L50 74'],
  bulb: [
    'M50 12 C30 12 22 28 24 40 C26 54 38 58 38 70 L62 70 C62 58 74 54 76 40 C78 28 70 12 50 12 Z',
    'M40 80 L60 80',
    'M43 89 L57 89',
    'M50 0 L50 4 M14 10 L18 14 M86 10 L82 14 M4 40 L10 40 M90 40 L96 40',
  ],
  heart: ['M50 86 C10 58 10 26 30 20 C42 16 50 28 50 34 C50 28 58 16 70 20 C90 26 90 58 50 86 Z'],
  star: ['M50 8 L61 38 L94 38 L67 58 L77 90 L50 70 L23 90 L33 58 L6 38 L39 38 Z'],
  question: ['M30 32 C30 10 72 10 72 32 C72 48 50 48 50 64', 'M50 80 L50 84'],
  chat: ['M12 18 L88 18 C92 18 92 22 92 24 L92 62 C92 66 90 68 86 68 L40 68 L20 86 L24 68 L14 68 C10 68 8 66 8 62 L8 24 C8 20 10 18 12 18 Z', 'M32 43 L33 43 M50 43 L51 43 M68 43 L69 43'],
  drop: ['M50 8 C50 8 20 46 20 64 C20 80 34 92 50 92 C66 92 80 80 80 64 C80 46 50 8 50 8 Z', 'M34 66 C34 74 40 80 46 80'],
  bacteria: [
    'M30 50 C30 36 42 30 50 30 C58 30 70 36 70 50 C70 64 58 70 50 70 C42 70 30 64 30 50 Z',
    'M43 45 L44 45 M56 55 L57 55 M54 42 L55 42',
    'M30 50 C20 46 18 56 8 52',
    'M70 50 C80 54 82 44 92 48',
    'M50 30 C46 20 54 16 50 8',
    'M50 70 C54 80 46 84 50 92',
  ],
  capsule: [
    'M24 76 C14 66 20 54 28 48 L48 28 C56 20 70 16 78 24 C86 32 82 46 74 52 L54 72 C46 80 34 86 24 76 Z',
    'M38 38 L62 62',
  ],
  leaf: ['M18 84 C18 40 46 16 88 14 C88 56 64 84 18 84 Z', 'M18 84 L66 36'],
  smell: [
    'M30 88 C18 74 42 62 30 46 C18 30 42 22 30 8',
    'M50 88 C38 74 62 62 50 46 C38 30 62 22 50 8',
    'M70 88 C58 74 82 62 70 46 C58 30 82 22 70 8',
  ],
  shield: ['M50 6 L86 20 L86 48 C86 72 68 88 50 94 C32 88 14 72 14 48 L14 20 Z', 'M34 50 L46 62 L68 38'],
  flask: ['M42 8 L42 38 L16 84 C12 90 16 94 22 94 L78 94 C84 94 88 90 84 84 L58 38 L58 8', 'M36 8 L64 8', 'M26 70 L74 70', 'M44 80 L45 80 M58 84 L59 84'],
  bag: ['M18 34 L82 34 L76 90 L24 90 Z', 'M36 34 C36 12 64 12 64 34'],
  brain: [
    'M50 18 C42 10 26 12 24 26 C12 28 8 42 16 50 C8 58 12 74 26 74 C28 86 44 90 50 80 C56 90 72 86 74 74 C88 74 92 58 84 50 C92 42 88 28 76 26 C74 12 58 10 50 18 Z',
    'M50 18 L50 80',
    'M30 40 C36 40 40 44 40 50 M70 40 C64 40 60 44 60 50 M30 62 C36 62 40 58 40 54 M70 62 C64 62 60 58 60 54',
  ],
  man: [
    'M30 26 A13 13 0 1 1 56 26 A13 13 0 1 1 30 26',
    'M30 22 C32 8 54 8 56 20',
    'M14 94 L14 70 C14 52 28 46 43 46 C58 46 72 52 72 70 L72 94',
    'M66 56 C82 52 86 38 74 30 L62 30',
    'M62 30 C56 30 56 38 62 38 C66 38 66 30 62 30',
  ],
  sun: [
    'M32 50 A18 18 0 1 1 68 50 A18 18 0 1 1 32 50',
    'M50 8 L50 20 M50 80 L50 92 M8 50 L20 50 M80 50 L92 50 M20 20 L29 29 M71 71 L80 80 M80 20 L71 29 M29 71 L20 80',
  ],
  building: ['M22 92 L22 14 L78 14 L78 92', 'M12 92 L88 92', 'M34 28 L42 28 M58 28 L66 28 M34 44 L42 44 M58 44 L66 44 M34 60 L42 60 M58 60 L66 60', 'M44 92 L44 76 L56 76 L56 92'],
  battery: ['M10 30 L82 30 L82 70 L10 70 Z', 'M82 42 L90 42 L90 58 L82 58', 'M18 38 L30 38 L30 62 L18 62 Z'],
  chest: [
    'M14 92 L14 30 C14 20 24 16 34 16 L66 16 C76 16 86 20 86 30 L86 92',
    'M26 24 C36 20 44 22 50 28 C56 22 64 20 74 24',
    'M50 32 L50 48',
    'M20 50 C20 74 46 76 48 56',
    'M52 56 C54 76 80 74 80 50',
    'M34 64 L35 64 M65 64 L66 64',
  ],
  belly: [
    'M24 10 L24 30 C8 46 10 76 30 84 L70 84 C90 76 92 46 76 30 L76 10',
    'M24 30 L76 30',
    'M50 58 C48 60 48 62 50 64',
    'M28 84 L28 94 M72 84 L72 94 M28 88 L72 88',
  ],
  thinArm: [
    'M8 76 L44 76 C52 76 56 72 58 66 L64 40',
    'M8 88 L50 88 C62 88 70 82 72 72 L76 42',
    'M60 40 C58 30 62 24 70 24 C78 24 82 30 80 42 Z',
    'M30 70 C34 66 40 66 44 70',
  ],
  tired: [
    'M40 64 L96 64',
    'M90 64 L90 94',
    'M50 52 A11 11 0 1 1 72 52 A11 11 0 1 1 50 52',
    'M28 80 C22 56 32 40 50 46',
    'M42 60 L80 60',
    'M28 80 L46 80 L46 94',
    'M12 94 L12 62 M12 80 L28 80',
    'M76 10 L88 10 L76 24 L88 24 M90 28 L96 28 L90 36 L96 36',
  ],
  fish: ['M10 50 C26 26 62 24 80 50 C62 76 26 74 10 50 Z', 'M80 50 L94 34 L94 66 Z', 'M28 44 L29 44', 'M46 36 C52 44 52 56 46 64'],
  calendar: ['M12 22 L88 22 L88 90 L12 90 Z', 'M12 40 L88 40', 'M30 10 L30 30', 'M70 10 L70 30'],
  /** stick deodorant: body, cap, band, label wave, spray puffs */
  deodorant: [
    'M32 40 L68 40 L68 90 C68 93 66 94 63 94 L37 94 C34 94 32 93 32 90 Z',
    'M35 14 C35 9 38 6 43 6 L57 6 C62 6 65 9 65 14 L65 34 L35 34 Z',
    'M30 34 L70 34 L70 40 L30 40 Z',
    'M40 62 C46 56 54 68 60 62',
    'M78 18 L79 18 M84 28 L85 28 M78 36 L79 36',
  ],
  /** lips with a slight smile line */
  mouth: [
    'M6 50 C18 30 36 24 50 34 C64 24 82 30 94 50 C80 74 64 82 50 82 C36 82 20 74 6 50 Z',
    'M6 50 C28 58 72 58 94 50',
    'M34 40 C38 38 42 38 46 40',
  ],
  /** person with one arm raised, armpit highlighted */
  armpit: [
    'M24 20 A11 11 0 1 1 46 20 A11 11 0 1 1 24 20',
    'M12 94 L12 52 C12 42 20 36 30 36 L44 36',
    'M44 36 C50 36 54 32 57 26 L68 6',
    'M68 6 C72 2 82 4 84 10',
    'M84 10 L72 32 C66 42 62 50 60 60',
    'M60 60 L60 94',
    'M68 60 C72 56 68 52 72 48 M74 70 C78 66 74 62 78 58',
  ],
  /** briefs (spender) */
  underwear: [
    'M8 22 L92 22 L92 38 C78 46 66 60 60 82 L40 82 C34 60 22 46 8 38 Z',
    'M8 32 L92 32',
    'M42 72 C46 70 54 70 58 72',
  ],
  /** bar of soap with bubbles */
  soap: [
    'M14 48 C14 40 20 36 28 36 L72 36 C80 36 86 40 86 48 L86 78 C86 86 80 90 72 90 L28 90 C20 90 14 86 14 78 Z',
    'M26 50 C32 46 42 46 48 48',
    'M28 20 A8 8 0 1 1 44 20 A8 8 0 1 1 28 20',
    'M52 10 A5 5 0 1 1 62 10 A5 5 0 1 1 52 10',
    'M64 24 A4 4 0 1 1 72 24 A4 4 0 1 1 64 24',
  ],
  /** toothpaste tube with cap and a squeeze of paste */
  toothpaste: [
    'M6 24 L62 35 C67 35 70 39 70 44 L70 56 C70 61 67 65 62 65 L6 76 Z',
    'M13 25.5 L13 74.5',
    'M70 40 L87 40 L87 60 L70 60 Z',
    'M89 45 C97 39 91 29 97 21',
    'M32 41 L32 59 M42 42 L42 58',
  ],
  house: ['M12 48 L50 14 L88 48', 'M22 40 L22 88 L78 88 L78 40', 'M42 88 L42 64 L58 64 L58 88'],
  clock: ['M10 50 A40 40 0 1 1 90 50 A40 40 0 1 1 10 50 Z', 'M50 24 L50 50 L68 60'],
  /** fizzy drink bottle, cap off, spraying out hard */
  sodaSpray: [
    'M38 96 L38 64 C38 56 42 52 44 48 L44 36 L56 36 L56 48 C58 52 62 56 62 64 L62 96 Z',
    'M38 74 L62 74 M38 86 L62 86',
    'M48 66 L49 66 M54 80 L55 80 M46 92 L47 92',
    'M50 32 C46 18 38 8 26 -4',
    'M50 32 C48 16 46 6 40 -8',
    'M50 32 C50 16 50 4 50 -10',
    'M50 32 C52 16 54 6 60 -8',
    'M50 32 C54 18 62 8 74 -4',
    'M50 32 C40 22 24 16 8 14',
    'M50 32 C60 22 76 16 92 14',
    'M50 32 C36 26 18 28 0 34',
    'M50 32 C64 26 82 28 100 34',
    'M8 14 C2 20 0 30 2 44',
    'M92 14 C98 20 100 30 98 44',
    'M26 -4 C16 0 10 8 6 18',
    'M74 -4 C84 0 90 8 94 18',
    'M18 30 L19 30 M82 30 L83 30 M30 10 L31 10 M70 10 L71 10 M4 4 L5 4 M96 4 L97 4 M38 22 L39 22 M62 22 L63 22 M14 52 L15 52 M86 52 L87 52 M24 42 L25 42 M76 42 L77 42 M44 -14 L45 -14 M56 -14 L57 -14 M20 -8 L21 -8 M80 -8 L81 -8 M6 60 L7 60 M94 60 L95 60 M32 50 L33 50 M68 50 L69 50',
  ],
  /** closed fizzy drink bottle with cap and shake marks */
  soda: [
    'M38 96 L38 64 C38 56 42 52 44 48 L44 36 L56 36 L56 48 C58 52 62 56 62 64 L62 96 Z',
    'M43 36 L43 27 L57 27 L57 36 Z',
    'M38 74 L62 74 M38 86 L62 86',
    'M48 66 L49 66 M54 80 L55 80 M46 92 L47 92',
    'M30 58 L22 54 M30 68 L20 68 M30 78 L22 82 M70 58 L78 54 M70 68 L80 68 M70 78 L78 82',
  ],
  /** the same bottle, cap off */
  sodaOpen: [
    'M38 96 L38 64 C38 56 42 52 44 48 L44 36 L56 36 L56 48 C58 52 62 56 62 64 L62 96 Z',
    'M38 74 L62 74 M38 86 L62 86',
    'M48 66 L49 66 M54 80 L55 80 M46 92 L47 92',
  ],
  /** only the spray bursting out of sodaOpen (same grid), plus the cap flying off */
  sodaJet: [
    'M50 32 C46 18 38 8 26 -4',
    'M50 32 C48 16 46 6 40 -8',
    'M50 32 C50 16 50 4 50 -10',
    'M50 32 C52 16 54 6 60 -8',
    'M50 32 C54 18 62 8 74 -4',
    'M50 32 C40 22 24 16 8 14',
    'M50 32 C60 22 76 16 92 14',
    'M50 32 C36 26 18 28 0 34',
    'M50 32 C64 26 82 28 100 34',
    'M8 14 C2 20 0 30 2 44',
    'M92 14 C98 20 100 30 98 44',
    'M26 -4 C16 0 10 8 6 18',
    'M74 -4 C84 0 90 8 94 18',
    'M18 30 L19 30 M82 30 L83 30 M30 10 L31 10 M70 10 L71 10 M4 4 L5 4 M96 4 L97 4 M38 22 L39 22 M62 22 L63 22 M14 52 L15 52 M86 52 L87 52 M24 42 L25 42 M76 42 L77 42 M44 -14 L45 -14 M56 -14 L57 -14 M20 -8 L21 -8 M80 -8 L81 -8 M6 60 L7 60 M94 60 L95 60 M32 50 L33 50 M68 50 L69 50',
    'M62 -22 L71 -17 L67 -10 L58 -15 Z',
  ],
  /** gummy bear */
  gummy: [
    'M36 46 C26 50 26 64 32 70 C24 78 28 92 40 92 L60 92 C72 92 76 78 68 70 C74 64 74 50 64 46 Z',
    'M34 30 A16 16 0 1 1 66 30 A16 16 0 1 1 34 30 Z',
    'M30 18 A6 6 0 1 1 42 16',
    'M58 16 A6 6 0 1 1 70 18',
    'M34 54 C24 54 22 62 30 64',
    'M66 54 C76 54 78 62 70 64',
    'M44 28 L45 28 M55 28 L56 28',
    'M45 35 C48 38 52 38 55 35',
  ],
  /** sick face: thermometer in the mouth, sweat drop, droopy eyes */
  sick: [
    'M18 52 A32 32 0 1 1 82 52 A32 32 0 1 1 18 52 Z',
    'M34 44 C37 48 41 48 44 44',
    'M56 44 C59 48 63 48 66 44',
    'M40 64 C46 60 54 60 60 64',
    'M56 66 L86 84 A5 5 0 0 1 81 92 L52 72',
    'M84 88 L84 88',
    'M22 30 C17 37 17 42 22 42 C27 42 27 37 22 30 Z',
  ],
  /** bra outline, cups drooping */
  bra: [
    'M8 40 C14 36 20 34 26 34 C34 34 42 42 48 52',
    'M92 40 C86 36 80 34 74 34 C66 34 58 42 52 52',
    'M8 40 C8 64 22 78 36 76 C46 74 50 62 50 52 C50 62 54 74 64 76 C78 78 92 64 92 40',
    'M26 34 L32 10 M74 34 L68 10',
    'M44 88 L50 96 L56 88',
  ],
  /** crescent moon with zzz: can't sleep */
  moon: [
    'M58 16 A34 34 0 1 0 86 66 A28 28 0 1 1 58 16 Z',
    'M64 24 L80 24 L64 40 L80 40',
    'M84 46 L94 46 L84 56 L94 56',
  ],
  /** stomach and gut, heavy */
  stomach: [
    'M40 8 L40 24 C40 34 30 34 24 42 C14 56 20 76 38 78 C52 80 60 70 64 60 C68 50 76 46 82 52',
    'M82 52 L82 70 C82 78 74 80 70 86 L70 96',
    'M34 54 C38 50 44 50 48 54',
  ],
  /** leg with a lightning bolt: muscle cramp */
  cramp: [
    'M34 6 L34 46 C34 58 40 66 40 78 L40 88 L64 88 C66 84 60 80 52 80 L52 70 C52 58 48 50 48 40 L48 6',
    'M74 22 L62 44 L72 44 L60 66',
    'M20 34 L26 38 M18 48 L26 48 M20 62 L26 58',
  ],
  /** supplement bottle with a blank label (text drawn on top by the icon item) */
  bottle: [
    'M36 6 L64 6 L64 18 L36 18 Z',
    'M38 18 L38 24 C26 26 22 32 22 40 L22 88 C22 92 25 95 29 95 L71 95 C75 95 78 92 78 88 L78 40 C78 32 74 26 62 24 L62 18',
    'M26 46 L74 46 L74 80 L26 80 Z',
  ],
  /** cute hamster face (own drawing) */
  hamster: [
    'M20 56 C20 34 34 24 50 24 C66 24 80 34 80 56 C80 76 66 88 50 88 C34 88 20 76 20 56 Z',
    'M26 34 A10 10 0 1 1 38 25',
    'M62 25 A10 10 0 1 1 74 34',
    'M38 49 L38 53 M62 49 L62 53',
    'M46 60 L54 60 L50 64 Z',
    'M50 64 L50 67 M42 68 C46 72 50 70 50 67 C50 70 54 72 58 68',
    'M47 71 L47 77 L53 77 L53 71',
    'M6 58 L22 60 M6 66 L22 64 M94 58 L78 60 M94 66 L78 64',
  ],
  /** foggy brain: outline with a spiral inside, can't focus */
  brainFog: [
    'M50 18 C42 10 26 12 24 26 C12 28 8 42 16 50 C8 58 12 74 26 74 C28 86 44 90 50 80 C56 90 72 86 74 74 C88 74 92 58 84 50 C92 42 88 28 76 26 C74 12 58 10 50 18 Z',
    'M50 50 C50 45 57 45 57 50 C57 57 43 57 43 50 C43 39 64 39 64 50 C64 64 36 64 36 50',
  ],
  /** cracked brain with drips: brain gone bad */
  brainCrack: [
    'M50 18 C42 10 26 12 24 26 C12 28 8 42 16 50 C8 58 12 74 26 74 C28 86 44 90 50 80 C56 90 72 86 74 74 C88 74 92 58 84 50 C92 42 88 28 76 26 C74 12 58 10 50 18 Z',
    'M46 14 L54 32 L42 48 L56 64 L46 84',
    'M24 80 L24 88 M76 80 L76 90 M60 86 L60 94',
  ],
  /** gauge with the needle in the red: cortisol high */
  gaugeHigh: ['M14 72 A36 36 0 1 1 86 72', 'M14 72 L86 72', 'M50 36 L50 42 M24 46 L28 50 M76 46 L72 50', 'M46 72 A4 4 0 1 1 54 72 A4 4 0 1 1 46 72', 'M50 72 L78 44', 'M78 44 L70 46 M78 44 L76 52'],
  /** gauge with the needle low: cortisol under control */
  gaugeLow: ['M14 72 A36 36 0 1 1 86 72', 'M14 72 L86 72', 'M50 36 L50 42 M24 46 L28 50 M76 46 L72 50', 'M46 72 A4 4 0 1 1 54 72 A4 4 0 1 1 46 72', 'M50 72 L28 52'],
  /** plate with fork and knife: food */
  plate: [
    'M20 56 A30 30 0 1 1 80 56 A30 30 0 1 1 20 56 Z',
    'M32 56 A18 18 0 1 1 68 56 A18 18 0 1 1 32 56',
    'M8 26 L8 86 M4 26 L4 40 C4 44 12 44 12 40 L12 26',
    'M92 26 L92 86 M92 26 C84 32 84 50 92 54',
  ],
  /** sticker-only icons; neon fallback is the plain soda bottle */
  manSoda: [],
  manSodaOpen: [],
  toilet: [],
  coldHand: [],
  batteryLow: [],
  kneePain: [],
  heartFlow: [],
  money: [],
  suppBottle: [],
  stressHead: [],
  fever: [],
  weight: [],
  noodles: [],
  sachet: [],
  yuck: [],
  strawberry: [],
  sunUp: [],
  saleTag: [],
  omegaCap: [],
  hair: [],
  mirror: [],
  omegaBurst: [],
  ruler: [],
  drawer: [],
  snail: [],
  study: [],
  doctor: [],
  fishPlate: [],
  manOmega: [],
  sandbag: [],
  bellyMan: [],
  crumpled: [],
};

PATHS.manSoda = PATHS.soda;
PATHS.manSodaOpen = PATHS.sodaOpen;
PATHS.toilet = PATHS.clock;
PATHS.coldHand = PATHS.cross;
PATHS.batteryLow = PATHS.battery;
PATHS.kneePain = PATHS.cramp;
PATHS.heartFlow = PATHS.heart;
/** two stacked banknotes with a coin */
PATHS.money = [
  'M24 22 L92 22 L92 58 L86 58',
  'M8 36 L80 36 L80 76 L8 76 Z',
  'M50 46 C40 44 36 52 44 55 C52 58 50 66 40 64 M44 42 L44 70',
  'M18 46 L18 46 M70 66 L70 66',
];
PATHS.suppBottle = PATHS.bottle;
PATHS.omegaCap = PATHS.capsule;
PATHS.hair = PATHS.leaf;
PATHS.mirror = PATHS.question;
PATHS.omegaBurst = PATHS.capsule;
PATHS.ruler = PATHS.arrowDown;
PATHS.drawer = PATHS.cross;
PATHS.snail = PATHS.clock;
PATHS.study = PATHS.flask;
PATHS.doctor = PATHS.cross;
PATHS.fishPlate = PATHS.plate;
PATHS.manOmega = PATHS.capsule;
PATHS.sandbag = PATHS.bag;
PATHS.bellyMan = PATHS.warning;
PATHS.crumpled = PATHS.warning;
PATHS.stressHead = PATHS.warning;
PATHS.fever = PATHS.sick;
PATHS.weight = PATHS.battery;
PATHS.noodles = PATHS.cup;
PATHS.sachet = PATHS.gummy;
PATHS.yuck = PATHS.sick;
PATHS.strawberry = PATHS.heart;
PATHS.sunUp = PATHS.sun;
PATHS.saleTag = PATHS.bag;

export const NeonIcon: React.FC<{
  name: IconName;
  size: number;
  color: string;
  /** frame offset (relative to the current Sequence) when the icon starts drawing */
  delay?: number;
  fill?: string;
  /** drawn on a light (white) card: thicker line, soft shadow instead of a glow, no white core */
  flat?: boolean;
  /** skip the draw-on and pop: fully drawn from the first frame */
  instant?: boolean;
}> = ({name, size, color, delay = 0, fill = 'rgba(0,0,0,0.28)', flat = false, instant = false}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const draw = instant ? (frame >= delay ? 1 : 0) : interpolate(frame - delay, [0, 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pop = instant ? 1 : spring({frame: frame - delay, fps, config: {damping: 12, stiffness: 180}});
  const flicker = 0.92 + 0.08 * Math.sin((frame + delay) / 3.1);
  return (
    <svg
      viewBox="-6 -6 112 112"
      width={size}
      height={size}
      style={{
        overflow: 'visible',
        filter: flat ? `drop-shadow(0 4px 10px ${color}55)` : glow(color, size / 220),
        transform: `scale(${interpolate(pop, [0, 1], [0.6, 1])})`,
        opacity: Math.min(1, draw * 3) * flicker,
      }}
    >
      {PATHS[name].map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          fill={i === 0 && /Z\s*$/.test(d) ? fill : 'none'}
          stroke={i === 0 ? color : color}
          strokeWidth={flat ? 6 : 4.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={1}
          strokeDashoffset={1 - draw}
        />
      ))}
      {/* white hot core of the neon tube */}
      {PATHS[name].map((d, i) => (
        <path
          key={`c${i}`}
          d={d}
          pathLength={1}
          fill="none"
          stroke={flat ? 'transparent' : 'rgba(255,255,255,0.55)'}
          strokeWidth={1.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={1}
          strokeDashoffset={1 - draw}
        />
      ))}
    </svg>
  );
};
