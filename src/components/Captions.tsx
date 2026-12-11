import React, {useMemo} from 'react';
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {createTikTokStyleCaptions, type Caption, type TikTokPage} from '@remotion/captions';
import {COLORS, fontFamily} from '../fonts';
import {HEIGHT, SAFE, SAFE_RECT} from '../safe-zone';
import {cleanWord} from '../plan';

const Page: React.FC<{page: TikTokPage; keywords: Set<string>}> = ({page, keywords}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = page.startMs + (frame / fps) * 1000;
  const enter = spring({frame, fps, config: {damping: 12, stiffness: 220}, durationInFrames: 8});

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          left: SAFE_RECT.x,
          width: SAFE_RECT.width,
          bottom: SAFE.bottom + 60,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'flex-end',
          gap: '0 18px',
          fontFamily,
          fontWeight: 900,
          fontSize: 76,
          lineHeight: 1.12,
          textTransform: 'uppercase',
          textAlign: 'center',
          transform: `scale(${interpolate(enter, [0, 1], [0.85, 1])})`,
          opacity: enter,
        }}
      >
        {page.tokens.map((t, i) => {
          const active = ms >= t.fromMs && ms < t.toMs;
          const isKey = keywords.has(cleanWord(t.text));
          const pop = active
            ? spring({frame: frame - ((t.fromMs - page.startMs) / 1000) * fps, fps, config: {damping: 10, stiffness: 300}, durationInFrames: 6})
            : 0;
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                color: active ? COLORS.dark : isKey ? COLORS.keyword : COLORS.white,
                background: active ? COLORS.accent : 'transparent',
                borderRadius: 14,
                padding: '0 10px',
                transform: `scale(${1 + 0.08 * pop}) rotate(${active ? -2 : 0}deg)`,
                WebkitTextStroke: active ? '0px' : '10px black',
                paintOrder: 'stroke fill',
                textShadow: active ? 'none' : '0 6px 14px rgba(0,0,0,0.55)',
              }}
            >
              {t.text.trim()}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const Captions: React.FC<{captions: Caption[]; keywords: string[]}> = ({captions, keywords}) => {
  const {fps} = useVideoConfig();
  const {pages} = useMemo(
    () => createTikTokStyleCaptions({captions, combineTokensWithinMilliseconds: 1000}),
    [captions],
  );
  const keySet = useMemo(() => new Set(keywords), [keywords]);

  return (
    <AbsoluteFill style={{height: HEIGHT}}>
      {pages.map((page, i) => {
        const next = pages[i + 1];
        const endMs = next ? next.startMs : page.startMs + page.durationMs;
        const from = Math.round((page.startMs / 1000) * fps);
        const dur = Math.max(1, Math.round((endMs / 1000) * fps) - from);
        return (
          <Sequence key={i} from={from} durationInFrames={dur} layout="none">
            <Page page={page} keywords={keySet} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
