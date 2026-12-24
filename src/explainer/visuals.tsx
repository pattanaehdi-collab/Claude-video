import React from 'react';
import {
  Easing,
  Img,
  OffthreadVideo,
  interpolate,
  interpolateColors,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {fontFamily} from '../fonts';
import {EMOJI_FONT, HARD_SHADOW, INK, MONO_FONT, STICKER_FILTER, color} from './theme';
import type {Visual, TimedWord} from './types';
import {Illustration} from './illustrations';

/** Timing info a visual can sync to (ms, relative to scene start). */
/** Timing of the scene for a visual; all ms are relative to the scene start. */
export type VisualCtx = {durMs: number; spokenStartMs: number; spokenEndMs: number; numberAtMs: number; words: TimedWord[]};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const useMs = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {frame, fps, ms: (frame / fps) * 1000};
};

const usePop = (delayMs = 0) => {
  const {frame, fps} = useMs();
  return spring({frame: frame - Math.round((delayMs / 1000) * fps), fps, config: {damping: 11, stiffness: 170}});
};

/** Value that animates from -> to while the line is being spoken. */
const useProgressValue = (from: number, to: number, ctx: VisualCtx) => {
  const {ms} = useMs();
  const span = Math.max(400, ctx.spokenEndMs - ctx.spokenStartMs);
  const a = ctx.spokenStartMs + span * 0.25;
  return interpolate(ms, [a, a + Math.max(600, span * 0.7)], [from, to], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
};

const Emoji: React.FC<{e: string; size: number; style?: React.CSSProperties}> = ({e, size, style}) => (
  <span style={{fontFamily: EMOJI_FONT, fontSize: size, lineHeight: 1, filter: STICKER_FILTER, display: 'inline-block', ...style}}>
    {e}
  </span>
);

const animTransform = (anim: string | undefined, frame: number, durFrames: number) => {
  switch (anim) {
    case 'bounce':
      return `translateY(${-Math.abs(Math.sin(frame / 7)) * 34}px)`;
    case 'wiggle':
      return `rotate(${Math.sin(frame / 3.5) * 9}deg)`;
    case 'float':
      return `translateY(${Math.sin(frame / 14) * 16}px)`;
    case 'droop': {
      const d = interpolate(frame, [durFrames * 0.2, durFrames * 0.8], [0, 1], {...clamp, easing: Easing.out(Easing.quad)});
      return `rotate(${-28 * d}deg) translateY(${d * 30}px)`;
    }
    default:
      return '';
  }
};

const EmojiVisual: React.FC<{v: Extract<Visual, {type: 'emoji'}>; ctx: VisualCtx}> = ({v, ctx}) => {
  const {frame, fps} = useMs();
  const pop = usePop();
  return (
    <div style={{transform: `scale(${pop}) ${animTransform(v.anim, frame, (ctx.durMs / 1000) * fps)}`, transformOrigin: '50% 90%'}}>
      <Emoji e={v.emoji} size={380} />
    </div>
  );
};

const ImageVisual: React.FC<{v: Extract<Visual, {type: 'image'}>; ctx: VisualCtx}> = ({v, ctx}) => {
  const {frame, fps} = useMs();
  const pop = usePop();
  return (
    <div style={{transform: `scale(${pop}) ${animTransform(v.anim, frame, (ctx.durMs / 1000) * fps)}`}}>
      <Img src={staticFile(v.src)} style={{height: v.height ?? 460, filter: STICKER_FILTER}} />
    </div>
  );
};

const RedCross: React.FC<{size: number; p: number}> = ({size, p}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{transform: `scale(${p}) rotate(${(1 - p) * -30}deg)`}}>
    {['M18 18 L82 82', 'M82 18 L18 82'].map((d) => (
      <g key={d}>
        <path d={d} stroke={INK} strokeWidth={22} strokeLinecap="round" />
        <path d={d} stroke="#E5362F" strokeWidth={13} strokeLinecap="round" />
      </g>
    ))}
  </svg>
);

