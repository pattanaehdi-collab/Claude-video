import React, {useMemo} from 'react';
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Caption} from '@remotion/captions';
import {fontFamily} from '../fonts';
import {SAFE, SAFE_RECT} from '../safe-zone';
import {cleanWord} from '../plan';
import {DIM_WORD} from './theme';

type Page = {startMs: number; endMs: number; words: Caption[]};

/** Group words into short 2-line pages: break on punctuation, pauses or wordsPerPage. */
export const pagesFrom = (captions: Caption[], wordsPerPage: number): Page[] => {
  const out: Page[] = [];
  let cur: Caption[] = [];
  const flush = () => {
    if (!cur.length) return;
    out.push({startMs: cur[0].startMs, endMs: cur[cur.length - 1].endMs, words: cur});
    cur = [];
  };
  // ~44 characters fit in two lines at 62px inside the 850px safe width
  const MAX_CHARS = 44;
  const len = (ws: Caption[]) => ws.map((w) => w.text.trim()).join(' ').length;
  captions.forEach((c, i) => {
    const next = captions[i + 1];
    // start a new page before this word if it would push the page past two lines
    if (cur.length && len([...cur, c]) > MAX_CHARS) flush();
    cur.push(c);
    const punct = /[.!?,;:]$/.test(c.text.trim());
    const pause = next && next.startMs - c.endMs > 450;
    // don't leave a sentence's last word alone on the next page
    const nextEndsSentence = next && /[.!?]$/.test(next.text.trim()) && len([...cur, next]) <= MAX_CHARS;
    const endsSentence = /[.!?]$/.test(c.text.trim());
    if (endsSentence || (punct && cur.length >= 2) || pause || (cur.length >= wordsPerPage && !nextEndsSentence)) flush();
  });
  flush();
  return out;
};

const PageView: React.FC<{page: Page; keywords: Set<string>; accentAt: (ms: number) => string}> = ({
  page,
  keywords,
  accentAt,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = page.startMs + (frame / fps) * 1000;
  const enter = interpolate(frame, [0, 6], [0, 1], {extrapolateRight: 'clamp'});
  const accent = accentAt(page.startMs);

  return (
    <div
      style={{
        position: 'absolute',
        // bottom of the safe area, under the icons/graphics
        bottom: SAFE.bottom + 20,
        alignContent: 'flex-end',
        left: SAFE_RECT.x,
        width: SAFE_RECT.width,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '0 16px',
        fontFamily,
        fontWeight: 800,
        fontSize: 62,
        lineHeight: 1.22,
        textAlign: 'center',
        opacity: enter,
        filter: `blur(${(1 - enter) * 10}px)`,
        transform: `translateY(${(1 - enter) * -14}px)`,
      }}
    >
      {page.words.map((w, i) => {
        const spoken = ms >= w.startMs;
        const isKey = keywords.has(cleanWord(w.text));
        const pop = spoken
          ? spring({frame: frame - ((w.startMs - page.startMs) / 1000) * fps, fps, config: {damping: 12, stiffness: 260}, durationInFrames: 8})
          : 0;
        const lit = interpolate(pop, [0, 1], [0, 1]);
        const color = !spoken ? DIM_WORD : isKey ? accent : 'white';
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              color,
              transform: `translateY(${isKey ? -4 * lit : 0}px) scale(${isKey ? 1 + 0.06 * Math.sin(lit * Math.PI) + 0.02 : 1})`,
              textShadow: spoken
                ? isKey
                  ? `0 0 10px ${accent}cc, 0 0 26px ${accent}88, 0 3px 10px rgba(0,0,0,0.6)`
                  : '0 3px 12px rgba(0,0,0,0.65)'
                : '0 2px 8px rgba(0,0,0,0.4)',
            }}
          >
            {w.text.trim()}
          </span>
        );
      })}
    </div>
  );
};

export const Captions2: React.FC<{
  captions: Caption[];
  keywords: string[];
  wordsPerPage: number;
  accentAt: (ms: number) => string;
}> = ({captions, keywords, wordsPerPage, accentAt}) => {
  const {fps} = useVideoConfig();
  const pages = useMemo(() => pagesFrom(captions, wordsPerPage), [captions, wordsPerPage]);
  const keySet = useMemo(() => new Set(keywords.map((k) => cleanWord(k))), [keywords]);
  return (
    <AbsoluteFill>
      {pages.map((p, i) => {
        const next = pages[i + 1];
        // Hold the line on screen until the next one (max 1.2 s of silence).
        const endMs = next ? Math.min(next.startMs, p.endMs + 1200) : p.endMs + 1200;
        const from = Math.round((p.startMs / 1000) * fps);
        const dur = Math.max(1, Math.round((endMs / 1000) * fps) - from);
        return (
          <Sequence key={i} from={Math.max(0, from)} durationInFrames={dur} layout="none">
            <PageView page={p} keywords={keySet} accentAt={accentAt} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
