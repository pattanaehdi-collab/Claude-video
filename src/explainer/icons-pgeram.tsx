import React from 'react';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {SKIN, useT} from './icons';
import {TudungHead} from './icons-pwomen';

/* Cute aggression x Pentavite Women's Multi (voice Nurin, woman presenter). */

const RED = '#E5362F';
const PINK = '#F07BA8';
const T = (x: number, y: number, s: number, t: string, fill = INK) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={s} fill={fill}>
    {t}
  </text>
);
const Heart: React.FC<{x: number; y: number; s?: number; fill?: string}> = ({x, y, s = 1, fill = RED}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 14 C-30 -8 -20 -36 0 -18 C20 -36 30 -8 0 14 Z" fill={fill} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
);
const ManHead: React.FC<{x: number; y: number; s?: number; mood?: 'happy' | 'shock'}> = ({x, y, s = 1, mood = 'happy'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={58} fill={SKIN} stroke={INK} strokeWidth={7} />
    <path d="M-56 -8 Q-54 -66 2 -66 Q56 -64 56 -10 Q40 -38 2 -38 Q-34 -38 -56 -8 Z" fill="#1B1716" stroke={INK} strokeWidth={5} />
    <circle cx={-20} cy={2} r={6} fill={INK} />
    <circle cx={20} cy={2} r={6} fill={INK} />
    {mood === 'shock' ? <ellipse cx={0} cy={30} rx={10} ry={13} fill="#8E2E3E" stroke={INK} strokeWidth={4} /> : <path d="M-18 24 Q0 40 18 24" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />}
  </g>
);

/** Newlywed wife with heart eyes, about to bite her husband's cheek: "NYAM!". */
export const WifeBite: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const lunge = Math.max(0, Math.sin(frame / 6)) * 14;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={210} r={175} fill="#FDE3EE" />
      {/* husband */}
      <path d="M200 400 Q210 300 280 290 Q350 296 360 400 Z" fill="#3B6FD6" stroke={INK} strokeWidth={7} />
      <ManHead x={282} y={224} s={1} mood="shock" />
      {/* sweat drop */}
      <path d="M338 170 Q346 184 338 192 Q330 184 338 170 Z" fill="#7FB8E8" stroke={INK} strokeWidth={3} />
      {/* wife leaning in */}
      <g transform={`translate(${lunge} 0)`}>
        <path d="M40 400 Q40 300 110 292 Q170 296 190 400 Z" fill="#111" stroke={INK} strokeWidth={7} />
        <path d="M96 300 L110 340 L124 300 Z" fill="#FFD23F" />
        <TudungHead x={120} y={222} s={0.9} mood="happy" color="#FFD23F" />
        <Heart x={102} y={218} s={0.45} />
        <Heart x={138} y={218} s={0.45} />
        <ellipse cx={170} cy={252} rx={14} ry={11} fill="#8E2E3E" stroke={INK} strokeWidth={4} />
        <path d="M160 246 L164 254 L168 246 L172 254 L176 246" stroke="white" strokeWidth={3} fill="none" />
      </g>
      {/* bite marks */}
      <g opacity={lunge > 8 ? 1 : 0.3}>
        <path d="M228 236 Q236 228 244 236 Q252 228 260 236" stroke={RED} strokeWidth={4} fill="none" />
      </g>
      <g transform={`translate(200 80) rotate(-6) scale(${1 + Math.sin(frame / 4) * 0.05})`}>
        <path d="M-80 -30 L80 -30 Q96 -30 96 -14 L96 18 Q96 34 80 34 L10 34 L-6 56 L-10 34 L-80 34 Q-96 34 -96 18 L-96 -14 Q-96 -30 -80 -30 Z" fill="white" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {T(0, 14, 36, 'NYAM!', RED)}
      </g>
    </svg>
  );
};

