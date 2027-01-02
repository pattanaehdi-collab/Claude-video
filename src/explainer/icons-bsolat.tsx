import React from 'react';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/* Pentavite Bubbly B Plus x lepas solat (voice Sifupat, male presenter).
 * Pins and needles drawn as TV static ("TV semut") inside the legs, after the owner's reference. */

const RED = '#E5362F';
const ORANGE = '#F08A24';
const YELLOW = '#F4C64E';
const GREEN = '#2E9E5B';
const BLUE = '#2F5FB8';
const T = (x: number, y: number, s: number, t: string, fill = INK) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={s} fill={fill}>
    {t}
  </text>
);
const Tag: React.FC<{x: number; y: number; w: number; t: string; fill?: string; s?: number; rot?: number; p?: number}> = ({x, y, w, t, fill = RED, s = 22, rot = -3, p = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${p})`} opacity={p > 0.01 ? 1 : 0}>
    <rect x={-w / 2} y={-24} width={w} height={46} rx={23} fill={fill} stroke={INK} strokeWidth={6} />
    {T(0, 8, s, t, 'white')}
  </g>
);

/** Animated TV static clipped to a shape, with an ink outline. */
const Static: React.FC<{id: string; d: string}> = ({id, d}) => {
  const {frame} = useT();
  return (
    <g>
      <defs>
        <filter id={`tv-${id}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={1} seed={frame % 12} />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="discrete" tableValues="0.12 0.45 0.75 0.98" />
            <feFuncG type="discrete" tableValues="0.12 0.45 0.75 0.98" />
            <feFuncB type="discrete" tableValues="0.12 0.45 0.75 0.98" />
            <feFuncA type="table" tableValues="1 1" />
          </feComponentTransfer>
        </filter>
        <clipPath id={`cl-${id}`}>
          <path d={d} />
        </clipPath>
      </defs>
      <rect x={0} y={0} width={400} height={400} filter={`url(#tv-${id})`} clipPath={`url(#cl-${id})`} />
      <g clipPath={`url(#cl-${id})`}>
        <rect x={0} y={(frame * 7) % 400} width={400} height={8} fill="white" opacity={0.55} />
        <rect x={0} y={(frame * 7 + 200) % 400} width={400} height={5} fill="white" opacity={0.45} />
      </g>
      <path d={d} fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
};