const EmojiRowVisual: React.FC<{v: Extract<Visual, {type: 'emojiRow'}>; ctx: VisualCtx}> = ({v, ctx}) => {
  const {frame, fps} = useMs();
  const n = v.items.length;
  // count glyphs (an item can be two emojis, e.g. '🚫🍬'); emoji glyphs are ~1.2em wide
  const seg = new Intl.Segmenter();
  const units = v.items.reduce((a, e) => a + [...seg.segment(e)].length, 0) + (v.cross ? 0.9 : 0);
  const size = Math.min(220, 820 / (units * 1.35));
  const span = Math.max(600, ctx.spokenEndMs - ctx.spokenStartMs);
  const crossP = spring({frame: frame - Math.round(((ctx.spokenEndMs - 100) / 1000) * fps), fps, config: {damping: 10, stiffness: 200}});
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: size * 0.18}}>
      {v.items.map((e, i) => {
        const at = ctx.spokenStartMs + (span * 0.8 * i) / n;
        const p = spring({frame: frame - Math.round((at / 1000) * fps), fps, config: {damping: 11, stiffness: 180}});
        return <Emoji key={i} e={e} size={size} style={{transform: `scale(${p})`}} />;
      })}
      {v.cross ? <RedCross size={size * 1.05} p={crossP} /> : null}
    </div>
  );
};

const SwarmVisual: React.FC<{v: Extract<Visual, {type: 'swarm'}>}> = ({v}) => {
  const {frame} = useMs();
  const items = Array.isArray(v.emoji) ? v.emoji : [v.emoji];
  const count = v.count ?? 11;
  const W = 1000;
  return (
    <div style={{position: 'relative', width: W, height: 520, overflow: 'visible'}}>
      {Array.from({length: count}).map((_, i) => {
        const speed = 3 + random(`s${i}`) * 3;
        const x = ((random(`x${i}`) * (W + 200) + frame * speed) % (W + 200)) - 150;
        const y = 30 + (i / count) * 420 + Math.sin(frame / 5 + i) * 14;
        const appear = interpolate(frame, [i * 1.5, i * 1.5 + 8], [0, 1], clamp);
        return (
          <Emoji
            key={i}
            e={items[i % items.length]}
            size={100}
            style={{position: 'absolute', left: x, top: y, transform: `scale(${appear}) rotate(${Math.sin(frame / 4 + i) * 10}deg)`}}
          />
        );
      })}
    </div>
  );
};

const Badge: React.FC<{text: string; p?: number; style?: React.CSSProperties}> = ({text, p = 1, style}) => (
  <div
    style={{
      fontFamily,
      fontWeight: 900,
      fontSize: 34,
      color: INK,
      background: 'white',
      border: `5px solid ${INK}`,
      borderRadius: 999,
      padding: '12px 30px',
      boxShadow: HARD_SHADOW,
      whiteSpace: 'nowrap',
      textTransform: 'uppercase',
      transform: `scale(${p})`,
      ...style,
    }}
  >
    {text}
  </div>
);

