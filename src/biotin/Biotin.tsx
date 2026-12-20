import React from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {fontFamily} from '../fonts';
import {HEIGHT, WIDTH} from '../safe-zone';
import edit from '../../public/biotin/edit.json';

// Biotin Gummies talking-head ad: 8 AI clips (silences cut, 1.3x) with
// scene-matched stickers, yellow/white captions, watermark and disclaimer.

export type BiotinProps = {watermark: string; disclaimer: string};

type Word = {text: string; startMs: number; endMs: number; clip: number};
const WORDS = edit.words as Word[];
export const BIOTIN_DURATION_MS = edit.durationMs;

const YELLOW = '#FFE600';
const GREEN = '#22C55E';
const RED = '#EF4444';
const INK = '#111111';

const t = (text: string, clip: number, nth = 0) => {
  const hits = WORDS.filter((w) => w.clip === clip && w.text.toLowerCase().replace(/[^\p{L}\p{N}-]/gu, '') === text);
  const w = hits[nth] ?? hits[0];
  if (!w) throw new Error(`word not found: ${text} (clip ${clip})`);
  return w.startMs;
};
const clipEnd = (c: number) => edit.clips[c].endMs;

/* ---------- building blocks ---------- */

const useMs = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (frame / fps) * 1000;
};

/** Frames since the enclosing sticker popped in (drives the card shine). */
const PopCtx = React.createContext(0);

