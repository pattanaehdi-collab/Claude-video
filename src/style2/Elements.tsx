import React from 'react';
import {Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {fontFamily} from '../fonts';
import {StickerIcon, STICKERS} from './StickerIcon';
import {NeonIcon} from './NeonIcon';
import {PILL_BG, glow, type Theme} from './theme';
import type {S2Item} from './types';

const msToF = (ms: number, fps: number) => Math.round((ms / 1000) * fps);

/** All scene icons are drawn this much bigger than the size written in the plan. */
export const ICON_SCALE = 1.25;

/** Fade-out helper for items that have an endMs. Frames are scene-relative. */
const useLife = (startF: number, endF: number | undefined) => {
  const frame = useCurrentFrame();
  if (endF === undefined) return 1;
  return interpolate(frame, [endF - 6, endF], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
};

export const NeonPill: React.FC<{text: string; color: string; delay: number; size?: number}> = ({
  text,
  color,
  delay,
  size = 34,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: frame - delay, fps, config: {damping: 11, stiffness: 220}});
  return (
    <div
      style={{
        fontFamily,
        fontWeight: 800,
        fontSize: size,
        color: 'white',
        background: PILL_BG,
        border: `${Math.max(3, size / 10)}px solid ${color}`,
        borderRadius: 999,
        padding: `${size * 0.22}px ${size * 0.7}px`,
        whiteSpace: 'nowrap',
        boxShadow: `0 0 14px ${color}, 0 0 34px ${color}66, inset 0 0 10px ${color}55`,
        transform: `scale(${interpolate(p, [0, 1], [0.3, 1])})`,
        opacity: Math.min(1, p * 1.6),
      }}
    >
      {text}
    </div>
  );
};

export const NeonBar: React.FC<{
  width: number;
  from: number;
  to: number;
  color: string;
  delay: number;
  durF: number;
  label?: string;
}> = ({width, from, to, color, delay, durF, label}) => {
  const frame = useCurrentFrame();
  const v = interpolate(frame - delay, [0, durF], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const appear = interpolate(frame - delay, [-6, 0], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const h = 46;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, opacity: appear}}>
      <div
        style={{
          width,
          height: h,
          borderRadius: h,
          border: '4px solid rgba(255,255,255,0.75)',
          background: 'rgba(10,6,20,0.85)',
          boxShadow: `0 0 18px ${color}66`,
          padding: 5,
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            width: `${Math.max(0, Math.min(1, v)) * 100}%`,
            height: '100%',
            borderRadius: h,
            background: `linear-gradient(90deg, ${color}, #fff6d0)`,
            boxShadow: `0 0 16px ${color}`,
          }}
        />
      </div>
      {label ? (
        <div
          style={{
            fontFamily,
            fontWeight: 900,
            fontSize: 38,
            letterSpacing: 1,
            color,
            textShadow: `0 0 12px ${color}, 0 0 28px ${color}88`,
          }}
        >
          {label}
        </div>
      ) : null}
    </div>
  );
};

const Counter: React.FC<{from: number; to: number; delay: number; durF: number; caption?: string; color: string; size?: number}> = ({
  size = 200,
  from,
  to,
  delay,
  durF,
  caption,
  color,
}) => {
  const frame = useCurrentFrame();
  const v = Math.round(
    interpolate(frame - delay, [0, durF], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
  );
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: 26 * (size / 200),
        border: `6px solid ${color}`,
        boxShadow: `0 0 18px ${color}, inset 0 0 16px ${color}66`,
        background: 'rgba(20,5,15,0.7)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily,
        color: 'white',
      }}
    >
      {caption ? <div style={{fontSize: 24, fontWeight: 800, letterSpacing: 2}}>{caption}</div> : null}
      <div style={{fontSize: 92 * (size / 200), fontWeight: 900, lineHeight: 1}}>{v}</div>
    </div>
  );
};

