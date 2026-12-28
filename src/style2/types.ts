import type {SfxCue} from '../types';

/**
 * STYLE 2 — "neon infographic" edit.
 * Dark coloured gradient scenes with stars, glowing line-art icons, neon pill
 * labels and progress bars; sentence captions at the TOP where upcoming words are
 * dim and light up as they are spoken, keywords glow in the scene's accent colour.
 */
export type ThemeName =
  | 'blue' | 'purple' | 'red' | 'teal' | 'amber' | 'green'
  // "problem" moods: warm, dusty, hazy (smell, sweat, bacteria)
  | 'rust' | 'ember'
  // "fresh" moods: brand green / mint, bubbles, light (the product)
  | 'velto' | 'mint'
  // "fresh" ocean moods: VTEAY label blue, golden softgels
  | 'ocean' | 'deepsea';

export type IconName =
  | 'tooth'
  | 'bone'
  | 'crown'
  | 'check'
  | 'cross'
  | 'cup'
  | 'follow'
  | 'arrowDown'
  | 'warning'
  | 'bulb'
  | 'heart'
  | 'star'
  | 'question'
  | 'chat'
  | 'calendar'
  | 'drop'
  | 'bacteria'
  | 'capsule'
  | 'leaf'
  | 'smell'
  | 'shield'
  | 'flask'
  | 'bag'
  | 'brain'
  | 'fish'
  | 'man'
  | 'sun'
  | 'building'
  | 'battery'
  | 'chest'
  | 'belly'
  | 'thinArm'
  | 'tired'
  | 'deodorant'
  | 'mouth'
  | 'armpit'
  | 'underwear'
  | 'soap'
  | 'toothpaste'
  | 'house'
  | 'clock'
  | 'sodaSpray'
  | 'soda'
  | 'sodaOpen'
  | 'sodaJet'
  | 'gummy'
  | 'sick'
  | 'bra'
  | 'moon'
  | 'stomach'
  | 'cramp'
  | 'bottle'
  | 'hamster'
  | 'brainFog'
  | 'brainCrack'
  | 'gaugeHigh'
  | 'gaugeLow'
  | 'plate'
  | 'manSoda'
  | 'manSodaOpen'
  | 'toilet'
  | 'coldHand'
  | 'batteryLow'
  | 'kneePain'
  | 'heartFlow'
  | 'money'
  | 'suppBottle'
  | 'stressHead'
  | 'fever'
  | 'weight'
  | 'noodles'
  | 'sachet'
  | 'yuck'
  | 'strawberry'
  | 'sunUp'
  | 'saleTag'
  | 'omegaCap'
  | 'hair'
  | 'mirror'
  | 'omegaBurst'
  | 'ruler'
  | 'drawer'
  | 'snail'
  | 'study'
  | 'doctor'
  | 'fishPlate'
  | 'manOmega'
  | 'sandbag'
  | 'bellyMan'
  | 'crumpled';

/** Positions are the CENTRE of the element in 1080x1920 pixels. */
export type S2Item =
  | {type: 'icon'; name: IconName; x: number; y: number; size?: number; color?: string; atMs: number; endMs?: number; label?: string; /** text printed on the icon itself (e.g. a bottle label) */ text?: string; /** draw as a flat sticker with a white die-cut border instead of neon */ sticker?: boolean; /** jiggle in place (e.g. a shaken bottle); hard cut at endMs */ shake?: boolean; /** appear fully drawn, no draw-on; hard cut at endMs */ instant?: boolean}
  | {type: 'pill'; text: string; x: number; y: number; color?: string; atMs: number; endMs?: number; size?: number}
  | {type: 'bar'; label?: string; x: number; y: number; width?: number; from?: number; to: number; color?: string; atMs: number; durMs?: number}
  | {type: 'counter'; x: number; y: number; from: number; to: number; atMs: number; durMs: number; caption?: string; color?: string; size?: number}
  | {type: 'follow'; atMs: number; handle?: string}
  /** still picture (path under public/) in a white rounded frame; pops in, optional label under it */
  /** picture card: a still (src, path under public/) or one of our own icons (icon) drawn on a white card; optional red stamp */
  | {type: 'image'; src?: string; icon?: IconName; iconColor?: string; stamp?: string; x: number; y: number; w: number; h: number; atMs: number; endMs?: number; label?: string; tilt?: number};

export type S2Scene = {
  startMs: number;
  endMs: number;
  theme: ThemeName;
  /**
   * full: the source video fills the screen (B-roll moment)
   * card: the video sits inside a glowing rounded card on the neon background
   * none: pure neon infographic (video audio keeps playing)
   */
  video: 'full' | 'card' | 'none';
  /** lab-screen grid with a moving scan line over the background (science scenes) */
  lab?: boolean;
  /** microscope lens: everything outside a glowing circle goes dark (bacteria scenes) */
  microscope?: boolean;
  /**
   * Optional B-roll clip (path under public/, e.g. 'broll/velto-product.mp4') shown
   * instead of the main video in this scene. Always muted: the voice-over keeps
   * playing from the main video. Without it the scene shows public/input.mp4 at
   * the scene's own time.
   */
  src?: string;
  /** where to start inside the B-roll clip, in ms (default 0) */
  srcStartMs?: number;
  /** card placement (centre + size), defaults to a wide card in the middle */
  card?: {x?: number; y?: number; w?: number; h?: number};
  items?: S2Item[];
};

export type Style2Plan = {
  scenes: S2Scene[];
  /** words (lowercase, no punctuation) that glow in the accent colour */
  keywords: string[];
  sfx: SfxCue[];
  /** max words per caption page (default 3, easy to read) */
  wordsPerPage?: number;
  /** faint centred watermark, e.g. "@akaun_anda" */
  handle?: string;
  /** tiny right-aligned disclaimer above the bottom safe line */
  disclaimer?: string;
  /** disclaimers shown instead of the default one during a time window (e.g. a study note) */
  timedDisclaimers?: {text: string; startMs: number; endMs: number}[];
  wordFixes?: Record<string, string>;
};
