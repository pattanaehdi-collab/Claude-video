import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from '../fonts';
import {HEIGHT, WIDTH} from '../safe-zone';

// Shared motion-graphics kit for talking-head ads: stickers, captions, SFX, camera moves.

export type Word = {text: string; startMs: number; endMs: number; clip: number};

export const YELLOW = '#FFE600';
export const GREEN = '#22C55E';
export const RED = '#EF4444';
export const INK = '#111111';

/* ---------- building blocks ---------- */

export const useMs = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (frame / fps) * 1000;
};

/** Frames since the enclosing sticker popped in (drives the card shine). */
export const PopCtx = React.createContext(0);

/** Comic burst: lines and sparks fly out when a sticker lands. */
export const Burst: React.FC<{age: number; color?: string}> = ({age, color = YELLOW}) => {
  if (age < 0 || age > 14) return null;
  const p = age / 14;
  const r0 = 60 + p * 230;
  const r1 = r0 + 70 * (1 - p);
  return (
    <svg style={{position: 'absolute', left: '50%', top: '50%', overflow: 'visible', pointerEvents: 'none'}} width={1} height={1}>
      {Array.from({length: 12}, (_, i) => {
        const a = (i / 12) * Math.PI * 2 + 0.2;
        return (
          <line
            key={i}
            x1={Math.cos(a) * r0}
            y1={Math.sin(a) * r0 * 0.8}
            x2={Math.cos(a) * r1}
            y2={Math.sin(a) * r1 * 0.8}
            stroke={i % 2 ? 'white' : color}
            strokeWidth={14 * (1 - p) + 2}
            strokeLinecap="round"
            opacity={1 - p * 0.6}
          />
        );
      })}
      {Array.from({length: 6}, (_, i) => {
        const a = (i / 6) * Math.PI * 2 + 0.7;
        const d = 120 + p * 260;
        return <Star key={`s${i}`} x={Math.cos(a) * d} y={Math.sin(a) * d * 0.8} size={34 * (1 - p) + 6} rot={p * 180} />;
      })}
    </svg>
  );
};

export const Star: React.FC<{x: number; y: number; size: number; rot: number; fill?: string}> = ({x, y, size, rot, fill = 'white'}) => (
  <path
    transform={`translate(${x} ${y}) rotate(${rot}) scale(${size / 20})`}
    d="M0 -20 L5 -5 L20 0 L5 5 L0 20 L-5 5 L-20 0 L-5 -5 Z"
    fill={fill}
    stroke={INK}
    strokeWidth={2.5}
  />
);

/** A sticker that pops in at `from` and pops out at `to` (ms, video time). */
export const Pop: React.FC<{
  from: number;
  to: number;
  x: number;
  y: number;
  w?: number;
  rotate?: number;
  burst?: string | false;
  children: React.ReactNode;
}> = ({from, to, x, y, w, rotate = 0, burst = YELLOW, children}) => {
  const {fps} = useVideoConfig();
  const frame = useCurrentFrame();
  const startF = (from / 1000) * fps;
  const endF = (to / 1000) * fps;
  if (frame < startF - 1 || frame > endF + 8) return null;
  const age = frame - startF;
  const inP = spring({frame: age, fps, config: {damping: 9, stiffness: 190, mass: 0.8}});
  const outP = interpolate(frame, [endF, endF + 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const swing = interpolate(inP, [0, 1], [-14, 0]);
  const wobble = Math.sin(age / 9) * 1.5;
  const bob = Math.sin(age / 14) * 6;
  const rise = interpolate(inP, [0, 1], [80, 0]);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        transform: `translateY(${rise + bob}px) scale(${inP * (1 - outP * 0.6)}) rotate(${rotate + wobble + swing}deg)`,
        transformOrigin: 'center',
        opacity: 1 - outP,
      }}
    >
      {burst ? <Burst age={age - 2} color={burst} /> : null}
      <PopCtx.Provider value={age}>{children}</PopCtx.Provider>
    </div>
  );
};

