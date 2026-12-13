import type {Color} from './types';

export const CREAM = '#F3EFE6';
export const INK = '#1C1A2B'; // spoken words, outlines
export const UNSPOKEN = '#B8B3AA'; // words not spoken yet
export const BLUE = '#3B5BDB'; // progress bar, footer
export const MARKER = '#FFE14D'; // highlighter

const PALETTE: Record<string, string> = {
  green: '#1FAF5A',
  red: '#E5362F',
  orange: '#F28A1E',
  yellow: '#F2B705',
  purple: '#9B5DE5',
  blue: '#3B6FE0',
  pink: '#EE5A9B',
  teal: '#13A8A0',
  gray: '#8A8794',
};

export const color = (c: Color | undefined, fallback = INK): string =>
  !c ? fallback : c.startsWith('#') ? c : (PALETTE[c] ?? fallback);

/** Thick black sticker outline + soft hard-edged shadow, for emojis and images. */
export const STICKER_FILTER = [
  'drop-shadow(5px 0 0 #1C1A2B)',
  'drop-shadow(-5px 0 0 #1C1A2B)',
  'drop-shadow(0 5px 0 #1C1A2B)',
  'drop-shadow(0 -5px 0 #1C1A2B)',
  'drop-shadow(12px 14px 0 rgba(28,26,43,0.16))',
].join(' ');

export const HARD_SHADOW = '12px 14px 0 rgba(28,26,43,0.16)';

export const EMOJI_FONT = '"Noto Color Emoji", "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
export const MONO_FONT = '"DejaVu Sans Mono", "Menlo", "Consolas", monospace';