const ElementVisual: React.FC<{v: Extract<Visual, {type: 'element'}>; ctx: VisualCtx}> = ({v, ctx}) => {
  const pop = usePop();
  const badgeP = usePop(ctx.spokenStartMs + (ctx.spokenEndMs - ctx.spokenStartMs) * 0.5);
  const sideP = usePop(250);
  const {frame} = useMs();
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 50}}>
      <div
        style={{
          width: 330,
          height: 330,
          borderRadius: 26,
          border: `8px solid ${INK}`,
          background: 'linear-gradient(160deg, #6A7180, #474D5A)',
          boxShadow: HARD_SHADOW,
          color: 'white',
          fontFamily,
          fontWeight: 900,
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${pop}) rotate(${-4 + Math.sin(frame / 20) * 1.5}deg)`,
        }}
      >
        {v.number !== undefined ? <div style={{position: 'absolute', top: 18, left: 24, fontSize: 38}}>{v.number}</div> : null}
        <div style={{fontSize: v.symbol.length > 2 ? 110 : 150, letterSpacing: '-0.02em'}}>{v.symbol}</div>
        {v.name ? <div style={{position: 'absolute', bottom: 20, fontSize: 30, letterSpacing: '0.12em'}}>{v.name}</div> : null}
      </div>
      {v.sideEmoji || v.badge ? (
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40}}>
          {v.sideEmoji ? <Emoji e={v.sideEmoji} size={190} style={{transform: `scale(${sideP})`}} /> : null}
          {v.badge ? <Badge text={v.badge} p={badgeP} /> : null}
        </div>
      ) : null}
    </div>
  );
};

const MeterVisual: React.FC<{v: Extract<Visual, {type: 'meter'}>; ctx: VisualCtx}> = ({v, ctx}) => {
  const pop = usePop();
  const value = useProgressValue(v.from, v.to, ctx);
  const {frame} = useMs();
  const draining = v.to < v.from;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${pop})`}}>
      <div
        style={{
          width: 320,
          height: 440,
          border: `8px solid ${INK}`,
          borderRadius: 36,
          background: 'white',
          overflow: 'hidden',
          position: 'relative',
          boxShadow: HARD_SHADOW,
        }}
      >
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: `${value}%`,
            background: 'linear-gradient(180deg, #C9CDD6, #8F96A6)',
            borderTop: value < 99 ? '4px solid rgba(28,26,43,0.25)' : undefined,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: MONO_FONT,
            fontWeight: 700,
            flexDirection: 'column',
            fontSize: 50,
            color: INK,
          }}
        >
          <div style={{fontSize: Math.min(50, Math.floor(520 / Math.max(1, v.label.length)))}}>{v.label}</div>
          <div style={{fontSize: 64}}>{Math.round(value)}%</div>
        </div>
      </div>
      {v.drops ? (
        <div style={{position: 'relative', width: 200, height: 130}}>
          {[0, 1, 2, 3].map((i) => {
            const t = (frame + i * 9) % 36;
            const y = draining ? t * 3.2 : 100 - t * 3.2;
            const o = interpolate(t, [0, 6, 28, 36], [0, 1, 1, 0]);
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: 30 + (i % 2) * 90,
                  top: y,
                  width: 56,
                  height: 64,
                  borderRadius: '50% 50% 50% 50% / 58% 58% 42% 42%',
                  border: `4px solid ${INK}`,
                  background: '#E4E6EC',
                  opacity: o,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: MONO_FONT,
                  fontSize: 18,
                  fontWeight: 700,
                  color: INK,
                }}
              >
                {v.label.slice(0, 3)}
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
};

const BatteryVisual: React.FC<{v: Extract<Visual, {type: 'battery'}>; ctx: VisualCtx}> = ({v, ctx}) => {
  const pop = usePop();
  const value = useProgressValue(v.from, v.to, ctx);
  const fill = interpolateColors(value, [15, 45, 75], ['#E5362F', '#F2B705', '#2DB84D']);
  return (
    <div style={{display: 'flex', alignItems: 'center', transform: `scale(${pop})`}}>
      <div
        style={{
          width: 540,
          height: 240,
          border: `10px solid ${INK}`,
          borderRadius: 34,
          background: 'white',
          padding: 14,
          position: 'relative',
          boxShadow: HARD_SHADOW,
        }}
      >
        <div style={{width: `${Math.max(4, value)}%`, height: '100%', background: fill, borderRadius: 14}} />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: MONO_FONT,
            fontWeight: 700,
            fontSize: 74,
            color: INK,
          }}
        >
          {Math.round(value)}%
        </div>
      </div>
      <div style={{width: 26, height: 90, background: INK, borderRadius: '0 14px 14px 0'}} />
    </div>
  );
};