export const Card: React.FC<{children: React.ReactNode; bg?: string; pad?: number}> = ({children, bg = 'white', pad = 22}) => {
  const age = React.useContext(PopCtx);
  const sweep = interpolate(age, [6, 22], [-140, 260], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: bg === 'white' ? 'linear-gradient(180deg,#FFFFFF 0%,#FFFFFF 62%,#F1F5F9 100%)' : bg,
        border: `7px solid ${INK}`,
        borderRadius: 34,
        padding: pad,
        boxShadow: `10px 12px 0 ${INK}, 0 18px 40px rgba(0,0,0,0.35)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
        fontFamily,
        fontWeight: 900,
        color: INK,
      }}
    >
      {children}
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          bottom: '-20%',
          left: `${sweep}%`,
          width: '38%',
          background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.75) 50%, rgba(255,255,255,0) 100%)',
          transform: 'skewX(-20deg)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};

/** Slowly turning sun rays behind a hero sticker. */
export const Rays: React.FC<{size: number; color?: string}> = ({size, color = YELLOW}) => {
  const ms = useMs();
  const age = React.useContext(PopCtx);
  const s = spring({frame: age, fps: 30, config: {damping: 14}});
  return (
    <svg
      width={size}
      height={size}
      viewBox="-100 -100 200 200"
      style={{position: 'absolute', left: '50%', top: '50%', marginLeft: -size / 2, marginTop: -size / 2, transform: `rotate(${ms / 40}deg) scale(${s})`, opacity: 0.85, pointerEvents: 'none'}}
    >
      <defs>
        <radialGradient id={`rg${color.slice(1)}`}>
          <stop offset="0%" stopColor={color} stopOpacity="0.95" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      {Array.from({length: 16}, (_, i) => (
        <path key={i} d="M0 0 L-9 -100 L9 -100 Z" transform={`rotate(${i * 22.5})`} fill={`url(#rg${color.slice(1)})`} />
      ))}
    </svg>
  );
};

export const Label: React.FC<{children: React.ReactNode; size?: number; color?: string}> = ({children, size = 54, color = INK}) => (
  <div style={{fontSize: size, lineHeight: 1, textTransform: 'uppercase', color, textAlign: 'center', letterSpacing: 1}}>
    {children}
  </div>
);

export const Pill: React.FC<{children: React.ReactNode; bg?: string; color?: string}> = ({children, bg = INK, color = 'white'}) => (
  <div style={{background: bg, color, borderRadius: 999, padding: '8px 22px', fontSize: 34, fontWeight: 900, textTransform: 'uppercase'}}>
    {children}
  </div>
);

/* ---------- icons (flat SVG) ---------- */

export const Capsule: React.FC<{size?: number; a?: string; b?: string}> = ({size = 150, a = '#F97316', b = '#FDE68A'}) => (
  <svg width={size} height={size * 0.5} viewBox="0 0 200 100">
    <g transform="rotate(-20 100 50)">
      <path d="M50 20 h50 v60 h-50 a30 30 0 0 1 0-60z" fill={a} stroke={INK} strokeWidth="8" />
      <path d="M100 20 h50 a30 30 0 0 1 0 60 h-50z" fill={b} stroke={INK} strokeWidth="8" />
      <path d="M45 34 h30" stroke="white" strokeWidth="8" strokeLinecap="round" opacity="0.8" />
    </g>
  </svg>
);

export const Gummy: React.FC<{size?: number}> = ({size = 90}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="42" fill="#FB923C" stroke={INK} strokeWidth="7" />
    <ellipse cx="36" cy="34" rx="12" ry="8" fill="white" opacity="0.7" />
  </svg>
);

export const Check: React.FC<{label: string; at: number}> = ({label, at}) => {
  const ms = useMs();
  const {fps} = useVideoConfig();
  const p = spring({frame: ((ms - at) / 1000) * fps, fps, config: {damping: 12, stiffness: 220}});
  if (ms < at) return <div style={{height: 70}} />;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 14, transform: `translateX(${(1 - p) * 60}px)`, opacity: p}}>
      <div style={{width: 58, height: 58, borderRadius: 14, background: GREEN, border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 40}}>
        ✓
      </div>
      <div style={{fontSize: 46, fontWeight: 900, textTransform: 'uppercase'}}>{label}</div>
    </div>
  );
};

export const Warning: React.FC = () => (
  <svg width={150} height={135} viewBox="0 0 150 135">
    <path d="M75 8 L144 127 H6 Z" fill={YELLOW} stroke={INK} strokeWidth="10" strokeLinejoin="round" />
    <rect x="68" y="45" width="14" height="45" rx="6" fill={INK} />
    <circle cx="75" cy="106" r="8" fill={INK} />
  </svg>
);