/** "BUKAN GILA": the dizzy face gets crossed out; "CUTE AGGRESSION" badge. */
export const NotCrazy: React.FC<{size?: number; badge?: number}> = ({size = 720, badge = 0}) => {
  const {frame} = useT();
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={175} fill="#FFF3D6" />
      <g opacity={1 - badge * 0.85} transform={`translate(200 ${170 - badge * 40}) scale(${1 - badge * 0.35})`}>
        <circle r={90} fill="#FFD84D" stroke={INK} strokeWidth={8} />
        {[-32, 32].map((x) => (
          <path key={x} transform={`translate(${x} -14) rotate(${frame * 8})`} d="M0 0 m-14 0 a14 14 0 1 0 28 0 a10 10 0 1 0 -20 0 a6 6 0 1 0 12 0" stroke={INK} strokeWidth={5} fill="none" />
        ))}
        <path d="M-34 40 Q-18 24 0 40 Q18 56 34 40" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d="M-110 -110 L110 110" stroke={RED} strokeWidth={16} strokeLinecap="round" />
        <g transform="translate(0 140)">{T(0, 0, 34, 'BUKAN GILA', RED)}</g>
      </g>
      {badge > 0 ? (
        <g transform={`translate(200 230) scale(${badge}) rotate(-4)`}>
          <rect x={-150} y={-70} width={300} height={140} rx={28} fill={PINK} stroke={INK} strokeWidth={8} />
          {T(0, -12, 44, 'CUTE', 'white')}
          {T(0, 38, 40, 'AGGRESSION', 'white')}
          <Heart x={-150} y={-66} s={1} />
          <Heart x={150} y={62} s={0.8} />
        </g>
      ) : null}
    </svg>
  );
};

/** Balance scale: big heart on one side, tiny angry fist on the other; levels out at balance = 1. */
export const LoveBalance: React.FC<{size?: number; balance?: number}> = ({size = 720, balance = 0}) => {
  const {frame} = useT();
  const tilt = (1 - balance) * 18 + Math.sin(frame / 10) * 1.5;
  const rad = (tilt * Math.PI) / 180;
  const lx = 200 - Math.cos(rad) * 130;
  const ly = 130 + Math.sin(rad) * 130;
  const rx = 200 + Math.cos(rad) * 130;
  const ry = 130 - Math.sin(rad) * 130;
  const pan = (x: number, y: number, node: React.ReactNode) => (
    <g>
      <path d={`M${x} ${y} L${x - 50} ${y + 90} M${x} ${y} L${x + 50} ${y + 90}`} stroke={INK} strokeWidth={4} />
      <path d={`M${x - 64} ${y + 90} Q${x} ${y + 130} ${x + 64} ${y + 90} Z`} fill="#C9A24A" stroke={INK} strokeWidth={6} />
      <g transform={`translate(${x} ${y + 70})`}>{node}</g>
    </g>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={210} r={175} fill="#FDE3EE" />
      <rect x={190} y={130} width={20} height={220} fill="#8B5A2B" stroke={INK} strokeWidth={6} />
      <rect x={140} y={344} width={120} height={22} rx={8} fill="#8B5A2B" stroke={INK} strokeWidth={6} />
      <path d={`M${lx} ${ly} L${rx} ${ry}`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <circle cx={200} cy={130} r={12} fill="#FFD23F" stroke={INK} strokeWidth={5} />
      {pan(lx, ly, <Heart x={0} y={-10} s={1.6} />)}
      {pan(
        rx,
        ry,
        <g transform="translate(0 -14)">
          <rect x={-26} y={-24} width={52} height={40} rx={14} fill={SKIN} stroke={INK} strokeWidth={5} />
          <path d="M-14 -24 L-14 -8 M0 -24 L0 -8 M14 -24 L14 -8" stroke={INK} strokeWidth={3} />
          <path d="M-14 -38 L-4 -30 M14 -38 L4 -30" stroke={RED} strokeWidth={4} strokeLinecap="round" />
        </g>,
      )}
      {balance > 0.95 ? (
        <g transform="translate(200 60) rotate(-3)">
          <rect x={-74} y={-22} width={148} height={40} rx={10} fill="#2E9E5B" stroke={INK} strokeWidth={5} />
          {T(0, 8, 22, 'SEIMBANG', 'white')}
        </g>
      ) : null}
    </svg>
  );
};

/** Brain with hearts saying "AKU SAYANG KAU!". */
export const LoveBrain: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const b = 1 + Math.sin(frame / 5) * 0.03;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={220} r={170} fill="#FDE3EE" />
      <g transform={`translate(150 250) scale(${b})`}>
        <path d="M-100 0 Q-110 -70 -50 -86 Q-20 -120 30 -96 Q90 -100 100 -40 Q124 20 80 60 Q40 96 -20 80 Q-80 80 -100 0 Z" fill="#F7B3C8" stroke={INK} strokeWidth={8} />
        <path d="M-60 -40 Q-30 -60 -10 -30 Q10 -60 40 -40 M-70 20 Q-40 0 -10 20 Q20 0 60 20 M0 -86 Q-6 -20 0 70" stroke="#C9678A" strokeWidth={6} fill="none" strokeLinecap="round" />
        <circle cx={-34} cy={-4} r={8} fill={INK} />
        <circle cx={34} cy={-4} r={8} fill={INK} />
        <path d="M-20 24 Q0 40 20 24" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
      <g transform="translate(270 96) rotate(5)">
        <path d="M-110 -40 L110 -40 Q126 -40 126 -24 L126 24 Q126 40 110 40 L-40 40 L-70 70 L-66 40 L-110 40 Q-126 40 -126 24 L-126 -24 Q-126 -40 -110 -40 Z" fill="white" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {T(0, 11, 24, 'AKU SAYANG KAU!', RED)}
      </g>
      {[0, 1, 2, 3].map((i) => {
        const t = ((frame + i * 20) % 80) / 80;
        return <Heart key={i} x={260 + i * 28} y={330 - t * 140} s={0.5 + (i % 2) * 0.2} />;
      })}
    </svg>
  );
};