/** Comic burst: lines and sparks fly out when a sticker lands. */
const Burst: React.FC<{age: number; color?: string}> = ({age, color = YELLOW}) => {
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

const Star: React.FC<{x: number; y: number; size: number; rot: number; fill?: string}> = ({x, y, size, rot, fill = 'white'}) => (
  <path
    transform={`translate(${x} ${y}) rotate(${rot}) scale(${size / 20})`}
    d="M0 -20 L5 -5 L20 0 L5 5 L0 20 L-5 5 L-20 0 L-5 -5 Z"
    fill={fill}
    stroke={INK}
    strokeWidth={2.5}
  />
);

/** A sticker that pops in at `from` and pops out at `to` (ms, video time). */
const Pop: React.FC<{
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

const Card: React.FC<{children: React.ReactNode; bg?: string; pad?: number}> = ({children, bg = 'white', pad = 22}) => {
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
const Rays: React.FC<{size: number; color?: string}> = ({size, color = YELLOW}) => {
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

const Label: React.FC<{children: React.ReactNode; size?: number; color?: string}> = ({children, size = 54, color = INK}) => (
  <div style={{fontSize: size, lineHeight: 1, textTransform: 'uppercase', color, textAlign: 'center', letterSpacing: 1}}>
    {children}
  </div>
);

const Pill: React.FC<{children: React.ReactNode; bg?: string; color?: string}> = ({children, bg = INK, color = 'white'}) => (
  <div style={{background: bg, color, borderRadius: 999, padding: '8px 22px', fontSize: 34, fontWeight: 900, textTransform: 'uppercase'}}>
    {children}
  </div>
);

/* ---------- icons (flat SVG) ---------- */

const Capsule: React.FC<{size?: number; a?: string; b?: string}> = ({size = 150, a = '#F97316', b = '#FDE68A'}) => (
  <svg width={size} height={size * 0.5} viewBox="0 0 200 100">
    <g transform="rotate(-20 100 50)">
      <path d="M50 20 h50 v60 h-50 a30 30 0 0 1 0-60z" fill={a} stroke={INK} strokeWidth="8" />
      <path d="M100 20 h50 a30 30 0 0 1 0 60 h-50z" fill={b} stroke={INK} strokeWidth="8" />
      <path d="M45 34 h30" stroke="white" strokeWidth="8" strokeLinecap="round" opacity="0.8" />
    </g>
  </svg>
);

const ElementTile: React.FC<{sym: string; num: string; name: string; color: string}> = ({sym, num, name, color}) => (
  <svg width={170} height={170} viewBox="0 0 170 170">
    <rect x="6" y="6" width="158" height="158" rx="22" fill={color} stroke={INK} strokeWidth="8" />
    <text x="20" y="40" fontFamily={fontFamily} fontWeight={800} fontSize="26" fill={INK}>{num}</text>
    <text x="85" y="112" textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize="72" fill={INK}>{sym}</text>
    <text x="85" y="148" textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize="20" fill={INK}>{name}</text>
  </svg>
);

const Leaf: React.FC = () => (
  <svg width={70} height={70} viewBox="0 0 100 100">
    <path d="M15 85 C15 35 50 10 90 10 C90 55 65 88 15 85z" fill={GREEN} stroke={INK} strokeWidth="7" />
    <path d="M20 80 L70 30" stroke={INK} strokeWidth="6" strokeLinecap="round" />
  </svg>
);

/** Magnifier over hair strands; the strands thin out to show "kurang nutrien". */
const HairLens: React.FC = () => {
  const ms = useMs();
  const t0 = t('nutrien', 3);
  const fade = interpolate(ms, [t0, t0 + 600], [1, 0.25], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <svg width={230} height={230} viewBox="0 0 230 230">
      <line x1="150" y1="150" x2="215" y2="215" stroke={INK} strokeWidth="22" strokeLinecap="round" />
      <circle cx="100" cy="100" r="82" fill="#FFF7ED" stroke={INK} strokeWidth="10" />
      {[50, 72, 94, 116, 138].map((x, i) => (
        <path
          key={x}
          d={`M${x} 40 C${x + 14} 75 ${x - 14} 115 ${x} 160`}
          stroke="#3B2314"
          strokeWidth="9"
          fill="none"
          strokeLinecap="round"
          opacity={i % 2 ? fade : 1}
        />
      ))}
      <circle cx="122" cy="122" r="7" fill={RED} opacity={1 - fade + 0.2} />
    </svg>
  );
};

/** RM counter that runs up to 100+. */
const PriceCounter: React.FC<{from: number}> = ({from}) => {
  const ms = useMs();
  const v = Math.round(interpolate(ms, [from, from + 550], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  return (
    <div style={{fontFamily, fontWeight: 900, fontSize: 120, lineHeight: 1, color: RED, WebkitTextStroke: `6px ${INK}`, paintOrder: 'stroke fill'}}>
      RM{v}
      {v >= 100 ? '+' : ''}
    </div>
  );
};

/** Capsules falling: "kena telan banyak". */
const PillRain: React.FC<{from: number; to: number}> = ({from, to}) => {
  const ms = useMs();
  if (ms < from || ms > to + 300) return null;
  const items = Array.from({length: 14}, (_, i) => i);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {items.map((i) => {
        const delay = (i * 97) % 700;
        const p = (ms - from - delay) / 1300;
        if (p < 0 || p > 1) return null;
        const x = 90 + ((i * 173) % 820);
        const y = interpolate(p, [0, 1], [380, 1250]);
        const colors = [
          ['#F97316', '#FDE68A'],
          ['#3B82F6', '#BFDBFE'],
          ['#EC4899', '#FBCFE8'],
        ][i % 3];
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, transform: `rotate(${p * 360 + i * 40}deg)`, opacity: p > 0.85 ? (1 - p) / 0.15 : 1}}>
            <Capsule size={110} a={colors[0]} b={colors[1]} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Gummy: React.FC<{size?: number}> = ({size = 90}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="42" fill="#FB923C" stroke={INK} strokeWidth="7" />
    <ellipse cx="36" cy="34" rx="12" ry="8" fill="white" opacity="0.7" />
  </svg>
);

const Check: React.FC<{label: string; at: number}> = ({label, at}) => {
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

const Warning: React.FC = () => (
  <svg width={150} height={135} viewBox="0 0 150 135">
    <path d="M75 8 L144 127 H6 Z" fill={YELLOW} stroke={INK} strokeWidth="10" strokeLinejoin="round" />
    <rect x="68" y="45" width="14" height="45" rx="6" fill={INK} />
    <circle cx="75" cy="106" r="8" fill={INK} />
  </svg>
);

const YellowBag: React.FC = () => (
  <svg width={150} height={160} viewBox="0 0 150 160">
    <path d="M45 50 C45 15 105 15 105 50" stroke={INK} strokeWidth="10" fill="none" strokeLinecap="round" />
    <path d="M15 50 H135 L125 150 H25 Z" fill="#FACC15" stroke={INK} strokeWidth="10" strokeLinejoin="round" />
    <path d="M55 95 L70 110 L98 80" stroke={INK} strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Pulsing ring that draws the eye to a spot. */
const Ring: React.FC<{from: number; to: number; cx: number; cy: number; r: number}> = ({from, to, cx, cy, r}) => {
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
const buildPages = (): Page[] => {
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
const PAGES = buildPages();

const CaptionPage: React.FC<{page: Page}> = ({page}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = page.startMs + (frame / fps) * 1000;
  const enter = spring({frame, fps, config: {damping: 12, stiffness: 240}, durationInFrames: 6});
  return (
    <div
      style={{
        position: 'absolute',
        top: 1250,
        left: 80,
        right: 170,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '0 24px',
        fontFamily,
        fontWeight: 900,
        fontSize: 58,
        lineHeight: 1.1,
        textTransform: 'uppercase',
        transform: `scale(${interpolate(enter, [0, 1], [0.8, 1])})`,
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
              transform: `scale(${active ? 1.1 : 1}) rotate(${active ? -2 : 0}deg)`,
              color: active ? YELLOW : 'white',
              WebkitTextStroke: '9px black',
              paintOrder: 'stroke fill',
              textShadow: '0 4px 10px rgba(0,0,0,0.6)',
            }}
          >
            {w.text.replace(/[.,!]$/, '')}
          </span>
        );
      })}
    </div>
  );
};

const Captions: React.FC = () => {
  const {fps} = useVideoConfig();
  const f = (ms: number) => Math.round((ms / 1000) * fps);
  return (
    <>
      {PAGES.map((p, i) => {
        const next = PAGES[i + 1];
        const end = next && next.startMs - p.endMs < 700 ? next.startMs : p.endMs + 300;
        return (
          <Sequence key={i} from={f(p.startMs)} durationInFrames={Math.max(1, f(end) - f(p.startMs))} layout="none">
            <CaptionPage page={p} />
          </Sequence>
        );
      })}
    </>
  );
};

/* ---------- sound effects ---------- */

const Sfx: React.FC<{at: number; name: string; volume?: number}> = ({at, name, volume = 0.35}) => {
  const {fps} = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round((at / 1000) * fps))} layout="none">
      <Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} />
    </Sequence>
  );
};

/* ---------- the edit ---------- */

export const Biotin: React.FC<BiotinProps> = ({watermark, disclaimer}) => {
  const {fps} = useVideoConfig();
  const f = (ms: number) => Math.round((ms / 1000) * fps);

  // beats (ms in the edited video)
  const bBiotin = t('biotin', 0);
  const bZinc = t('zinc', 1);
  const bFolic = t('folic', 2);
  const bNutrien = t('nutrien', 3);
  const b100 = t('100', 4);
  const bTelan = t('telan', 4);
  const bGummies = t('biotin', 5);
  const bKunyah = t('kunyah', 5);
  const bDua = t('dua', 5);
  const bTujuh = t('tujuh', 6);
  const bSihat = t('sihat', 6);
  const bTebal = t('tebal', 6);
  const bKuat = t('kuat', 6);
  const bStok = t('stok', 7);
  const bBeg = t('beg', 7);
  const brollIn = bKunyah - 80;
  const brollOut = Math.min(t('sehari', 5) + 450, clipEnd(5));

  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      <PunchZoom beats={[bBiotin, bZinc, bFolic, bNutrien, b100, bGummies, bTujuh, bStok, bBeg]} shakeAt={b100 + 450}>
        <OffthreadVideo src={staticFile('biotin/edited.mp4')} />
      </PunchZoom>

      {/* b-roll: hand takes a gummy, while she says "kunyah je macam gula-gula" */}
      <Sequence from={f(brollIn)} durationInFrames={f(brollOut) - f(brollIn)}>
        <OffthreadVideo src={staticFile('biotin/raw/c9.mp4')} muted playbackRate={1.3} startFrom={Math.round(0.8 * fps)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </Sequence>

      <Flash at={brollIn} />
      <Flash at={brollOut} />

      {/* 1 · bertompok → biotin */}
      <Ring from={250} to={bBiotin - 100} cx={0.25 * WIDTH} cy={0.53 * HEIGHT} r={150} />
      <Pop from={bBiotin - 120} to={clipEnd(0) - 60} x={60} y={330} rotate={-4}>
        <Card>
          <Capsule size={190} />
          <Label size={64}>Biotin</Label>
          <Pill bg={GREEN}>Vitamin B7</Pill>
        </Card>
      </Pop>

      {/* 2 · gugur → zinc */}
      <Pop from={bZinc - 120} to={clipEnd(1) - 60} x={60} y={330} rotate={3}>
        <Card>
          <ElementTile sym="Zn" num="30" name="ZINC" color="#BAE6FD" />
          <Label size={56}>Zinc</Label>
        </Card>
      </Pop>

      {/* 3 · sihat → folic acid */}
      <Pop from={bFolic - 120} to={clipEnd(2) - 60} x={60} y={330} rotate={-3}>
        <Card>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <ElementTile sym="B9" num="" name="FOLATE" color="#BBF7D0" />
            <Leaf />
          </div>
          <Label size={52}>Folic Acid</Label>
        </Card>
      </Pop>

      {/* 4 · nutrien dari dalam */}
      <Pop from={bNutrien - 200} to={clipEnd(3) - 60} x={600} y={800} rotate={3}>
        <Card pad={18}>
          <HairLens />
          <Label size={40}>Kurang nutrien</Label>
          <Pill bg={RED}>Dari dalam</Pill>
        </Card>
      </Pop>

      {/* 5 · RM100+ sebulan, telan banyak */}
      <Pop from={b100 - 150} to={bTelan - 100} x={250} y={700} rotate={-3} burst={RED}>
        <Shake at={b100 + 450}>
          <Card>
            <PriceCounter from={b100 - 100} />
            <Pill>Sebulan</Pill>
          </Card>
        </Shake>
        <Stamp at={b100 + 450} text="Mahal!" />
      </Pop>
      <PillRain from={bTelan - 100} to={clipEnd(4)} />
      <Pop from={bTelan} to={clipEnd(4) - 60} x={300} y={900} rotate={2}>
        <Card>
          <Label size={50}>Telan banyak</Label>
          <Pill bg={RED}>Tiap-tiap hari</Pill>
        </Card>
      </Pop>

      {/* 6 · product: senang & jimat, kunyah, 2 biji sehari */}
      <Pop from={bGummies - 150} to={brollIn - 40} x={60} y={620} rotate={-3} burst={GREEN}>
        <Rays size={620} color="#FDE047" />
        <Card>
          <Label size={36}>Nature&apos;s Key</Label>
          <Label size={52} color="#16A34A">Biotin Gummies</Label>
          <Pill bg={GREEN}>Senang &amp; jimat</Pill>
        </Card>
      </Pop>
      <Pop from={bKunyah} to={bDua - 60} x={220} y={330} rotate={-2}>
        <Card bg={YELLOW}>
          <Label size={64}>Kunyah je 🍬</Label>
        </Card>
      </Pop>
      <Pop from={bDua - 60} to={clipEnd(5) - 60} x={240} y={330} rotate={2}>
        <Card>
          <div style={{display: 'flex', gap: 14}}>
            <Gummy />
            <Gummy />
          </div>
          <Label size={56}>2 biji sehari</Label>
        </Card>
      </Pop>

      {/* 7 · +7 nutrien, benefits */}
      <Pop from={bTujuh - 150} to={bSihat - 200} x={60} y={640} rotate={-4} burst={GREEN}>
        <Rays size={520} color="#86EFAC" />
        <Card>
          <div style={{fontFamily, fontWeight: 900, fontSize: 130, lineHeight: 1, color: GREEN, WebkitTextStroke: `6px ${INK}`, paintOrder: 'stroke fill'}}>+7</div>
          <Label size={44}>Nutrien lain</Label>
        </Card>
      </Pop>
      <Pop from={bSihat - 200} to={clipEnd(6) - 60} x={500} y={880} rotate={2}>
        <Card pad={24}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start'}}>
            <Check label="Lebih sihat" at={bSihat - 120} />
            <Check label="Lebih tebal" at={bTebal - 120} />
            <Check label="Lebih kuat" at={bKuat - 120} />
          </div>
          <div style={{fontSize: 22, fontWeight: 700, color: '#555'}}>*Hasil berbeza ikut individu</div>
        </Card>
      </Pop>

      {/* 8 · stok, beg kuning */}
      <Pop from={bStok - 150} to={bBeg - 120} x={60} y={330} rotate={-3} burst={RED}>
        <Card>
          <Warning />
          <Label size={48}>Stok tak banyak</Label>
        </Card>
      </Pop>
      <Pop from={bBeg - 120} to={BIOTIN_DURATION_MS + 500} x={70} y={760} rotate={-3}>
        <Rays size={560} />
        <BagCta />
      </Pop>

      <Captions />

      {/* watermark + disclaimer */}
      <div
        style={{
          position: 'absolute',
          top: 1392,
          left: 80,
          right: 170,
          textAlign: 'center',
          color: 'rgba(255,255,255,0.8)',
          fontFamily,
          fontWeight: 700,
          fontSize: 28,
          letterSpacing: 1,
          textShadow: '0 2px 6px rgba(0,0,0,0.8)',
        }}
      >
        {watermark}
      </div>
      <div style={{position: 'absolute', bottom: 70, width: '100%', textAlign: 'center', fontFamily, fontWeight: 600, fontSize: 22, color: 'white', textShadow: '0 1px 4px rgba(0,0,0,0.9)'}}>
        {disclaimer}
      </div>

      {/* sound effects */}
      <Sfx at={250} name="whoosh" volume={0.25} />
      {[bBiotin, bZinc, bFolic, bNutrien, bGummies, bTujuh, bStok].map((at, i) => (
        <Sfx key={i} at={at - 120} name="pop" volume={0.4} />
      ))}
      <Sfx at={b100 - 100} name="impact" volume={0.35} />
      <Sfx at={b100 + 450} name="impact" volume={0.3} />
      <Sfx at={bTelan - 100} name="boing" volume={0.25} />
      <Sfx at={brollOut} name="whoosh" volume={0.25} />
      <Sfx at={brollIn} name="whoosh" volume={0.3} />
      <Sfx at={bDua - 60} name="pop" volume={0.4} />
      {[bSihat, bTebal, bKuat].map((at, i) => (
        <Sfx key={`d${i}`} at={at - 120} name="ding" volume={0.3} />
      ))}
      <Sfx at={bBeg - 120} name="sparkle" volume={0.35} />
    </AbsoluteFill>
  );
};

const BagCta: React.FC = () => {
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
const PunchZoom: React.FC<{beats: number[]; shakeAt: number; children: React.ReactNode}> = ({beats, shakeAt, children}) => {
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

const Flash: React.FC<{at: number}> = ({at}) => {
  const ms = useMs();
  const o = interpolate(ms, [at - 40, at, at + 180], [0, 0.7, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (o <= 0) return null;
  return <AbsoluteFill style={{background: 'white', opacity: o}} />;
};

const Shake: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const ms = useMs();
  const d = ms - at;
  const a = d > 0 && d < 350 ? (1 - d / 350) * 10 : 0;
  return <div style={{transform: `translateX(${Math.sin(d / 14) * a}px) rotate(${Math.sin(d / 20) * a * 0.3}deg)`}}>{children}</div>;
};

const Stamp: React.FC<{at: number; text: string}> = ({at, text}) => {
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