export const YellowBag: React.FC = () => (
  <svg width={150} height={160} viewBox="0 0 150 160">
    <path d="M45 50 C45 15 105 15 105 50" stroke={INK} strokeWidth="10" fill="none" strokeLinecap="round" />
    <path d="M15 50 H135 L125 150 H25 Z" fill="#FACC15" stroke={INK} strokeWidth="10" strokeLinejoin="round" />
    <path d="M55 95 L70 110 L98 80" stroke={INK} strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Pulsing ring that draws the eye to a spot. */
export const Ring: React.FC<{from: number; to: number; cx: number; cy: number; r: number}> = ({from, to, cx, cy, r}) => {
  const ms = useMs();
  if (ms < from || ms > to) return null;
  const draw = interpolate(ms, [from, from + 400], [0, 1], {extrapolateRight: 'clamp'});
  const pulse = 1 + Math.sin((ms - from) / 120) * 0.04;
  const c = 2 * Math.PI * r;
  return (
    <svg style={{position: 'absolute', left: 0, top: 0}} width={WIDTH} height={HEIGHT}>
      <circle
        cx={cx}
        cy={cy}
        r={r * pulse}
        fill="none"
        stroke={RED}
        strokeWidth="12"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - draw)}
        strokeLinecap="round"
        transform={`rotate(-90 ${cx} ${cy})`}
      />
    </svg>
  );
};

/* ---------- captions ---------- */

type Page = {words: Word[]; startMs: number; endMs: number};
export const buildPages = (WORDS: Word[]): Page[] => {
  const pages: Page[] = [];
  let cur: Word[] = [];
  const flush = () => {
    if (cur.length) pages.push({words: cur, startMs: cur[0].startMs, endMs: cur[cur.length - 1].endMs});
    cur = [];
  };
  WORDS.forEach((w, i) => {
    const prev = WORDS[i - 1];
    const chars = cur.reduce((n, x) => n + x.text.length + 1, 0) + w.text.length;
    if (cur.length && (cur.length >= 3 || chars > 18 || prev.clip !== w.clip || /[.,!?]$/.test(prev.text))) flush();
    cur.push(w);
  });
  flush();
  return pages;
};

/** pop: big, bouncy active word. clean: smaller flat white/yellow with a thin outline. */
export type CaptionLook = 'pop' | 'clean';

export const CaptionPage: React.FC<{page: Page; look?: CaptionLook}> = ({page, look = 'pop'}) => {
  const clean = look === 'clean';
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = page.startMs + (frame / fps) * 1000;
  const enter = spring({frame, fps, config: {damping: 12, stiffness: 240}, durationInFrames: 6});
  return (
    <div
      style={{
        position: 'absolute',
        top: clean ? 1256 : 1250,
        left: clean ? 120 : 80,
        right: clean ? 120 : 170,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: clean ? '0 14px' : '0 24px',
        fontFamily,
        fontWeight: clean ? 800 : 900,
        fontSize: clean ? 52 : 58,
        lineHeight: 1.1,
        textTransform: 'uppercase',
        transform: clean ? undefined : `scale(${interpolate(enter, [0, 1], [0.8, 1])})`,
      }}
    >
      {page.words.map((w, i) => {
        const until = page.words[i + 1]?.startMs ?? w.endMs + 250;
        const active = ms >= w.startMs && ms < until;
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              transform: clean ? undefined : `scale(${active ? 1.1 : 1}) rotate(${active ? -2 : 0}deg)`,
              color: active ? YELLOW : 'white',
              WebkitTextStroke: clean ? '6px black' : '9px black',
              paintOrder: 'stroke fill',
              textShadow: clean ? '0 0 10px rgba(0,0,0,0.55), 0 2px 3px rgba(0,0,0,0.6)' : '0 4px 10px rgba(0,0,0,0.6)',
            }}
          >
            {w.text.replace(clean ? /[.,!?]+$/ : /[.,!]$/, '')}
          </span>
        );
      })}
    </div>
  );
};