/** Yellow zig-zag "zap" marks. */
const Zap: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => {
  const {frame} = useT();
  const on = Math.floor(frame / 4) % 2 === 0;
  return (
    <path transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (on ? 1 : 0.8)})`} d="M0 -22 L-8 -2 L4 0 L-4 22" stroke={YELLOW} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  );
};

const Head: React.FC<{x: number; y: number; s?: number; mood?: 'worry' | 'happy' | 'yuck'; kopiah?: boolean; sweat?: boolean}> = ({x, y, s = 1, mood = 'happy', kopiah = false, sweat = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={50} fill={SKIN} stroke={INK} strokeWidth={6} />
    {kopiah ? (
      <>
        <path d="M-44 -20 Q-44 -60 0 -60 Q44 -60 44 -20 Z" fill="white" stroke={INK} strokeWidth={5} />
        <path d="M-44 -20 L44 -20" stroke={INK} strokeWidth={4} />
      </>
    ) : (
      <path d="M-48 -6 Q-46 -58 2 -58 Q48 -56 48 -8 Q34 -32 2 -32 Q-30 -32 -48 -6 Z" fill="#1B1716" stroke={INK} strokeWidth={5} />
    )}
    {mood === 'worry' ? (
      <>
        <circle cx={-17} cy={4} r={9} fill="white" stroke={INK} strokeWidth={3} />
        <circle cx={17} cy={4} r={9} fill="white" stroke={INK} strokeWidth={3} />
        <circle cx={-17} cy={5} r={4} fill={INK} />
        <circle cx={17} cy={5} r={4} fill={INK} />
        <path d="M-28 -8 L-8 -15 M28 -8 L8 -15" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <path d="M-12 30 Q0 22 12 30" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      </>
    ) : mood === 'yuck' ? (
      <>
        <path d="M-26 0 L-10 6 L-26 12 M26 0 L10 6 L26 12" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-16 30 Q-8 22 0 30 Q8 38 16 30" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      </>
    ) : (
      <>
        <path d="M-26 4 Q-17 -6 -8 4 M8 4 Q17 -6 26 4" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M-16 22 Q0 38 16 22" stroke={INK} strokeWidth={5} fill="#8E2E3E" strokeLinecap="round" />
      </>
    )}
    {sweat ? <path d="M40 -30 q10 16 0 24 q-10 -8 0 -24" fill="#8FD3F5" stroke={INK} strokeWidth={3} /> : null}
  </g>
);

/** Owner's reference: a worried man on a stool, shins full of TV static. */
export const TvSemutStool: React.FC<{size?: number; tag?: boolean}> = ({size = 720, tag = true}) => (
  <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
    <circle cx={200} cy={200} r={180} fill="#FFF3D6" />
    {/* stool */}
    <rect x={110} y={236} width={180} height={20} rx={8} fill={RED} stroke={INK} strokeWidth={6} />
    <path d="M124 256 L112 360 M276 256 L288 360" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    <path d="M124 256 L112 360 M276 256 L288 360" stroke={RED} strokeWidth={4} strokeLinecap="round" />
    {/* torso */}
    <path d="M120 240 Q116 150 160 140 L240 140 Q284 150 280 240 Z" fill={YELLOW} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M184 140 L200 164 L216 140" stroke={INK} strokeWidth={5} fill="none" />
    {/* thighs */}
    <rect x={140} y={222} width={56} height={30} rx={12} fill={BLUE} stroke={INK} strokeWidth={6} />
    <rect x={204} y={222} width={56} height={30} rx={12} fill={BLUE} stroke={INK} strokeWidth={6} />
    {/* hands on knees */}
    <ellipse cx={140} cy={226} rx={18} ry={14} fill={SKIN} stroke={INK} strokeWidth={5} />
    <ellipse cx={260} cy={226} rx={18} ry={14} fill={SKIN} stroke={INK} strokeWidth={5} />
    {/* shins = static */}
    <Static id="stool-l" d="M148 252 L190 252 L188 350 L150 350 Z" />
    <Static id="stool-r" d="M210 252 L252 252 L250 350 L212 350 Z" />
    <rect x={140} y={348} width={54} height={18} rx={8} fill="#4A4A4A" stroke={INK} strokeWidth={5} />
    <rect x={206} y={348} width={54} height={18} rx={8} fill="#4A4A4A" stroke={INK} strokeWidth={5} />
    <Zap x={190} y={330} r={-20} />
    <Zap x={254} y={320} r={25} />
    <Head x={200} y={90} mood="worry" sweat />
    {tag ? <Tag x={200} y={386} w={190} t="TV SEMUT" s={24} /> : null}
  </svg>
);

/** A standing man in baju melayu (small, for the jemaah). */
const Standing: React.FC<{x: number; y: number; s?: number; shirt?: string; face?: 'happy' | 'worry'; hand?: 'left' | 'right' | 'none'}> = ({x, y, s = 1, shirt = '#7BB6E0', face = 'happy', hand = 'none'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-40 60 L-40 200 L-6 200 L-6 120 L6 120 L6 200 L40 200 L40 60 Z" fill="#3B3B46" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-46 110 L46 110 L42 150 L-42 150 Z" fill="#8A6BB0" stroke={INK} strokeWidth={5} />
    <path d="M-50 120 Q-54 40 -20 30 L20 30 Q54 40 50 120 Z" fill={shirt} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {hand === 'right' ? <path d="M40 50 Q70 70 84 92" stroke={INK} strokeWidth={22} strokeLinecap="round" /> : null}
    {hand === 'right' ? <path d="M40 50 Q70 70 84 92" stroke={shirt} strokeWidth={12} strokeLinecap="round" /> : null}
    {hand === 'left' ? <path d="M-40 50 Q-70 70 -84 92" stroke={INK} strokeWidth={22} strokeLinecap="round" /> : null}
    {hand === 'left' ? <path d="M-40 50 Q-70 70 -84 92" stroke={shirt} strokeWidth={12} strokeLinecap="round" /> : null}
    <Head x={0} y={-16} s={0.9} kopiah mood={face} />
  </g>
);

/** After solat: others stand and shake hands, he is still sitting with static legs. */
export const JemaahSemut: React.FC<{size?: number}> = ({size = 720}) => (
  <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
    <circle cx={200} cy={200} r={180} fill="#E7F3EC" />
    {/* background jemaah shaking hands */}
    <Standing x={82} y={120} s={0.62} shirt="#F07BA8" hand="right" />
    <Standing x={318} y={120} s={0.62} shirt="#8CCB7A" hand="left" />
    {/* prayer mat */}
    <path d="M60 360 L340 360 L310 300 L90 300 Z" fill="#B23A48" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M110 340 L290 340" stroke={YELLOW} strokeWidth={4} strokeDasharray="10 8" />
    {/* seated man: folded legs as static block */}
    <path d="M150 300 Q146 220 178 212 L222 212 Q254 220 250 300 Z" fill="white" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <Static id="jemaah-legs" d="M112 300 Q112 272 150 268 L250 268 Q288 272 288 300 Q288 334 250 334 L150 334 Q112 334 112 300 Z" />
    <ellipse cx={160} cy={272} rx={16} ry={12} fill={SKIN} stroke={INK} strokeWidth={5} />
    <ellipse cx={240} cy={272} rx={16} ry={12} fill={SKIN} stroke={INK} strokeWidth={5} />
    <Zap x={110} y={316} r={-30} />
    <Zap x={292} y={312} r={30} />
    <Head x={200} y={168} mood="worry" kopiah sweat />
    <Tag x={200} y={386} w={220} t="MASIH DUDUK..." s={22} />
  </svg>
);

/** Nerve as a wire: copper core with current, yellow insulation. */
export const NerveWire: React.FC<{size?: number; pArus?: number; pBalut?: number}> = ({size = 720, pArus = 1, pBalut = 1}) => {
  const {frame} = useT();
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#FFF3D6" />
      <g transform="translate(0 200)">
        {/* insulation */}
        <rect x={20} y={-46} width={300} height={92} rx={46} fill={YELLOW} stroke={INK} strokeWidth={7} />
        {/* cut-away core */}
        <rect x={240} y={-24} width={150} height={48} rx={24} fill="#E08A3C" stroke={INK} strokeWidth={6} />
        <path d="M250 -10 L380 -10 M250 6 L380 6" stroke="#F6B779" strokeWidth={4} />
        <ellipse cx={320} cy={0} rx={14} ry={46} fill="#F7D98A" stroke={INK} strokeWidth={6} />
        {/* current pulses */}
        {[0, 1, 2, 3].map((i) => {
          const t = ((frame * 4 + i * 95) % 380) + 20;
          return <circle key={i} cx={t} cy={0} r={9} fill="white" stroke={ORANGE} strokeWidth={4} opacity={t < 330 ? 0.9 : 1} />;
        })}
      </g>
      <g transform={`translate(330 120) scale(${pArus})`} opacity={pArus > 0.01 ? 1 : 0}>
        <path d="M0 -26 L-12 2 L4 2 L-6 28" stroke={ORANGE} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Tag x={320} y={300} w={120} t="ARUS" fill={ORANGE} p={pArus} rot={4} />
      <Tag x={130} y={110} w={170} t="PEMBALUT" fill="#D0A21A" p={pBalut} rot={-5} />
      <path d="M130 138 L130 150" stroke={INK} strokeWidth={5} opacity={pBalut > 0.01 ? 1 : 0} />
    </svg>
  );
};

/** B1, B6, B12 tiles popping one by one. */
export const BTiles: React.FC<{size?: number; pop?: number[]}> = ({size = 720, pop = [1, 1, 1]}) => {
  const tiles = [
    {t: 'B1', c: ORANGE},
    {t: 'B6', c: GREEN},
    {t: 'B12', c: RED},
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {tiles.map((tl, i) => {
        const x = [110, 290, 200][i];
        const y = [120, 120, 290][i];
        return (
          <g key={tl.t} transform={`translate(${x} ${y}) scale(${pop[i]})`} opacity={pop[i] > 0.01 ? 1 : 0}>
            <circle r={78} fill={tl.c} stroke={INK} strokeWidth={8} />
            <circle r={60} fill="white" stroke={INK} strokeWidth={5} />
            {T(0, tl.t.length > 2 ? 20 : 22, tl.t.length > 2 ? 52 : 62, tl.t, tl.c)}
          </g>
        );
      })}
    </svg>
  );
};

/** Vitamin B is water soluble: a B tablet fizzing away in a glass. */
export const BDissolve: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const k = Math.max(0.25, 1 - frame / 90);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#E3F2FB" />
      <path d="M110 80 L290 80 L270 350 L130 350 Z" fill="#DDF1FB" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M116 140 L284 140 L270 344 L130 344 Z" fill="#9FD6F2" />
      <path d="M116 140 L284 140" stroke={INK} strokeWidth={4} />
      {Array.from({length: 8}).map((_, i) => {
        const t = ((frame * 2 + i * 23) % 180) / 180;
        return <circle key={i} cx={170 + (i % 4) * 20} cy={320 - t * 170} r={5 + (i % 3) * 2} fill="white" stroke={INK} strokeWidth={2} opacity={1 - t} />;
      })}
      <g transform={`translate(200 320) scale(${k})`}>
        <ellipse rx={50} ry={22} fill={ORANGE} stroke={INK} strokeWidth={6} />
        {T(0, 10, 28, 'B', 'white')}
      </g>
      <Tag x={200} y={50} w={220} t="LARUT DALAM AIR" fill="#2F8FD0" s={20} />
    </svg>
  );
};

/** Sweat + OT drain the B tank every day. */
export const BDrain: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const lvl = Math.max(0.08, 0.85 - frame / 100);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#FFF3D6" />
      {/* worker with helmet */}
      <g transform="translate(130 220)">
        <path d="M-60 140 Q-64 50 -24 40 L24 40 Q64 50 60 140 Z" fill={ORANGE} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-40 60 L-40 140 M40 60 L40 140" stroke="#F7E36A" strokeWidth={8} />
        <Head x={0} y={-16} mood="worry" sweat />
        <path d="M-50 -40 Q-50 -86 0 -86 Q50 -86 50 -40 Z" fill={YELLOW} stroke={INK} strokeWidth={6} />
        <rect x={-60} y={-44} width={120} height={12} rx={6} fill={YELLOW} stroke={INK} strokeWidth={5} />
        {[[-64, 0], [66, 10], [-70, 40]].map(([x, y], i) => {
          const t = ((frame + i * 12) % 36) / 36;
          return <path key={i} transform={`translate(${x} ${y + t * 40})`} d="M0 -10 q8 12 0 18 q-8 -6 0 -18" fill="#8FD3F5" stroke={INK} strokeWidth={3} opacity={1 - t} />;
        })}
      </g>
      {/* B tank */}
      <g transform="translate(300 200)">
        <rect x={-44} y={-120} width={88} height={240} rx={22} fill="white" stroke={INK} strokeWidth={7} />
        <rect x={-34} y={110 - 220 * lvl} width={68} height={220 * lvl} rx={14} fill={lvl < 0.3 ? RED : ORANGE} />
        {T(0, -140, 30, 'B')}
        <path d="M0 136 L0 160 M-12 148 L0 162 L12 148" stroke={RED} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <Tag x={130} y={60} w={180} t="PELUH + OT" fill="#5B5B66" s={22} />
    </svg>
  );
};

/** Empty B tank → legs go TV static. */
export const StokKering: React.FC<{size?: number}> = ({size = 720}) => (
  <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
    <circle cx={200} cy={200} r={180} fill="#FDE4E1" />
    <g transform="translate(100 200)">
      <rect x={-44} y={-120} width={88} height={240} rx={22} fill="white" stroke={INK} strokeWidth={7} />
      <rect x={-34} y={96} width={68} height={14} rx={7} fill={RED} />
      <path d="M-30 -60 L-6 -20 L-24 10 L4 50" stroke="#C9B9A0" strokeWidth={4} fill="none" />
      {T(0, -140, 30, 'B')}
      {T(0, 0, 17, 'KOSONG', RED)}
    </g>
    <path d="M160 200 L200 200 M188 188 L202 200 L188 212" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <g transform="translate(-10 0)">
      <rect x={232} y={70} width={50} height={60} rx={12} fill={BLUE} stroke={INK} strokeWidth={6} />
      <rect x={298} y={70} width={50} height={60} rx={12} fill={BLUE} stroke={INK} strokeWidth={6} />
      <Static id="kering-l" d="M238 128 L276 128 L274 320 L240 320 Z" />
      <Static id="kering-r" d="M304 128 L342 128 L340 320 L306 320 Z" />
      <rect x={228} y={318} width={54} height={20} rx={8} fill="#4A4A4A" stroke={INK} strokeWidth={5} />
      <rect x={294} y={318} width={54} height={20} rx={8} fill="#4A4A4A" stroke={INK} strokeWidth={5} />
      <Zap x={230} y={260} r={-20} />
      <Zap x={352} y={240} r={25} />
    </g>
    <Tag x={290} y={368} w={170} t="BERSEMUT!" s={22} />
  </svg>
);

/** A huge smelly B pill and a disgusted face. */
export const BigPill: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const w = Math.sin(frame / 6) * 6;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#F1EEDC" />
      <g transform="translate(230 170) rotate(-25)">
        <rect x={-130} y={-50} width={260} height={100} rx={50} fill="#9A6B34" stroke={INK} strokeWidth={8} />
        <path d="M0 -50 L0 50" stroke={INK} strokeWidth={6} />
        <rect x={0} y={-50} width={130} height={100} rx={50} fill="#C08A4A" stroke={INK} strokeWidth={8} />
        <path d="M-100 -20 Q-80 -34 -50 -30" stroke="white" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6} />
      </g>
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${200 + i * 50} 90 q${10 + w} -20 0 -40 q${-10 - w} -20 0 -40`} stroke="#6FA23A" strokeWidth={7} fill="none" strokeLinecap="round" />
      ))}
      <Head x={110} y={300} s={1.1} mood="yuck" />
      <Tag x={280} y={320} w={170} t="BAU HAPAK" fill="#6FA23A" s={22} rot={4} />
    </svg>
  );
};

