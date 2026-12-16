import type {ThemeName} from './types';

export type Theme = {
  /** gradient: centre glow -> edges */
  mid: string;
  edge: string;
  /** neon line colour for icons / borders */
  glow: string;
  /** caption keyword colour */
  accent: string;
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
};

export const THEME_CYCLE: ThemeName[] = ['blue', 'purple', 'red', 'teal', 'amber', 'green'];

export const PILL_BG = 'rgba(12,10,24,0.88)';
export const DIM_WORD = 'rgba(255,255,255,0.36)';

export const glow = (c: string, s = 1) =>
  `drop-shadow(0 0 ${4 * s}px ${c}) drop-shadow(0 0 ${12 * s}px ${c}aa) drop-shadow(0 0 ${26 * s}px ${c}55)`;
