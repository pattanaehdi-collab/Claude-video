import React from 'react';
import {interpolate, random} from 'remotion';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/*
 * Hair / scalp icons (dry shampoo video): oily strands, sebum cross-section, clock, phone chat,
 * spray demo with distance arrow, fingertip massage, white-residue check.
 */

const HAIR = '#3A2A22';
const HAIR_LIGHT = '#5A4234';
const OIL = '#F2B705';
const PINK = '#F06BA8';
const RED = '#E5362F';
const GREEN = '#22B45A';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const OilDrop: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M0 -16 C8 -5 12 2 12 7 A12 12 0 0 1 -12 7 C-12 2 -8 -5 0 -16 Z" fill={OIL} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={-4} cy={4} r={3} fill="white" opacity={0.8} />
  </g>
);

/* ───────── flat, greasy strands with oil dripping ───────── */

export const OilyHair: React.FC<{size?: number}> = ({size = 440}) => {
  const {frame} = useT();
  const xs = [60, 100, 140, 180, 220, 260, 300, 340, 380];
  return (
    <svg width={size} height={size * 0.86} viewBox="0 0 440 380" style={{overflow: 'visible'}}>
      <defs>
        <clipPath id="oilyclip">
          <rect x={20} y={20} width={400} height={330} rx={40} />
        </clipPath>
      </defs>
      <g clipPath="url(#oilyclip)">
        <rect x={20} y={20} width={400} height={330} fill="#FBF3E8" />
        <path d="M20 20 L420 20 L420 70 Q220 96 20 70 Z" fill={SKIN} />
        {xs.map((x, i) => (
          <g key={i}>
            <path d={`M${x} 64 Q${x + 6} 200 ${x - 4} 360`} stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" />
            <path d={`M${x} 64 Q${x + 6} 200 ${x - 4} 360`} stroke={i % 2 ? HAIR : HAIR_LIGHT} strokeWidth={24} fill="none" strokeLinecap="round" />
            <path d={`M${x - 4} 100 Q${x} 160 ${x - 2} 210`} stroke="white" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.55} />
          </g>
        ))}
        {/* sliding oil drops */}
        {[0, 2, 4, 6, 8].map((i, k) => {
          const y = 80 + ((frame * 2.2 + k * 57) % 260);
          return <OilDrop key={i} x={xs[i] + 2} y={y} s={1.1} />;
        })}
      </g>
      <rect x={20} y={20} width={400} height={330} rx={40} fill="none" stroke={INK} strokeWidth={8} />
      {/* drip falling out of the frame */}
      <OilDrop x={220} y={350 + ((frame * 3) % 40)} s={1.3} o={interpolate((frame * 3) % 40, [0, 30, 40], [1, 1, 0])} />
    </svg>
  );
};

/* ───────── scalp cross-section: sebum rising from glands ───────── */