/** Lemon, zero sucrose, KKM badge popping one by one. */
export const LemonKkm: React.FC<{size?: number; pop?: number[]}> = ({size = 720, pop = [1, 1, 1]}) => (
  <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
    <g transform={`translate(110 120) scale(${pop[0]})`} opacity={pop[0] > 0.01 ? 1 : 0}>
      <circle r={80} fill="#FFE66B" stroke={INK} strokeWidth={8} />
      <circle r={62} fill="#FFF6B8" stroke="#E8C93A" strokeWidth={4} />
      {Array.from({length: 8}).map((_, i) => (
        <path key={i} d="M0 0 L0 -56" transform={`rotate(${i * 45})`} stroke="#E8C93A" strokeWidth={5} />
      ))}
      {T(0, 110, 26, 'LEMON')}
    </g>
    <g transform={`translate(295 120) scale(${pop[1]})`} opacity={pop[1] > 0.01 ? 1 : 0}>
      <rect x={-78} y={-66} width={156} height={132} rx={20} fill="white" stroke={INK} strokeWidth={8} />
      {T(0, 14, 66, '0', RED)}
      {T(0, 52, 20, 'SUKROSA')}
      <path d="M-66 -54 L66 54" stroke={RED} strokeWidth={6} opacity={0.3} />
    </g>
    <g transform={`translate(200 300) scale(${pop[2]})`} opacity={pop[2] > 0.01 ? 1 : 0}>
      <path d="M0 -80 L70 -56 L70 10 Q70 60 0 86 Q-70 60 -70 10 L-70 -56 Z" fill={GREEN} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {T(0, 4, 40, 'KKM', 'white')}
      <path d="M-24 30 L-6 46 L26 16" stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
);

