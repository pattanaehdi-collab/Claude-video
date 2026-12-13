import React from 'react';
import {interpolate, interpolateColors, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from '../fonts';
import {INK, MARKER, UNSPOKEN, color} from './theme';
import {normWord} from './timing';
import type {Color, TimedWord} from './types';

const MAX_WIDTH = 860;
const MAX_SIZE = 132;
const MIN_SIZE = 64;
// average width of an uppercase Montserrat Black glyph, in em
const GLYPH_EM = 0.7;

/** Each line is sized to fill the width, so short lines are big and long lines are small. */
const fitSize = (line: string) =>
  Math.round(Math.max(MIN_SIZE, Math.min(MAX_SIZE, MAX_WIDTH / (line.length * GLYPH_EM))));

const Word: React.FC<{w: TimedWord; size: number; keyColor?: string; marker: boolean}> = ({
  w,
  size,
  keyColor,
  marker,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const p = interpolate(ms, [w.atMs - 40, w.atMs + 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const bump = interpolate(ms, [w.atMs - 40, w.atMs + 90, w.atMs + 260], [0, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const markerP = spring({frame: frame - Math.round((w.atMs / 1000) * fps), fps, config: {damping: 200}, durationInFrames: 8});

  const style: React.CSSProperties = keyColor
    ? {color: keyColor, opacity: 0.42 + 0.58 * p}
    : {color: interpolateColors(p, [0, 1], [UNSPOKEN, INK])};

  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-block',
        transform: `translateY(${-bump * size * 0.06}px) scale(${1 + bump * 0.06})`,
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

export const KaraokeTitle: React.FC<{
  lines: TimedWord[][];
  colors?: Record<string, Color>;
  marker?: string[];
}> = ({lines, colors = {}, marker = []}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 16, stiffness: 160}});
  const colorMap = Object.fromEntries(Object.entries(colors).map(([k, v]) => [normWord(k), color(v)]));
  const markerSet = new Set(marker.map(normWord));

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
        fontFamily,
        fontWeight: 900,
        textTransform: 'uppercase',
        letterSpacing: '0.01em',
        textAlign: 'center',
        isolation: 'isolate',
        opacity: enter,
        transform: `translateY(${(1 - enter) * 40}px)`,
      }}
    >
      {lines.map((line, i) => {
        const size = fitSize(line.map((w) => w.text).join(' '));
        return (
          <div key={i} style={{display: 'flex', justifyContent: 'center', flexWrap: 'wrap', columnGap: size * 0.3, fontSize: size, lineHeight: 1.08}}>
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
