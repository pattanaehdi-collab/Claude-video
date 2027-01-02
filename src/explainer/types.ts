import type {IllustrationName} from './illustrations';
import type {SfxName} from '../types';

/**
 * Colour names usable in `colors`, `glow` etc. Any hex value (#RRGGBB) also works.
 */
export type ColorName = 'green' | 'red' | 'orange' | 'yellow' | 'purple' | 'blue' | 'pink' | 'teal' | 'gray';
export type Color = ColorName | `#${string}`;

/** The one big "rajah" (picture) in the middle of a scene. */
export type Visual =
  /** One big sticker emoji. anim: pop (default), bounce, wiggle, droop (wilts), float */
  | {type: 'emoji'; emoji: string; anim?: 'pop' | 'bounce' | 'wiggle' | 'droop' | 'float'}
  /** Emojis that appear one by one while the line is spoken. cross: red X over them at the end */
  | {type: 'emojiRow'; items: string[]; cross?: boolean}
  /** Emojis swimming across the screen (e.g. fish, cells, apps) */
  | {type: 'swarm'; emoji: string | string[]; count?: number}
  /** Periodic-table style tile, e.g. Zn / 30 / ZINK */
  | {type: 'element'; symbol: string; number?: number; name?: string; badge?: string; sideEmoji?: string}
  /** Tall jar that fills/drains from `from`% to `to`%. drops: little blobs dripping out */
  | {type: 'meter'; label: string; from: number; to: number; drops?: boolean}
  /** Phone battery from `from`% to `to`% (red -> orange -> green) */
  | {type: 'battery'; from: number; to: number}
  /** Big counting number, e.g. 48% */
  | {type: 'counter'; to: number; from?: number; prefix?: string; suffix?: string; color?: Color}
  /** Product shot. src = file in public/ (transparent PNG). No src = placeholder bottle */
  | {type: 'product'; src?: string; name?: string; rays?: boolean; caption?: string}
  /** Any picture from public/ (PNG/SVG/JPG) */
  | {type: 'image'; src: string; height?: number; anim?: 'pop' | 'bounce' | 'wiggle' | 'float'}
  /**
   * Video clip from public/ (e.g. made in Google Flow / Veo), shown muted in a rounded sticker
   * frame. startFrom = seconds to skip at the start of the clip. If the clip is shorter than the
   * scene it holds its last frame.
   */
  | {
      type: 'clip';
      src: string;
      startFrom?: number;
      width?: number;
      height?: number;
      rotate?: number;
      /** Fill the whole screen (B-roll) instead of a sticker frame. */
      fullscreen?: boolean;
      /** Fullscreen only: slide the footage sideways (px, negative = left) to clear room for the presenter. */
      shiftX?: number;
      /** Fullscreen only: slide the footage up/down (px, positive = down), e.g. to centre the product. */
      shiftY?: number;
      /** Fullscreen only: no cream fade over the top, subtitles move to the bottom of the screen. */
      plain?: boolean;
    }
  /**
   * Built-in animated drawings: 'comb-shock' (shocked man + comb full of fallen hair),
   * 'thinning-head' (hair on top of the head thinning out), 'brittle-hair' (hair snapping
   * under a magnifier), 'week-1'..'week-4' (4-week calendar, that week ticks off),
   * 'creaky-knee' (knee with KRAT! KRUP! sounds), and combined scenes: 'elders-collagen',
   * 'week-1-moist', 'week-4-floor', 'creaky-knee-skin', 'ingredients' (blood orange, pomegranate,
   * fish 900MG, raspberry), 'month-tear' (tear-off calendar BULAN 1 -> 2 -> 3), 'solat-walk' (man praying + walking),
   * 'smile-lines' (woman in tudung, fine lines in a mirror), 'sagging-face', 'peptide-chain',
   * 'three-ingredients' (retinol, peptide, bakuchiol badges), dry shampoo: 'oily-hair',
   * 'scalp-sebum', 'tudung-tired', 'phone-invite', 'shy-face', 'spray-30cm', 'fingertip-massage',
   * 'no-residue', eye (lutein): 'eye-floaters', 'eye-screen' (red dry eye + phone/laptop),
   * 'eye-glare' (squint at the sun), 'blur-center' (blurry spot over a face and text), men: 'man-boobs', 'belly-fat',
   * 'saggy-arm', gut: 'tight-shirt', 'bloated-belly', 'slow-gut', 'gut-bacteria', 'gut-good',
   * 'acne-face', 'stomach-acid'.
   */
  | {type: 'illustration'; name: IllustrationName};

export type Scene = {
  /**
   * The words on screen, exactly as spoken. They are shown a few words at a time
   * (see `maxWordsPerChunk`), each chunk auto-sized to the width. Put `|` where a chunk
   * should end ('DAN BIOTIN|VITAMIN B7'); a part longer than the max is split evenly.
   */
  text: string;
  /** WORD -> colour, e.g. {ZINK: 'green', BENIH: 'red'} (matched without punctuation) */
  colors?: Record<string, Color>;
  /** Words that get a yellow highlighter swipe when spoken */
  marker?: string[];
  visual?: Visual;
  /** White pill label under the picture (e.g. 'TINGGI ZINK') */
  label?: string;
  /** Enlarge (or shrink) the picture, e.g. 1.7 to make a small icon fill the Style 1 box */
  visualScale?: number;
  /** Red rotated stamp that slams in near the end (e.g. 'HARI-HARI?') */
  stamp?: string;
  /** Soft background glow colour for this scene */
  glow?: Color;
  /** Length when there is no voiceover (default: from word count) */
  durationMs?: number;
  /** Sound when the scene starts. null = silent. Default 'pop' */
  sfx?: SfxName | null;
  /** Where the presenter stands in this scene (Style 1). Default 'right'. */
  presenter?: 'left' | 'right' | 'hide';
  /** Small footer text, default 'RAJAH 01 · EMOJI' */
  footer?: string;
};

export type ExplainerConfig = {
  /** Logo sticker text, top left (shown exactly as typed, e.g. '@sifupat') */
  brand: string;
  /** Most words on screen at once (default 3) */
  maxWordsPerChunk?: number;
  /** Small fixed line near the bottom, e.g. 'Individual results may vary' */
  disclaimer?: string;
  /** Voiceover in public/, e.g. 'explainer/voiceover.mp3'. Omit to render silent with auto timing */
  voiceover?: string;
  /** Word timings from `npm run transcribe:vo`, e.g. 'explainer/captions.json' */
  captions?: string;
  /** Background music in public/ (optional) */
  music?: string;
  musicVolume?: number;
  /** Black square outline framing the picture for the whole video (subtitles sit above it) */
  frameBox?: boolean;
  /** 2D presenter (black blazer, yellow tee) in the bottom-right corner, talking with the voice */
  presenter?: boolean;
  /** Which presenter to draw: the man (default) or the woman in a yellow hijab (female voices) */
  presenterStyle?: 'man' | 'woman';
  /** Reading speed used when there is no voiceover (words per second) */
  wordsPerSecond?: number;
  scenes: Scene[];
};

export type TimedWord = {
  text: string;
  /** when the word is spoken, ms relative to the scene start */
  atMs: number;
};

export type TimedScene = {
  index: number;
  scene: Scene;
  startMs: number;
  endMs: number;
  lines: TimedWord[][];
  /** relative ms of the first / last spoken word */
  spokenStartMs: number;
  spokenEndMs: number;
};