const CounterVisual: React.FC<{v: Extract<Visual, {type: 'counter'}>; ctx: VisualCtx}> = ({v, ctx}) => {
  const {ms} = useMs();
  const pop = usePop(ctx.numberAtMs - 500);
  const value = interpolate(ms, [ctx.numberAtMs - 300, ctx.numberAtMs + 700], [v.from ?? 0, v.to], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const decimals = Number.isInteger(v.to) ? 0 : 1;
  const chars = `${v.prefix ?? ''}${v.to.toFixed(decimals)}${v.suffix ?? ''}`.length;
  return (
    <div
      style={{
        fontFamily,
        fontWeight: 900,
        fontSize: Math.min(360, 880 / (chars * 0.78)),
        lineHeight: 1,
        color: color(v.color, '#E5362F'),
        WebkitTextStroke: `14px ${INK}`,
        paintOrder: 'stroke fill',
        textShadow: '14px 16px 0 rgba(28,26,43,0.16)',
        transform: `scale(${pop}) rotate(-3deg)`,
        whiteSpace: 'nowrap',
      }}
    >
      {v.prefix ?? ''}
      {value.toFixed(decimals)}
      {v.suffix ?? ''}
    </div>
  );
};

const Rays: React.FC = () => {
  const {frame} = useMs();
  return (
    <div
      style={{
        position: 'absolute',
        width: 1000,
        height: 1000,
        left: '50%',
        top: '50%',
        marginLeft: -500,
        marginTop: -500,
        borderRadius: '50%',
        background: `repeating-conic-gradient(from ${frame * 0.6}deg, rgba(255,205,50,0.55) 0deg 9deg, transparent 9deg 22.5deg)`,
        WebkitMaskImage: 'radial-gradient(circle, transparent 18%, black 30%, black 45%, transparent 68%)',
      }}
    />
  );
};

/** Placeholder bottle so the template renders before you add your own product PNG. */
const PlaceholderBottle: React.FC<{name: string}> = ({name}) => (
  <svg width={330} height={500} viewBox="0 0 330 500">
    <rect x={95} y={10} width={140} height={70} rx={14} fill="#F4F4F6" stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <line key={i} x1={112 + i * 21} y1={18} x2={112 + i * 21} y2={72} stroke="#C9CAD2" strokeWidth={4} />
    ))}
    <rect x={30} y={80} width={270} height={400} rx={46} fill="white" stroke={INK} strokeWidth={8} />
    <rect x={34} y={170} width={262} height={220} fill="#3B6FE0" />
    <circle cx={165} cy={250} r={52} fill="white" />
    <text x={165} y={272} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={60} fill="#3B6FE0">
      ★
    </text>
    <text x={165} y={355} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={name.length > 10 ? 26 : 36} fill="white">
      {name}
    </text>
  </svg>
);

const ProductVisual: React.FC<{v: Extract<Visual, {type: 'product'}>; ctx: VisualCtx}> = ({v, ctx}) => {
  const pop = usePop();
  const {frame} = useMs();
  const capP = usePop(ctx.spokenStartMs + 300);
  return (
    <div style={{position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 900, height: 560}}>
      {v.rays !== false ? <Rays /> : null}
      <div style={{transform: `scale(${pop}) translateY(${Math.sin(frame / 14) * 8}px)`, filter: 'drop-shadow(14px 18px 0 rgba(28,26,43,0.16))'}}>
        {v.src ? <Img src={staticFile(v.src)} style={{height: 520}} /> : <PlaceholderBottle name={v.name ?? 'PRODUK'} />}
      </div>
      {v.caption ? <Badge text={v.caption} p={capP} style={{position: 'absolute', right: 40, top: 80}} /> : null}
    </div>
  );
};

const ClipVisual: React.FC<{v: Extract<Visual, {type: 'clip'}>}> = ({v}) => {
  const pop = usePop();
  const {fps} = useVideoConfig();
  const w = v.width ?? 470;
  const h = v.height ?? 540;
  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: 36,
        border: `8px solid ${INK}`,
        overflow: 'hidden',
        background: INK,
        boxShadow: HARD_SHADOW,
        transform: `scale(${pop}) rotate(${v.rotate ?? -2}deg)`,
      }}
    >
      <OffthreadVideo
        src={staticFile(v.src)}
        muted
        startFrom={Math.round((v.startFrom ?? 0) * fps)}
        style={{width: '100%', height: '100%', objectFit: 'cover'}}
      />
    </div>
  );
};

export const VisualView: React.FC<{v: Visual; ctx: VisualCtx}> = ({v, ctx}) => {
  switch (v.type) {
    case 'emoji':
      return <EmojiVisual v={v} ctx={ctx} />;
    case 'emojiRow':
      return <EmojiRowVisual v={v} ctx={ctx} />;
    case 'swarm':
      return <SwarmVisual v={v} />;
    case 'element':
      return <ElementVisual v={v} ctx={ctx} />;
    case 'meter':
      return <MeterVisual v={v} ctx={ctx} />;
    case 'battery':
      return <BatteryVisual v={v} ctx={ctx} />;
    case 'counter':
      return <CounterVisual v={v} ctx={ctx} />;
    case 'product':
      return <ProductVisual v={v} ctx={ctx} />;
    case 'image':
      return <ImageVisual v={v} ctx={ctx} />;
    case 'clip':
      return <ClipVisual v={v} />;
    case 'illustration':
      return <Illustration name={v.name} ctx={ctx} />;
  }
};

export {Badge};