// clipEnds (optional): where each clip's picture ends, so a caption never runs into the next scene
export const Captions: React.FC<{words: Word[]; look?: CaptionLook; clipEnds?: number[]}> = ({words, look, clipEnds}) => {
  const {fps} = useVideoConfig();
  const PAGES = React.useMemo(() => buildPages(words), [words]);
  const f = (ms: number) => Math.round((ms / 1000) * fps);
  return (
    <>
      {PAGES.map((p, i) => {
        const next = PAGES[i + 1];
        const hold = next && next.startMs - p.endMs < 700 ? next.startMs : p.endMs + 300;
        const end = clipEnds ? Math.min(hold, clipEnds[p.words[0].clip] ?? hold) : hold;
        return (
          <Sequence key={i} from={f(p.startMs)} durationInFrames={Math.max(1, f(end) - f(p.startMs))} layout="none">
            <CaptionPage page={p} look={look} />
          </Sequence>
        );
      })}
    </>
  );
};

/* ---------- sound effects ---------- */

export const Sfx: React.FC<{at: number; name: string; volume?: number}> = ({at, name, volume = 0.35}) => {
  const {fps} = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round((at / 1000) * fps))} layout="none">
      <Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} />
    </Sequence>
  );
};


export const BagCta: React.FC = () => {
  const ms = useMs();
  const bounce = Math.abs(Math.sin(ms / 220)) * 26;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
      <Card bg={YELLOW} pad={18}>
        <YellowBag />
        <Label size={46}>Beg kuning</Label>
      </Card>
      <svg width={90} height={110} viewBox="0 0 90 110" style={{transform: `translateY(${bounce}px)`}}>
        <path d="M45 5 V80 M15 55 L45 95 L75 55" stroke={INK} strokeWidth="22" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M45 5 V80 M15 55 L45 95 L75 55" stroke={YELLOW} strokeWidth="11" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

/** Small camera punch-in on each beat, plus a shake. */
export const PunchZoom: React.FC<{beats: number[]; shakeAt: number; children: React.ReactNode}> = ({beats, shakeAt, children}) => {
  const ms = useMs();
  let z = 1;
  for (const b of beats) {
    const d = ms - (b - 120);
    if (d < 0) continue;
    const up = interpolate(d, [0, 120], [0, 1], {extrapolateRight: 'clamp'});
    const down = interpolate(d, [120, 900], [1, 0.35], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    z = Math.max(z, 1 + 0.06 * up * down);
  }
  const sd = ms - shakeAt;
  const shake = sd > 0 && sd < 300 ? (1 - sd / 300) * 14 : 0;
  const sx = Math.sin(ms / 17) * shake;
  const sy = Math.cos(ms / 13) * shake;
  return (
    <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px) scale(${z})`, transformOrigin: '50% 40%'}}>
      {children}
    </AbsoluteFill>
  );
};

export const Flash: React.FC<{at: number}> = ({at}) => {
  const ms = useMs();
  const o = interpolate(ms, [at - 40, at, at + 180], [0, 0.7, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (o <= 0) return null;
  return <AbsoluteFill style={{background: 'white', opacity: o}} />;
};

export const Shake: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const ms = useMs();
  const d = ms - at;
  const a = d > 0 && d < 350 ? (1 - d / 350) * 10 : 0;
  return <div style={{transform: `translateX(${Math.sin(d / 14) * a}px) rotate(${Math.sin(d / 20) * a * 0.3}deg)`}}>{children}</div>;
};

export const Stamp: React.FC<{at: number; text: string}> = ({at, text}) => {
  const ms = useMs();
  if (ms < at) return null;
  const {fps} = {fps: 30};
  const p = spring({frame: ((ms - at) / 1000) * fps, fps, config: {damping: 10, stiffness: 260}});
  return (
    <div
      style={{
        position: 'absolute',
        right: -70,
        top: -60,
        transform: `scale(${interpolate(p, [0, 1], [2.4, 1])}) rotate(14deg)`,
        opacity: Math.min(1, p * 2),
        background: RED,
        color: 'white',
        border: `7px solid ${INK}`,
        borderRadius: 18,
        padding: '6px 22px',
        fontFamily,
        fontWeight: 900,
        fontSize: 54,
        textTransform: 'uppercase',
        boxShadow: `6px 8px 0 ${INK}`,
      }}
    >
      {text}
    </div>
  );
};