/** "Follow" end card: neon user-plus circle, Follow pill, "Link di bawah" pill with arrow. */
const FollowCta: React.FC<{theme: Theme; delay: number; handle?: string}> = ({theme, delay}) => {
  const frame = useCurrentFrame();
  const bob = Math.sin((frame - delay) / 7) * 10;
  return (
    <>
      <div style={{position: 'absolute', left: 540 - 140, top: 670 - 140}}>
        <NeonIcon name="follow" size={280} color={theme.glow} delay={delay} />
      </div>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 840, display: 'flex', justifyContent: 'center'}}>
        <NeonPill text="Follow" color={theme.accent} delay={delay + 8} size={40} />
      </div>
      <div style={{position: 'absolute', left: 110, top: 1030, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
        <NeonPill text="Link di bawah" color={theme.glow} delay={delay + 14} size={30} />
        <div style={{transform: `translateY(${bob}px)`}}>
          <NeonIcon name="arrowDown" size={70} color={theme.glow} delay={delay + 18} />
        </div>
      </div>
    </>
  );
};

/** Renders one scene item. `sceneStartMs` converts absolute times to scene-relative frames. */
export const SceneItem: React.FC<{item: S2Item; theme: Theme; sceneStartMs: number}> = ({item, theme, sceneStartMs}) => {
  const {fps} = useVideoConfig();
  const rel = (ms: number) => msToF(ms - sceneStartMs, fps);
  const delay = rel(item.atMs);
  const endF = 'endMs' in item && item.endMs !== undefined ? rel(item.endMs) : undefined;
  const life = useLife(delay, endF);
  const frame = useCurrentFrame();
  if (frame < delay - 8) return null;

  const at = (x: number, y: number, child: React.ReactNode) => (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: 'translate(-50%, -50%)',
        opacity: life,
      }}
    >
      {child}
    </div>
  );

  switch (item.type) {
    case 'icon': {
      const color = item.color ?? theme.glow;
      if (item.sticker && STICKERS[item.name]) {
        // sticker: hard cut in/out, springy pop with overshoot, then a gentle wobble and bob
        if (frame < delay || (endF !== undefined && frame >= endF)) return null;
        const st = frame - delay;
        const pop = spring({frame: st, fps, config: {damping: 9, stiffness: 180, mass: 0.7}});
        const amp = item.shake ? Math.min(1, 0.35 + st / 30) : 0;
        const rot = item.shake ? Math.sin(st * 1.9) * 9 * amp : Math.sin(st / 9) * 3;
        const dx = item.shake ? Math.sin(st * 2.7) * 10 * amp : 0;
        const dy = item.shake ? 0 : Math.sin(st / 11) * 8;
        const sz = (item.size ?? 240) * ICON_SCALE;
        return (
          <div style={{position: 'absolute', left: item.x, top: item.y, transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${interpolate(pop, [0, 1], [0.3, 1])})`}}>
            <StickerIcon name={item.name} size={sz} color={item.name === 'suppBottle' ? item.color : undefined} label={item.text} />
          </div>
        );
      }
      const hardCut = item.shake || item.instant;
      if (hardCut && (frame < delay || (endF !== undefined && frame >= endF))) return null;
      // shaken bottle: jiggle that gets stronger until the cut
      const t = frame - delay;
      const amp = item.shake ? Math.min(1, 0.35 + t / 30) : 0;
      const jiggle = item.shake ? `rotate(${Math.sin(t * 1.9) * 9 * amp}deg) translateX(${Math.sin(t * 2.7) * 10 * amp}px)` : undefined;
      return (
        <div style={{position: 'absolute', left: item.x, top: item.y, transform: 'translate(-50%, -50%)', opacity: hardCut ? 1 : life}}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, transform: jiggle}}>
          <div style={{position: 'relative'}}>
            <NeonIcon name={item.name} size={(item.size ?? 240) * ICON_SCALE} color={color} delay={delay} instant={item.instant} />
            {item.text ? (
              <div
                style={{
                  position: 'absolute',
                  left: '26%',
                  width: '48%',
                  top: '63%',
                  transform: 'translateY(-50%)',
                  textAlign: 'center',
                  fontFamily,
                  fontWeight: 900,
                  lineHeight: 1.05,
                  fontSize: (item.size ?? 240) * ICON_SCALE * (item.text.length > 8 ? 0.068 : item.text.length > 6 ? 0.08 : 0.095),
                  color: 'white',
                  textShadow: `0 0 10px ${color}, 0 0 22px ${color}`,
                  opacity: interpolate(frame - delay, [10, 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
                }}
              >
                {item.text}
              </div>
            ) : null}
          </div>
          {item.label ? <NeonPill text={item.label} color={color} delay={delay + 10} size={30} /> : null}
        </div>
        </div>
      );
    }
    case 'image': {
      // hard cut: pictures swap instantly (no fade overlap)
      if (frame < delay || (endF !== undefined && frame >= endF)) return null;
      const pop = spring({frame: frame - delay, fps, config: {damping: 13, stiffness: 170}});
      return (
        <div style={{position: 'absolute', left: item.x, top: item.y, transform: 'translate(-50%, -50%)'}}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
          <div
            style={{
              width: item.w,
              height: item.h,
              borderRadius: 34,
              overflow: 'hidden',
              border: '12px solid #ffffff',
              boxShadow: `0 0 0 4px ${theme.glow}, 0 0 50px ${theme.glow}99, 0 24px 60px rgba(0,0,0,0.55)`,
              transform: `scale(${interpolate(pop, [0, 1], [0.6, 1])}) rotate(${(item.tilt ?? 0) * pop}deg)`,
              position: 'relative',
            }}
          >
            {item.src ? (
              item.src.endsWith('.mp4') ? (
                <Sequence from={delay} layout="none">
                  <OffthreadVideo src={staticFile(item.src)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                </Sequence>
              ) : (
                <Img src={staticFile(item.src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
              )
            ) : (
              <div style={{width: '100%', height: '100%', background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
                {item.icon ? (
                  <NeonIcon name={item.icon} size={Math.min(item.w, item.h) * 0.78} color={item.iconColor ?? '#2b3a67'} delay={delay} fill="rgba(255,190,150,0.35)" flat />
                ) : null}
              </div>
            )}
            {item.stamp ? (
                  <div
                    style={{
                      position: 'absolute',
                      right: 30,
                      bottom: 34,
                      transform: `rotate(-10deg) scale(${interpolate(spring({frame: frame - delay - 6, fps, config: {damping: 9, stiffness: 220}}), [0, 1], [2.2, 1])})`,
                      opacity: frame - delay >= 6 ? 0.92 : 0,
                      border: '7px solid #e8283e',
                      borderRadius: 10,
                      padding: '2px 18px',
                      color: '#e8283e',
                      fontFamily,
                      fontWeight: 900,
                      fontSize: 64,
                      letterSpacing: 2,
                    }}
                  >
                    {item.stamp}
                  </div>
                ) : null}
          </div>
          {item.label ? <NeonPill text={item.label} color={theme.accent} delay={delay + 3} size={54} /> : null}
        </div>
        </div>
      );
    }
    case 'pill':
      return at(item.x, item.y, <NeonPill text={item.text} color={item.color ?? theme.accent} delay={delay} size={item.size} />);
    case 'bar':
      return at(
        item.x,
        item.y,
        <NeonBar
          width={item.width ?? 300}
          from={item.from ?? 0}
          to={item.to}
          color={item.color ?? theme.accent}
          delay={delay}
          durF={msToF(item.durMs ?? 700, fps)}
          label={item.label}
        />,
      );
    case 'counter':
      return at(
        item.x,
        item.y,
        <Counter from={item.from} to={item.to} delay={delay} durF={msToF(item.durMs, fps)} caption={item.caption} color={item.color ?? theme.glow} size={item.size} />,
      );
    case 'follow':
      return <FollowCta theme={theme} delay={delay} handle={item.handle} />;
  }
};

export {glow};