/** He gives salam and stands right up: normal legs, sparkles. */
export const TerusBangun: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const up = Math.min(1, frame / 18);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#E7F3EC" />
      <path d="M60 370 L340 370 L310 320 L90 320 Z" fill="#B23A48" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <g transform={`translate(200 ${170 + (1 - up) * 60}) scale(1.15)`}>
        <Standing x={0} y={0} s={1} shirt="white" />
      </g>
      {[-1, 1].map((d) => (
        <path key={d} d={`M${200 + d * 90} 260 l0 -40 M${200 + d * 110} 280 l0 -50`} stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={up < 1 ? 0.8 : 0.4} />
      ))}
      {[[70, 80], [330, 90], [60, 250], [340, 240]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y}) scale(${0.8 + Math.sin(frame / 6 + i) * 0.25})`} d="M0 -16 L5 -5 L16 0 L5 5 L0 16 L-5 5 L-16 0 L-5 -5 Z" fill={YELLOW} stroke={INK} strokeWidth={3} />
      ))}
      <Tag x={200} y={386} w={220} t="TERUS BANGUN!" fill={GREEN} s={22} />
    </svg>
  );
};

/** Standing and shaking hands with the man beside him. */
export const Bersalam: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const shake = Math.sin(frame / 3) * 3;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#FFF3D6" />
      <Standing x={120} y={140} s={0.95} shirt="white" hand="right" />
      <Standing x={280} y={140} s={0.95} shirt="#8CCB7A" hand="left" />
      <g transform={`translate(200 ${230 + shake})`}>
        <ellipse rx={26} ry={18} fill={SKIN} stroke={INK} strokeWidth={5} />
        <path d="M-12 -10 L-12 10 M0 -12 L0 12 M12 -10 L12 10" stroke={INK} strokeWidth={3} />
      </g>
      {[[200, 180], [170, 200], [232, 196]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y - (frame % 30)}) scale(0.6)`} d="M0 14 C-30 -8 -20 -36 0 -18 C20 -36 30 -8 0 14 Z" fill={RED} stroke={INK} strokeWidth={5} opacity={1 - (frame % 30) / 30} />
      ))}
      <Tag x={200} y={380} w={200} t="BERSALAM" fill={GREEN} s={22} />
    </svg>
  );
};

