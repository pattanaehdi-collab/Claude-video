import React from 'react';
import {interpolate, interpolateColors, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from '../fonts';
import {INK, MARKER, UNSPOKEN, color} from './theme';
import {normWord} from './timing';
import type {Color, TimedWord} from './types';

const MAX_WIDTH = 860;
const MAX_SIZE = 150;
const MIN_SIZE = 72;
// average width of an uppercase Montserrat Black glyph, in em
const GLYPH_EM = 0.72;
// a chunk longer than this many characters is shown on two lines
const TWO_LINE_CHARS = 15;

/** Each line is sized to fill the width, so short lines are big and long lines are small. */
const fitSize = (line: string) =>
  Math.round(Math.max(MIN_SIZE, Math.min(MAX_SIZE, MAX_WIDTH / (line.length * GLYPH_EM))));

/**
 * Splits the spoken words into chunks of at most `max` words, as evenly as possible
 * (7 words with max 3 -> 3 + 2 + 2, never 3 + 3 + 1).
 */
export const chunkWords = <T,>(words: T[], max: number): T[][] => {
  if (max <= 0 || words.length <= max) return [words];
  const n = Math.ceil(words.length / max);
  const out: T[][] = [];
  let i = 0;
  for (let c = 0; c < n; c++) {
    const size = Math.ceil((words.length - i) / (n - c));
    out.push(words.slice(i, i + size));
    i += size;
  }
  return out;
};

/** One long chunk becomes two balanced lines so the text can stay big. */
const toLines = (chunk: TimedWord[]): TimedWord[][] => {
  const text = chunk.map((w) => w.text).join(' ');
  if (chunk.length < 2 || text.length <= TWO_LINE_CHARS) return [chunk];
  let best = 1;
  let bestDiff = Infinity;
  for (let k = 1; k < chunk.length; k++) {
    const a = chunk.slice(0, k).map((w) => w.text).join(' ').length;
    const b = chunk.slice(k).map((w) => w.text).join(' ').length;
    if (Math.abs(a - b) < bestDiff) {
      bestDiff = Math.abs(a - b);
      best = k;
    }
  }
  return [chunk.slice(0, best), chunk.slice(best)];
};

const Word: React.FC<{w: TimedWord; size: number; keyColor?: string; marker: boolean}> = ({
  w,
  size,
  keyColor,
  marker,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const p = interpolate(ms, [w.atMs - 40, w.atMs + 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bump = interpolate(ms, [w.atMs - 40, w.atMs + 80, w.atMs + 230], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const markerP = spring({frame: frame - Math.round((w.atMs / 1000) * fps), fps, config: {damping: 200}, durationInFrames: 7});

  const style: React.CSSProperties = keyColor
    ? {color: keyColor, opacity: 0.42 + 0.58 * p}
    : {color: interpolateColors(p, [0, 1], [UNSPOKEN, INK])};

  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-block',
        transform: `translateY(${-bump * size * 0.06}px) scale(${1 + bump * 0.07})`,
        ...style,
      }}
    >
      {marker ? (
        <span
          style={{
            position: 'absolute',
            left: -size * 0.06,
            right: -size * 0.06,
            bottom: size * 0.04,
            height: size * 0.42,
            background: MARKER,
            transform: `scaleX(${markerP}) skewX(-8deg)`,
            transformOrigin: 'left center',
            borderRadius: size * 0.06,
            zIndex: -1,
          }}
        />
      ) : null}
      {w.text}
    </span>
  );
};

/**
 * Karaoke subtitle: only one short chunk (max `maxWords` words) is on screen at a time,
 * and it swaps to the next chunk just before its first word is spoken.
 */
export const KaraokeTitle: React.FC<{
  lines: TimedWord[][];
  colors?: Record<string, Color>;
  marker?: string[];
  maxWords?: number;
}> = ({lines, colors = {}, marker = [], maxWords = 3}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const colorMap = Object.fromEntries(Object.entries(colors).map(([k, v]) => [normWord(k), color(v)]));
  const markerSet = new Set(marker.map(normWord));

  // `|` in the script marks where a chunk may end; long parts are split evenly
  const chunks = lines.flatMap((line) => chunkWords(line, maxWords)).filter((c) => c.length);
  const LEAD = 90; // show a chunk slightly before its first word
  let idx = 0;
  chunks.forEach((c, i) => {
    if (i > 0 && ms >= c[0].atMs - LEAD) idx = i;
  });
  const chunk = chunks[idx];
  const shownAt = idx === 0 ? 0 : chunk[0].atMs - LEAD;
  const enter = spring({frame: frame - Math.round((shownAt / 1000) * fps), fps, config: {damping: 14, stiffness: 220}});

  return (
    <div
      key={idx}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        fontFamily,
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: '0.01em',
        textAlign: 'center',
        isolation: 'isolate',
        opacity: Math.min(1, enter * 1.5),
        transform: `translateY(${(1 - enter) * 34}px) scale(${0.9 + 0.1 * enter})`,
      }}
    >
      {toLines(chunk).map((line, i) => {
        const size = fitSize(line.map((w) => w.text).join(' '));
        return (
          <div key={i} style={{display: 'flex', justifyContent: 'center', flexWrap: 'wrap', columnGap: size * 0.3, fontSize: size, lineHeight: 1.06}}>
            {line.map((w, j) => {
              const n = normWord(w.text);
              return <Word key={j} w={w} size={size} keyColor={colorMap[n]} marker={markerSet.has(n)} />;
            })}
          </div>
        );
      })}
    </div>
  );
};
