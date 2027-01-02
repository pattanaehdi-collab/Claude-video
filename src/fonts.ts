import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// Montserrat (SIL Open Font License) bundled locally so renders work offline.
export const fontFamily = 'Montserrat';

loadFont({
  family: fontFamily,
  url: staticFile('fonts/Montserrat-latin.woff2'),
  weight: '100 900',
  format: 'woff2',
});

export const COLORS = {
  accent: '#FFE600', // active word
  keyword: '#2BFF88', // highlighted keywords / numbers
  brand: '#FF2D55',
  white: '#FFFFFF',
  dark: '#111111',
};

// Amiri (SIL Open Font License), Arabic naskh, for mushaf pages.
export const arabicFont = 'Amiri';
loadFont({
  family: arabicFont,
  url: staticFile('fonts/Amiri-arabic.woff2'),
  weight: '400',
  format: 'woff2',
});