export const ScalpSebum: React.FC<{p: number; size?: number}> = ({p, size = 470}) => {
  const {frame} = useT();
  const follicles = [110, 235, 360];
  const pool = interpolate(p, [0.3, 1], [0, 1], clamp);
  return (
    <svg width={size} height={size * 0.78} viewBox="0 0 470 366" style={{overflow: 'visible'}}>
      <defs>
        <clipPath id="scalpclip">
          <rect x={20} y={60} width={430} height={290} rx={30} />
        </clipPath>
      </defs>
      {/* hair shafts above the skin */}
      {follicles.map((x, i) => (
        <path key={i} d={`M${x} 120 Q${x + 12} 60 ${x + 34} 8`} stroke={HAIR} strokeWidth={12} strokeLinecap="round" fill="none" />
      ))}
      <g clipPath="url(#scalpclip)">
        <rect x={20} y={60} width={430} height={290} fill="#F5B3B0" />
        <rect x={20} y={60} width={430} height={60} fill={SKIN} />
        <line x1={20} y1={120} x2={450} y2={120} stroke={INK} strokeWidth={5} />
        {follicles.map((x, i) => (
          <g key={i}>
            {/* follicle */}
            <path d={`M${x - 16} 120 L${x - 16} 280 Q${x} 304 ${x + 16} 280 L${x + 16} 120`} fill="#F9D5CF" stroke={INK} strokeWidth={6} />
            <path d={`M${x} 290 L${x} 60`} stroke={HAIR} strokeWidth={10} strokeLinecap="round" />
            {/* sebaceous gland */}
            <ellipse cx={x + 44} cy={210} rx={26} ry={34} fill="#FBD46A" stroke={INK} strokeWidth={6} />
            <path d={`M${x + 22} 196 L${x + 14} 186`} stroke={INK} strokeWidth={6} />
            {/* rising droplets */}
            {[0, 1, 2].map((k) => {
              const t = ((frame * 1.6 + k * 34 + i * 20) % 100) / 100;
              const y = interpolate(t, [0, 1], [196, 62]);
              const xx = interpolate(t, [0, 0.25, 1], [x + 34, x + 8, x + 8]);
              return <OilDrop key={k} x={xx} y={y} s={0.75} o={p > 0.05 ? interpolate(t, [0, 0.1, 0.9, 1], [0, 1, 1, 0]) : 0} />;
            })}
          </g>
        ))}
      </g>
      <rect x={20} y={60} width={430} height={290} rx={30} fill="none" stroke={INK} strokeWidth={8} />
      {/* oil pooling on the scalp surface */}
      {follicles.map((x, i) => (
        <ellipse key={i} cx={x + 6} cy={60} rx={34 * pool} ry={9 * pool} fill={OIL} stroke={INK} strokeWidth={4} opacity={pool} />
      ))}
    </svg>
  );
};

/* ───────── clock with spinning hands ───────── */

export const Clock: React.FC<{size?: number}> = ({size = 200}) => {
  const {frame} = useT();
  const m = frame * 18;
  const h = frame * 1.5;
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" style={{overflow: 'visible'}}>
      <circle cx={100} cy={106} r={84} fill="white" stroke={INK} strokeWidth={9} />
      <rect x={84} y={4} width={32} height={20} rx={6} fill={RED} stroke={INK} strokeWidth={6} />
      {Array.from({length: 12}).map((_, i) => {
        const a = (i * Math.PI) / 6;
        return <line key={i} x1={100 + Math.sin(a) * 66} y1={106 - Math.cos(a) * 66} x2={100 + Math.sin(a) * 74} y2={106 - Math.cos(a) * 74} stroke={INK} strokeWidth={i % 3 ? 4 : 7} strokeLinecap="round" />;
      })}
      <line x1={100} y1={106} x2={100} y2={64} stroke={INK} strokeWidth={9} strokeLinecap="round" transform={`rotate(${h} 100 106)`} />
      <line x1={100} y1={106} x2={100} y2={44} stroke={RED} strokeWidth={6} strokeLinecap="round" transform={`rotate(${m} 100 106)`} />
      <circle cx={100} cy={106} r={8} fill={INK} />
    </svg>
  );
};

/* ───────── phone with a chat: friend invites, reply ───────── */

