import type {ThemeName} from './types';

export type Theme = {
  /** gradient: centre glow -> edges */
  mid: string;
  edge: string;
  /** neon line colour for icons / borders */
  glow: string;
  /** caption keyword colour */
  accent: string;
  /** which background to draw: classic star field, hazy "problem" or clean "fresh" */
  mood?: 'stars' | 'problem' | 'fresh';
  /** fresh mood only: what floats up the screen (default mint leaves) */
  floaters?: 'leaves' | 'softgels';
  /** fresh mood only: aurora blob colours (default brand green) */
  blobs?: string[];
};

// Sampled from the reference edit: each scene gets one dark hue, with the
// caption keyword colour chosen to contrast it.
export const THEMES: Record<ThemeName, Theme> = {
  blue: {mid: '#14438a', edge: '#040b22', glow: '#5cc8ff', accent: '#FF9BE8'},
  purple: {mid: '#4b1d80', edge: '#10052a', glow: '#d58cff', accent: '#86DDFF'},
  red: {mid: '#76152c', edge: '#1a030c', glow: '#ff6f8c', accent: '#FFD26A'},
  teal: {mid: '#0d5a56', edge: '#021514', glow: '#45f0da', accent: '#FFD26A'},
  amber: {mid: '#7d4b07', edge: '#1a0c01', glow: '#ffb54d', accent: '#86DDFF'},
  green: {mid: '#0f5c3b', edge: '#02170d', glow: '#52ffaa', accent: '#FFD26A'},
  // Problem: warm, dusty, uncomfortable
  rust: {mid: '#5c1d16', edge: '#120403', glow: '#ff7a59', accent: '#FFC15C', mood: 'problem'},
  ember: {mid: '#6a3612', edge: '#150802', glow: '#ffa24d', accent: '#FFE07A', mood: 'problem'},
  // Fresh: Velto label green + mint, clean and bright
  velto: {mid: '#11654a', edge: '#02150e', glow: '#5dffb8', accent: '#FFE27A', mood: 'fresh'},
  mint: {mid: '#0f6266', edge: '#021617', glow: '#7affe6', accent: '#FFE27A', mood: 'fresh'},
  // Fresh ocean: VTEAY label blue + golden fish-oil softgels
  ocean: {mid: '#0d4f8c', edge: '#020b1c', glow: '#5cd2ff', accent: '#FFD45C', mood: 'fresh', floaters: 'softgels', blobs: ['#5cd2ff66', '#0a2f5c', '#1f8fbf55', '#ffc84d33']},
  deepsea: {mid: '#123a78', edge: '#030716', glow: '#86b8ff', accent: '#FFD45C', mood: 'fresh', floaters: 'softgels', blobs: ['#86b8ff55', '#0b1f4d', '#2a6fd155', '#ffc84d2a']},
};

/** signature colour of the scene-change wipe */
export const WIPE_COLOR = '#7affe6';

export const THEME_CYCLE: ThemeName[] = ['blue', 'purple', 'red', 'teal', 'amber', 'green'];

export const PILL_BG = 'rgba(12,10,24,0.88)';
export const DIM_WORD = 'rgba(255,255,255,0.36)';

export const glow = (c: string, s = 1) =>
  `drop-shadow(0 0 ${4 * s}px ${c}) drop-shadow(0 0 ${12 * s}px ${c}aa) drop-shadow(0 0 ${26 * s}px ${c}55)`;