/** Close-up: still sitting on the sejadah, legs stretched out full of TV static, a stopwatch ticking. */
export const KakiTunggu: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const ang = (frame * 6) % 360;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#FDE4E1" />
      {/* sejadah */}
      <path d="M30 350 L370 350 L350 290 L50 290 Z" fill="#B23A48" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M80 334 L320 334" stroke={YELLOW} strokeWidth={4} strokeDasharray="10 8" />
      {/* torso (side), sitting at the left */}
      <path d="M40 300 L40 190 Q40 150 80 150 L110 150 Q140 150 140 190 L140 300 Z" fill="white" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <Head x={92} y={104} s={0.9} mood="worry" kopiah sweat />
      {/* stretched legs = static */}
      <Static id="tunggu-legs" d="M120 250 L320 250 Q336 250 336 266 L336 290 Q336 304 320 304 L120 304 Z" />
      {/* feet up */}
      <path d="M330 230 Q364 228 364 262 L364 300 L332 300 Z" fill={SKIN} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {/* hand rubbing the knee */}
      <g transform={`translate(${222 + Math.sin(frame / 3) * 10} 246)`}>
        <ellipse rx={22} ry={15} fill={SKIN} stroke={INK} strokeWidth={5} />
      </g>
      <path d="M130 190 Q180 230 212 244" stroke={INK} strokeWidth={20} strokeLinecap="round" fill="none" />
      <path d="M130 190 Q180 230 212 244" stroke="white" strokeWidth={10} strokeLinecap="round" fill="none" />
      <Zap x={250} y={226} r={-15} />
      <Zap x={300} y={318} r={20} />
      <Zap x={180} y={318} r={-25} />
      {/* stopwatch */}
      <g transform="translate(262 96)">
        <rect x={-10} y={-74} width={20} height={16} rx={4} fill={INK} />
        <circle r={58} fill="white" stroke={INK} strokeWidth={7} />
        {Array.from({length: 12}).map((_, i) => (
          <path key={i} d="M0 -48 L0 -40" transform={`rotate(${i * 30})`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
        ))}
        <path d="M0 0 L0 -40" transform={`rotate(${ang})`} stroke={RED} strokeWidth={6} strokeLinecap="round" />
        <circle r={6} fill={INK} />
      </g>
      <Tag x={262} y={180} w={150} t="TUNGGU..." s={22} rot={4} />
    </svg>
  );
};