const Bubble: React.FC<{y: number; text: string; me?: boolean; p: number}> = ({y, text, me, p}) => {
  const w = Math.min(228, 30 + text.length * 11.2);
  const x = me ? 262 - w : 38;
  return (
    <g transform={`translate(${me ? x + w : x} ${y}) scale(${p}) translate(${me ? -(x + w) : -x} ${-y})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={x} y={y} width={w} height={54} rx={20} fill={me ? '#DCF8C6' : 'white'} stroke={INK} strokeWidth={5} />
      <text x={x + 14} y={y + 34} fontFamily={fontFamily} fontWeight={800} fontSize={19} fill={INK}>
        {text}
      </text>
    </g>
  );
};

export const PhoneChat: React.FC<{p1: number; p2: number; size?: number}> = ({p1, p2, size = 300}) => (
  <svg width={size} height={size * 1.75} viewBox="0 0 300 525" style={{overflow: 'visible'}}>
    <rect x={10} y={10} width={280} height={505} rx={44} fill={INK} />
    <rect x={24} y={28} width={252} height={470} rx={30} fill="#EAF2F5" />
    <rect x={110} y={36} width={80} height={16} rx={8} fill={INK} />
    <rect x={24} y={62} width={252} height={58} fill="#3BA7E0" />
    <circle cx={60} cy={91} r={18} fill="#FFD23F" stroke={INK} strokeWidth={4} />
    <text x={88} y={99} fontFamily={fontFamily} fontWeight={900} fontSize={24} fill="white">
      Kawan
    </text>
    <text x={150} y={160} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={18} fill="#7A8A92">
      6:15 PM
    </text>
    <Bubble y={186} text="Jom keluar makan!" p={p1} />
    <Bubble y={252} text="Aku otw ambil 🚗" p={p1 > 0.9 ? p1 : 0} />
    <Bubble y={340} text="Alamak... 😩" me p={p2} />
  </svg>
);

/* ───────── hearts floating up ───────── */

export const Hearts: React.FC<{size?: number}> = ({size = 160}) => {
  const {frame} = useT();
  return (
    <svg width={size} height={size * 1.6} viewBox="0 0 160 256" style={{overflow: 'visible'}}>
      {[0, 1, 2].map((i) => {
        const t = ((frame * 1.4 + i * 33) % 100) / 100;
        const y = interpolate(t, [0, 1], [230, 20]);
        const x = 60 + Math.sin(t * 6 + i) * 30;
        const s = 0.8 + i * 0.25;
        return (
          <path
            key={i}
            transform={`translate(${x} ${y}) scale(${s})`}
            d="M0 12 C-26 -6 -18 -28 0 -16 C18 -28 26 -6 0 12 Z"
            fill={PINK}
            stroke={INK}
            strokeWidth={4}
            opacity={interpolate(t, [0, 0.15, 0.85, 1], [0, 1, 1, 0])}
          />
        );
      })}
    </svg>
  );
};

/* ───────── hair parting seen from above (shared by spray + massage) ───────── */

const HairTop: React.FC = () => (
  <g>
    <path d="M10 260 Q10 40 200 30 Q390 40 390 260 Z" fill={HAIR} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {[-150, -100, -50, 50, 100, 150].map((dx) => (
      <path key={dx} d={`M200 40 Q${200 + dx * 0.9} 120 ${200 + dx * 1.2} 255`} stroke={HAIR_LIGHT} strokeWidth={6} fill="none" strokeLinecap="round" />
    ))}
    {/* parting: a line of scalp */}
    <path d="M200 34 L200 258" stroke={SKIN} strokeWidth={12} strokeLinecap="round" />
  </g>
);

/* ───────── shake the can, then spray the roots from 30 cm ───────── */

const Can: React.FC = () => (
  <g>
    <rect x={-40} y={-30} width={80} height={200} rx={26} fill="#F7B8D4" stroke={INK} strokeWidth={7} />
    <path d="M-18 10 Q12 40 -10 80 Q-30 120 8 150" stroke={PINK} strokeWidth={14} fill="none" strokeLinecap="round" />
    <rect x={-34} y={-78} width={68} height={52} rx={14} fill={INK} />
    <rect x={-10} y={-92} width={20} height={16} rx={4} fill="#555" stroke={INK} strokeWidth={4} />
    <rect x={-30} y={0} width={10} height={120} rx={5} fill="white" opacity={0.5} />
  </g>
);

export const SprayDemo: React.FC<{shake: number; spray: number; label: number; size?: number}> = ({shake, spray, label, size = 640}) => {
  const {frame} = useT();
  const wob = shake * Math.sin(frame * 1.6) * 14;
  return (
    <svg width={size} height={size * 0.62} viewBox="0 0 640 400" style={{overflow: 'visible'}}>
      <g transform="translate(360 70) scale(0.62)">
        <HairTop />
      </g>
      <g transform={`translate(130 236) rotate(${58 + wob})`}>
        <Can />
      </g>
      {/* mist */}
      {Array.from({length: 26}).map((_, i) => {
        const t = ((frame * 2.4 + random(`m${i}`) * 100) % 100) / 100;
        const sx = 210;
        const sy = 184;
        const ex = 440 + random(`e${i}`) * 90;
        const ey = 108 + random(`f${i}`) * 70;
        const x = sx + (ex - sx) * t;
        const y = sy + (ey - sy) * t + Math.sin(i) * 10 * t;
        return <circle key={i} cx={x} cy={y} r={4 + t * 7} fill="white" stroke="#C9C1D8" strokeWidth={2} opacity={spray * interpolate(t, [0, 0.1, 0.8, 1], [0, 0.95, 0.8, 0])} />;
      })}
      {/* 30 cm dimension arrow */}
      <g opacity={label} transform={`translate(0 ${(1 - label) * 20})`}>
        <line x1={210} y1={340} x2={480} y2={340} stroke={INK} strokeWidth={7} strokeDasharray="14 10" />
        <path d="M228 324 L208 340 L228 356 M462 324 L482 340 L462 356" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x={285} y={312} width={120} height={56} rx={28} fill={PINK} stroke={INK} strokeWidth={6} />
        <text x={345} y={351} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={32} fill="white">
          30 CM
        </text>
      </g>
    </svg>
  );
};

/* ───────── fingertips massaging the roots ───────── */

const Fingertip: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-22} y={-90} width={44} height={110} rx={22} fill={SKIN} stroke={INK} strokeWidth={7} />
    <rect x={-13} y={-6} width={26} height={22} rx={10} fill="#F7C6D3" stroke={INK} strokeWidth={4} />
  </g>
);

export const FingertipMassage: React.FC<{p: number; size?: number}> = ({p, size = 440}) => {
  const {frame} = useT();
  const c = (k: number) => [Math.cos(frame / 4 + k) * 10 * p, Math.sin(frame / 4 + k) * 7 * p];
  return (
    <svg width={size} height={size * 0.8} viewBox="0 0 440 352" style={{overflow: 'visible'}}>
      <g transform="translate(20 80)">
        <HairTop />
      </g>
      {/* back of the hand + wrist, above the fingers */}
      <g transform={`translate(${c(1)[0] * 0.6} ${c(1)[1] * 0.6})`}>
        <path d="M150 -60 L290 -60 L300 20 Q220 44 140 20 Z" fill={SKIN} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M112 74 Q100 30 140 14 Q220 -8 300 14 Q340 30 328 74 Q220 96 112 74 Z" fill={SKIN} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      </g>
      {[
        [140, 150, -12],
        [220, 128, 0],
        [300, 150, 12],
      ].map(([x, y, r], i) => {
        const [dx, dy] = c(i * 2);
        return <Fingertip key={i} x={x + dx} y={y + dy} r={r} />;
      })}
      {/* motion arcs */}
      <g stroke="white" strokeWidth={6} fill="none" strokeLinecap="round" opacity={p * (0.6 + Math.sin(frame / 3) * 0.4)}>
        <path d="M100 196 Q90 216 104 232" />
        <path d="M340 196 Q350 216 336 232" />
      </g>
    </svg>
  );
};

/* ───────── white residue that disappears, then a tick ───────── */

export const NoResidue: React.FC<{fade: number; tick: number; size?: number}> = ({fade, tick, size = 420}) => (
  <svg width={size} height={size * 0.86} viewBox="0 0 420 360" style={{overflow: 'visible'}}>
    <g transform="translate(10 60)">
      <HairTop />
    </g>
    {Array.from({length: 22}).map((_, i) => (
      <circle key={i} cx={70 + random(`rx${i}`) * 280} cy={130 + random(`ry${i}`) * 170} r={6 + random(`rr${i}`) * 7} fill="white" stroke="#D8D2E0" strokeWidth={2} opacity={1 - fade} />
    ))}
    <g transform={`translate(350 80) scale(${tick})`}>
      <circle r={56} fill={GREEN} stroke={INK} strokeWidth={8} />
      <path d="M-26 2 L-8 20 L28 -18" stroke="white" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  </svg>
);
