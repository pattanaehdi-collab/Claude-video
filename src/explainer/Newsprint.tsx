import React, {useMemo} from 'react';
import {AbsoluteFill, random} from 'remotion';
import {HEIGHT, WIDTH} from '../safe-zone';
import {CREAM} from './theme';

/**
 * Cream paper with a faint newspaper texture: paper grain, columns of "printed" lines,
 * headline blocks, halftone photo boxes and aged edges. Static, so it costs little per frame.
 * The middle is faded so titles and pictures stay easy to read.
 */
const INKY = '#3A3128';
const COLS = 4;
const MARGIN = 54;
const GUTTER = 30;
const TOP = 120;
const LINE_H = 18;

type Bar = {x: number; y: number; w: number; h: number};

const buildPage = () => {
  const colW = (WIDTH - MARGIN * 2 - GUTTER * (COLS - 1)) / COLS;
  const bars: Bar[] = [];
  const photos: Bar[] = [];
  for (let c = 0; c < COLS; c++) {
    const x = MARGIN + c * (colW + GUTTER);
    let y = TOP + 40;
    let k = 0;
    while (y < HEIGHT - 40) {
      const r = random(`n${c}-${k++}`);
      if (r < 0.06 && y < HEIGHT - 320) {
        // halftone "photo"
        const h = 160 + random(`ph${c}-${k}`) * 120;
        photos.push({x, y, w: colW, h});
        y += h + LINE_H;
      } else if (r < 0.14) {
        // headline: two thick lines
        bars.push({x, y, w: colW * (0.7 + random(`hw${c}-${k}`) * 0.3), h: 22});
        bars.push({x, y: y + 30, w: colW * (0.4 + random(`hw2${c}-${k}`) * 0.4), h: 22});
        y += 70;
      } else {
        // paragraph of body text
        const lines = 4 + Math.floor(random(`pl${c}-${k}`) * 7);
        for (let l = 0; l < lines; l++) {
          const last = l === lines - 1;
          bars.push({x, y, w: last ? colW * (0.3 + random(`lw${c}-${k}-${l}`) * 0.5) : colW, h: 6});
          y += LINE_H;
        }
        y += LINE_H * 0.8;
      }
    }
  }
  return {bars, photos, colW};
};

export const Newsprint: React.FC = () => {
  const page = useMemo(buildPage, []);
  return (
    <AbsoluteFill style={{background: CREAM}}>
      <svg width={WIDTH} height={HEIGHT} style={{position: 'absolute', inset: 0}}>
        <defs>
          <filter id="grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={7} />
            <feColorMatrix type="matrix" values="0 0 0 0 0.23  0 0 0 0 0.19  0 0 0 0 0.15  0 0 0 0.55 0" />
          </filter>
          <pattern id="dots" width={9} height={9} patternUnits="userSpaceOnUse">
            <circle cx={4.5} cy={4.5} r={2.1} fill={INKY} />
          </pattern>
          <radialGradient id="fade" cx="50%" cy="46%" r="62%">
            <stop offset="0%" stopColor="white" stopOpacity={0.25} />
            <stop offset="55%" stopColor="white" stopOpacity={0.6} />
            <stop offset="100%" stopColor="white" stopOpacity={1} />
          </radialGradient>
          <mask id="readable">
            <rect width={WIDTH} height={HEIGHT} fill="url(#fade)" />
          </mask>
          <radialGradient id="aged" cx="50%" cy="50%" r="75%">
            <stop offset="60%" stopColor="#8C6A3F" stopOpacity={0} />
            <stop offset="100%" stopColor="#8C6A3F" stopOpacity={0.16} />
          </radialGradient>
        </defs>

        <g mask="url(#readable)" opacity={0.085}>
          {/* masthead rules */}
          <rect x={MARGIN} y={TOP - 20} width={WIDTH - MARGIN * 2} height={6} fill={INKY} />
          <rect x={MARGIN} y={TOP - 8} width={WIDTH - MARGIN * 2} height={2} fill={INKY} />
          {/* column rules */}
          {Array.from({length: COLS - 1}).map((_, c) => (
            <rect key={c} x={MARGIN + (c + 1) * (page.colW + GUTTER) - GUTTER / 2 - 1} y={TOP + 30} width={2} height={HEIGHT - TOP - 60} fill={INKY} />
          ))}
          {page.bars.map((b, i) => (
            <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill={INKY} rx={1} />
          ))}
          {page.photos.map((p, i) => (
            <g key={`p${i}`}>
              <rect x={p.x} y={p.y} width={p.w} height={p.h} fill="url(#dots)" />
              <rect x={p.x} y={p.y} width={p.w} height={p.h} fill="none" stroke={INKY} strokeWidth={3} />
            </g>
          ))}
        </g>

        <rect width={WIDTH} height={HEIGHT} filter="url(#grain)" opacity={0.22} />
        <rect width={WIDTH} height={HEIGHT} fill="url(#aged)" />
      </svg>
    </AbsoluteFill>
  );
};
