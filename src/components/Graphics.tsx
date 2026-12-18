import React from 'react';
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {COLORS, fontFamily} from '../fonts';
import {SAFE, SAFE_RECT} from '../safe-zone';
import type {Callout, EditPlan} from '../types';

const msToF = (ms: number, fps: number) => Math.round((ms / 1000) * fps);

const useInOut = (durationInFrames: number) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 11, stiffness: 200}});
  const exit = interpolate(frame, [durationInFrames - 7, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return {enter, exit, frame};
};

/** Big hook title at the top of the safe area for the first seconds. */
const Hook: React.FC<{text: string; durationInFrames: number}> = ({text, durationInFrames}) => {
  const {enter, exit, frame} = useInOut(durationInFrames);
  const wobble = Math.sin(frame / 6) * 1.2;
  return (
    <div
      style={{
        position: 'absolute',
        top: SAFE.top + 40,
        left: SAFE_RECT.x,
        width: SAFE_RECT.width,
        display: 'flex',
        justifyContent: 'center',
        opacity: exit,
        transform: `translateY(${interpolate(enter, [0, 1], [-120, 0])}px) scale(${interpolate(enter, [0, 1], [0.6, 1])}) rotate(${-2 + wobble}deg)`,
      }}
    >
      <div
        style={{
          background: COLORS.white,
          color: COLORS.dark,
          fontFamily,
          fontWeight: 900,
          fontSize: 64,
          lineHeight: 1.1,
          padding: '22px 34px',
          borderRadius: 26,
          textAlign: 'center',
          textTransform: 'uppercase',
          boxShadow: `12px 12px 0 ${COLORS.brand}`,
          maxWidth: SAFE_RECT.width - 30,
        }}
      >
        {text}
      </div>
    </div>
  );
};

/** Sticker-style callout with optional emoji. */
const CalloutView: React.FC<{c: Callout; durationInFrames: number}> = ({c, durationInFrames}) => {
  const {enter, exit, frame} = useInOut(durationInFrames);
  const top =
    c.position === 'header' ? SAFE.top + 40 : c.position === 'middle' ? SAFE.top + 420 : c.position === 'lower' ? SAFE.top + 640 : SAFE.top + 260;
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: SAFE_RECT.x,
        width: SAFE_RECT.width,
        display: 'flex',
        justifyContent: 'center',
        opacity: exit,
        transform: `scale(${enter}) rotate(${interpolate(enter, [0, 1], [-12, 3])}deg)`,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          background: c.color ?? COLORS.brand,
          color: COLORS.white,
          fontFamily,
          fontWeight: 900,
          fontSize: 54,
          padding: '16px 32px',
          borderRadius: 999,
          textTransform: 'uppercase',
          border: '6px solid white',
          boxShadow: '0 14px 30px rgba(0,0,0,0.35)',
        }}
      >
        {c.emoji ? (
          <span style={{fontSize: 64, transform: `translateY(${Math.sin(frame / 4) * 4}px)`}}>{c.emoji}</span>
        ) : null}
        <span>{c.text}</span>
      </div>
    </div>
  );
};

/** End-card call to action above the bottom unsafe area. */
const Cta: React.FC<{text: string; durationInFrames: number}> = ({text, durationInFrames}) => {
  const {enter, frame} = useInOut(durationInFrames + 100);
  const pulse = 1 + Math.sin(frame / 5) * 0.03;
  return (
    <div
      style={{
        position: 'absolute',
        top: SAFE.top + 40,
        left: SAFE_RECT.x,
        width: SAFE_RECT.width,
        display: 'flex',
        justifyContent: 'center',
        transform: `translateY(${interpolate(enter, [0, 1], [-200, 0])}px) scale(${pulse})`,
      }}
    >
      <div
        style={{
          background: COLORS.brand,
          color: COLORS.white,
          fontFamily,
          fontWeight: 900,
          fontSize: 58,
          padding: '22px 40px',
          borderRadius: 24,
          textTransform: 'uppercase',
          textAlign: 'center',
          boxShadow: '0 16px 36px rgba(0,0,0,0.4)',
        }}
      >
        {text} 👆
      </div>
    </div>
  );
};

/** Thin progress bar along the top edge of the safe area. */
const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return (
    <div
      style={{
        position: 'absolute',
        top: SAFE.top - 18,
        left: SAFE_RECT.x,
        width: SAFE_RECT.width,
        height: 8,
        borderRadius: 8,
        background: 'rgba(255,255,255,0.25)',
        overflow: 'hidden',
      }}
    >
      <div style={{width: `${(frame / durationInFrames) * 100}%`, height: '100%', background: COLORS.accent}} />
    </div>
  );
};

export const Graphics: React.FC<{plan: EditPlan}> = ({plan}) => {
  const {fps, durationInFrames} = useVideoConfig();
  return (
    <AbsoluteFill>
      <Progress />
      {plan.hook ? (
        <Sequence from={msToF(plan.hook.startMs, fps)} durationInFrames={msToF(plan.hook.endMs - plan.hook.startMs, fps)} layout="none">
          <Hook text={plan.hook.text} durationInFrames={msToF(plan.hook.endMs - plan.hook.startMs, fps)} />
        </Sequence>
      ) : null}
      {plan.callouts.map((c, i) => {
        const d = msToF(c.endMs - c.startMs, fps);
        return (
          <Sequence key={i} from={msToF(c.startMs, fps)} durationInFrames={d} layout="none">
            <CalloutView c={c} durationInFrames={d} />
          </Sequence>
        );
      })}
      {plan.cta ? (
        <Sequence from={msToF(plan.cta.startMs, fps)} durationInFrames={durationInFrames - msToF(plan.cta.startMs, fps)} layout="none">
          <Cta text={plan.cta.text} durationInFrames={durationInFrames - msToF(plan.cta.startMs, fps)} />
        </Sequence>
      ) : null}
    </AbsoluteFill>
  );
};