/** Husband comes home; wife slumped on the sofa, too tired to get up. */
export const SofaTired: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const z = (frame % 60) / 60;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={210} r={175} fill="#ECE8E0" />
      {/* door + husband */}
      <rect x={270} y={60} width={100} height={220} rx={6} fill="#B07A4A" stroke={INK} strokeWidth={7} />
      <ManHead x={320} y={150} s={0.7} />
      <path d="M284 282 Q290 200 320 196 Q350 200 356 282 Z" fill="#3B6FD6" stroke={INK} strokeWidth={6} />
      <g transform="translate(320 50)">
        <rect x={-78} y={-20} width={156} height={34} rx={10} fill="white" stroke={INK} strokeWidth={4} />
        {T(0, 3, 12, 'ASSALAMUALAIKUM!')}
      </g>
      {/* sofa */}
      <rect x={20} y={250} width={240} height={90} rx={24} fill="#C86FA0" stroke={INK} strokeWidth={7} />
      <rect x={30} y={200} width={220} height={70} rx={24} fill="#D98AB4" stroke={INK} strokeWidth={7} />
      {/* wife slumped */}
      <path d="M70 330 Q80 260 140 262 Q200 266 210 330 Z" fill="#111" stroke={INK} strokeWidth={6} />
      <g transform="rotate(-22 130 220)">
        <TudungHead x={130} y={220} s={0.7} mood="tired" color="#FFD23F" />
      </g>
      {T(70 + z * 20, 160 - z * 40, 22 + z * 10, 'Z', '#8C6BA8')}
      {T(100 + z * 20, 130 - z * 40, 16 + z * 8, 'z', '#8C6BA8')}
      <rect x={20} y={338} width={20} height={30} fill="#8B5A2B" stroke={INK} strokeWidth={5} />
      <rect x={240} y={338} width={20} height={30} fill="#8B5A2B" stroke={INK} strokeWidth={5} />
    </svg>
  );
};

/** Heart is still full (love hasn't gone). */
export const HeartStill: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const beat = 1 + Math.abs(Math.sin(frame / 8)) * 0.08;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={175} fill="#FDE3EE" />
      <Heart x={200} y={200} s={5 * beat} />
      <g transform="translate(300 300)">
        <circle r={44} fill="#2E9E5B" stroke={INK} strokeWidth={6} />
        <path d="M-20 0 L-6 14 L22 -14" stroke="white" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {T(200, 372, 30, 'SAYANG MASIH ADA')}
    </svg>
  );
};
