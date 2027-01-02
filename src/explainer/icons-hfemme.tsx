import React from 'react';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/* Hana Femme hair removal cream (voice Sifupat, male presenter).
 * Intimate areas drawn only as symbols: a curry puff ("karipap") and an original grumpy chick
 * ("angry bird" slang; deliberately not any existing game character), plus two eggs. */

const RED = '#E5362F';
const PINK = '#F07BA8';
const ROSE = '#D94A77';
const GREEN = '#2E9E5B';
const YELLOW = '#F4C64E';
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
const Sparkle: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -16 L5 -5 L16 0 L5 5 L0 16 L-5 5 L-16 0 L-5 -5 Z" fill={YELLOW} stroke={INK} strokeWidth={3} />
);

/** Stubble spikes around a path outline. */
const Spikes: React.FC<{pts: [number, number, number][]}> = ({pts}) => (
  <g>
    {pts.map(([x, y, a], i) => (
      <path key={i} d="M0 0 L0 -16" transform={`translate(${x} ${y}) rotate(${a})`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
    ))}
  </g>
);

/** Curry puff with a face. smooth = shiny, no spikes. */
const Karipap: React.FC<{x: number; y: number; s?: number; smooth?: boolean}> = ({x, y, s = 1, smooth = false}) => {
  const spikes: [number, number, number][] = [];
  for (let i = 0; i <= 10; i++) {
    const t = Math.PI + (i / 10) * Math.PI;
    spikes.push([Math.cos(t) * 86, Math.sin(t) * 62 + 10, (t * 180) / Math.PI + 90]);
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {smooth ? null : <Spikes pts={spikes} />}
      <path d="M-90 20 Q-90 -56 0 -56 Q90 -56 90 20 Z" fill="#E9A748" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-90 20 L90 20" stroke={INK} strokeWidth={6} />
      {Array.from({length: 9}).map((_, i) => (
        <path key={i} d={`M${-80 + i * 20} 20 q10 14 20 0`} stroke={INK} strokeWidth={5} fill="#D88F33" />
      ))}
      {smooth ? (
        <>
          <path d="M-26 -22 Q-18 -30 -10 -22 M10 -22 Q18 -30 26 -22" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M-12 -6 Q0 6 12 -6" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M-60 -26 Q-50 -44 -30 -46" stroke="white" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
        </>
      ) : (
        <>
          <path d="M-26 -20 L-10 -16 M26 -20 L10 -16" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <circle cx={-18} cy={-8} r={5} fill={INK} />
          <circle cx={18} cy={-8} r={5} fill={INK} />
          <path d="M-12 8 Q0 0 12 8" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        </>
      )}
    </g>
  );
};

/** Original grumpy round chick (blue-purple), with stubble unless smooth. */
const GrumpyChick: React.FC<{x: number; y: number; s?: number; smooth?: boolean}> = ({x, y, s = 1, smooth = false}) => {
  const spikes: [number, number, number][] = [];
  for (let i = 0; i < 16; i++) {
    const t = (i / 16) * Math.PI * 2;
    if (Math.sin(t) > 0.55) continue;
    spikes.push([Math.cos(t) * 66, Math.sin(t) * 66, (t * 180) / Math.PI + 90]);
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {smooth ? null : <Spikes pts={spikes} />}
      <path d="M-10 -64 Q-4 -86 10 -80 Q2 -72 6 -62" fill="#7A6BD0" stroke={INK} strokeWidth={5} />
      <circle r={64} fill="#8F80E0" stroke={INK} strokeWidth={6} />
      <ellipse cx={0} cy={26} rx={36} ry={26} fill="#E4DEFF" />
      {smooth ? (
        <path d="M-30 -12 Q-20 -22 -10 -12 M10 -12 Q20 -22 30 -12" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      ) : (
        <>
          <circle cx={-20} cy={-10} r={10} fill="white" stroke={INK} strokeWidth={3} />
          <circle cx={20} cy={-10} r={10} fill="white" stroke={INK} strokeWidth={3} />
          <circle cx={-18} cy={-8} r={4} fill={INK} />
          <circle cx={18} cy={-8} r={4} fill={INK} />
          <path d="M-32 -30 L-10 -22 M32 -30 L10 -22" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        </>
      )}
      <path d="M-12 4 L12 4 L0 18 Z" fill="#F59A2E" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {smooth ? <path d="M-40 -34 Q-30 -50 -12 -52" stroke="white" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} /> : null}
    </g>
  );
};

/** Scene 1: prickly karipap + grumpy chick = cactus. */
export const KaktusPair: React.FC<{size?: number}> = ({size = 720}) => (
  <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
    <circle cx={200} cy={200} r={180} fill="#E7F3EC" />
    {/* tiny cactus */}
    <g transform="translate(200 90)">
      <rect x={-14} y={-40} width={28} height={70} rx={14} fill={GREEN} stroke={INK} strokeWidth={5} />
      <path d="M-14 0 Q-34 0 -34 -20 M14 -8 Q34 -8 34 -28" stroke={INK} strokeWidth={5} fill="none" />
      <rect x={-22} y={28} width={44} height={22} rx={4} fill="#C9743A" stroke={INK} strokeWidth={5} />
    </g>
    <Karipap x={120} y={250} s={0.95} />
    <GrumpyChick x={290} y={240} s={0.95} />
    <Tag x={200} y={360} w={170} t="KAKTUS?" fill={GREEN} s={24} />
  </svg>
);

/** Scene 2: skin cross-section, razor cuts at the surface, root stays and regrows. */
export const SurfaceCut: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const grow = 8 + ((frame % 60) / 60) * 34;
  const bx = 40 + ((frame * 5) % 340);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#FFF3D6" />
      <rect x={30} y={190} width={340} height={150} rx={16} fill="#F2C9A8" stroke={INK} strokeWidth={6} />
      <rect x={30} y={190} width={340} height={30} fill="#E8B48E" stroke={INK} strokeWidth={5} />
      {[90, 160, 230, 300].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={300} rx={16} ry={20} fill="#C9743A" stroke={INK} strokeWidth={4} />
          <path d={`M${x} 290 L${x} 190`} stroke="#3A2A20" strokeWidth={7} />
          <path d={`M${x} 190 L${x} ${190 - grow}`} stroke="#3A2A20" strokeWidth={7} strokeLinecap="round" />
        </g>
      ))}
      {/* razor sliding */}
      <g transform={`translate(${bx} 172)`}>
        <rect x={-34} y={-14} width={68} height={22} rx={6} fill="#9AA5B1" stroke={INK} strokeWidth={5} />
        <path d="M0 -14 L10 -80" stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <path d="M0 -14 L10 -80" stroke={PINK} strokeWidth={6} strokeLinecap="round" />
      </g>
      <Tag x={110} y={370} w={170} t="AKAR KEKAL" fill="#8A5A2B" s={20} rot={-2} />
      <path d="M320 150 L320 110 M308 122 L320 108 L332 122" stroke={RED} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Tag x={300} y={370} w={170} t="CEPAT TIMBUL" s={20} rot={2} />
    </svg>
  );
};

/** Scene 3: shaved skin patch, tags pedih / merah / gelap pop in. */
export const ShaveIrritation: React.FC<{size?: number; pop?: number[]}> = ({size = 720, pop = [1, 1, 1]}) => (
  <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
    <circle cx={200} cy={200} r={180} fill="#FDE4E1" />
    <ellipse cx={200} cy={220} rx={150} ry={110} fill="#F2C9A8" stroke={INK} strokeWidth={6} />
    {/* darker patch grows with the third pop */}
    <ellipse cx={200} cy={230} rx={90 * pop[2]} ry={60 * pop[2]} fill="#8A5A3C" opacity={0.45} />
    {/* red bumps */}
    {[[130, 200], [170, 180], [220, 200], [260, 230], [150, 250], [240, 260], [200, 240]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={9 * pop[1]} fill={RED} stroke={INK} strokeWidth={3} opacity={pop[1] > 0.01 ? 0.9 : 0} />
    ))}
    {/* stubble dots */}
    {Array.from({length: 30}).map((_, i) => (
      <circle key={i} cx={90 + ((i * 53) % 220)} cy={150 + ((i * 37) % 140)} r={2.5} fill={INK} />
    ))}
    <Tag x={110} y={90} w={130} t="PEDIH" p={pop[0]} rot={-8} />
    <Tag x={300} y={90} w={130} t="MERAH" fill={ROSE} p={pop[1]} rot={6} />
    <Tag x={200} y={360} w={130} t="GELAP" fill="#5B4636" p={pop[2]} rot={-2} />
  </svg>
);

/** Drawn product tube (placeholder until the owner's footage arrives). */
const Tube: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60 -130 L60 -130 L48 110 L-48 110 Z" fill="#FFF1F5" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-60 -130 L60 -130 L58 -104 L-58 -104 Z" fill={ROSE} stroke={INK} strokeWidth={5} />
    <rect x={-30} y={110} width={60} height={40} rx={8} fill={ROSE} stroke={INK} strokeWidth={6} />
    {/* rose */}
    <circle cx={0} cy={-50} r={24} fill={PINK} stroke={INK} strokeWidth={4} />
    <path d="M-10 -52 Q0 -64 10 -52 Q0 -42 -10 -52" fill={ROSE} stroke={INK} strokeWidth={3} />
    <path d="M0 -26 L0 -8 M0 -16 Q-14 -20 -16 -8" stroke={GREEN} strokeWidth={4} fill="none" />
    {T(0, 26, 24, 'HANA', ROSE)}
    {T(0, 52, 22, 'FEMME', ROSE)}
    <path d="M-30 70 L30 70" stroke={PINK} strokeWidth={4} />
    {T(0, 92, 11, 'HAIR REMOVAL CREAM', INK)}
  </g>
);

/** Scene 4: the product. */
export const HanaTube: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#FDE8EF" />
      <Tube x={200} y={190} s={1.05} r={Math.sin(frame / 12) * 3} />
      <Sparkle x={80} y={90} s={1.2} />
      <Sparkle x={320} y={110} />
      <Sparkle x={330} y={300} s={1.1} />
    </svg>
  );
};

/** Scene 5: sapu (cold) → tunggu 5 minit → lap, popping one by one. */
export const ThreeSteps: React.FC<{size?: number; pop?: number[]}> = ({size = 720, pop = [1, 1, 1]}) => {
  const {frame} = useT();
  const Step: React.FC<{x: number; y: number; p: number; n: number; label: string; children: React.ReactNode}> = ({x, y, p, n, label, children}) => (
    <g transform={`translate(${x} ${y}) scale(${p})`} opacity={p > 0.01 ? 1 : 0}>
      <rect x={-78} y={-78} width={156} height={156} rx={24} fill="white" stroke={INK} strokeWidth={7} />
      {children}
      <circle cx={-66} cy={-66} r={20} fill={ROSE} stroke={INK} strokeWidth={5} />
      {T(-66, -58, 22, String(n), 'white')}
      {T(0, 104, 22, label)}
    </g>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <Step x={105} y={72} p={pop[0]} n={1} label="SAPU">
        <path d="M-50 30 Q0 0 50 30 L50 50 L-50 50 Z" fill="#F2C9A8" stroke={INK} strokeWidth={4} />
        <path d="M-40 26 Q0 -6 40 26" stroke="white" strokeWidth={14} fill="none" strokeLinecap="round" />
        {/* snowflake = cold */}
        <g transform="translate(0 -30)" stroke="#2F8FD0" strokeWidth={5} strokeLinecap="round">
          <path d="M0 -24 L0 24 M-21 -12 L21 12 M-21 12 L21 -12" />
        </g>
      </Step>
      <Step x={295} y={72} p={pop[1]} n={2} label="5 MINIT">
        <circle r={44} fill="#FFF3D6" stroke={INK} strokeWidth={5} />
        <path d="M0 0 L0 -32" transform={`rotate(${(frame * 6) % 360})`} stroke={RED} strokeWidth={5} strokeLinecap="round" />
        <circle r={5} fill={INK} />
      </Step>
      <Step x={200} y={288} p={pop[2]} n={3} label="LAP, TANGGAL!">
        <path d="M-56 30 L56 30 L56 52 L-56 52 Z" fill="#F2C9A8" stroke={INK} strokeWidth={4} />
        <g transform={`translate(${-20 + Math.sin(frame / 6) * 20} 0)`}>
          <rect x={-10} y={-50} width={20} height={70} rx={6} fill={ROSE} stroke={INK} strokeWidth={4} transform="rotate(30)" />
        </g>
        {[-40, -26, 36, 46].map((x, i) => (
          <path key={i} d={`M${x} 24 l${i % 2 ? 6 : -6} -14`} stroke="#3A2A20" strokeWidth={4} strokeLinecap="round" />
        ))}
      </Step>
    </svg>
  );
};

/** Scene 6: a snail carrying a hair + calendar: smooth lasts longer. */
export const SlowGrow: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const x = 90 + ((frame * 0.6) % 60);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#E7F3EC" />
      {/* calendar */}
      <g transform="translate(260 140)">
        <rect x={-90} y={-80} width={180} height={160} rx={16} fill="white" stroke={INK} strokeWidth={7} />
        <rect x={-90} y={-80} width={180} height={36} rx={16} fill={ROSE} stroke={INK} strokeWidth={6} />
        {Array.from({length: 14}).map((_, i) => {
          const cx = -64 + (i % 7) * 21;
          const cy = -20 + Math.floor(i / 7) * 40;
          return (
            <g key={i}>
              <rect x={cx - 8} y={cy - 8} width={16} height={16} rx={3} fill={i < 7 ? '#CDEBD8' : '#F2F2F2'} stroke={INK} strokeWidth={2} />
              {i < 7 ? <path d={`M${cx - 5} ${cy} l4 4 l7 -8`} stroke={GREEN} strokeWidth={3} fill="none" /> : null}
            </g>
          );
        })}
        {T(0, -54, 18, 'LICIN', 'white')}
      </g>
      {/* snail with one hair */}
      <g transform={`translate(${x} 300)`}>
        <path d="M-50 20 Q-60 -10 -40 -14 L40 -14 Q70 -14 70 20 Z" fill="#F2C9A8" stroke={INK} strokeWidth={5} />
        <circle cx={-6} cy={-34} r={36} fill="#E9A748" stroke={INK} strokeWidth={6} />
        <path d="M-6 -34 m-20 0 a20 20 0 1 0 20 -20 a12 12 0 1 0 12 12" stroke={INK} strokeWidth={4} fill="none" />
        <path d="M56 -14 L62 -40 M64 -14 L74 -38" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <circle cx={62} cy={-42} r={4} fill={INK} />
        <circle cx={75} cy={-40} r={4} fill={INK} />
        <path d="M-6 -70 Q4 -100 -10 -120" stroke="#3A2A20" strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
      <Tag x={200} y={372} w={230} t="TAHAN LEBIH LAMA" fill={GREEN} s={20} />
    </svg>
  );
};

/** Scene 7: ingredient badges popping one by one. */
export const IngredientBadges: React.FC<{size?: number; pop?: number[]}> = ({size = 720, pop = [1, 1, 1]}) => {
  const items = [
    {x: 110, y: 110, label: 'CENTELLA', c: GREEN},
    {x: 290, y: 110, label: 'NIACINAMIDE', c: '#2F8FD0'},
    {x: 200, y: 285, label: 'GLYCERIN', c: '#8A6BB0'},
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {items.map((it, i) => (
        <g key={it.label} transform={`translate(${it.x} ${it.y}) scale(${pop[i]})`} opacity={pop[i] > 0.01 ? 1 : 0}>
          <circle r={76} fill="white" stroke={INK} strokeWidth={7} />
          {i === 0 ? (
            <g fill={GREEN} stroke={INK} strokeWidth={4}>
              <circle cx={-16} cy={-10} r={20} />
              <circle cx={16} cy={-10} r={20} />
              <circle cx={0} cy={-32} r={20} />
              <path d="M0 -6 L0 30" fill="none" />
            </g>
          ) : (
            <path d="M0 -50 Q30 -10 26 10 Q20 34 0 34 Q-20 34 -26 10 Q-30 -10 0 -50 Z" fill={it.c} stroke={INK} strokeWidth={5} />
          )}
          <rect x={-74} y={44} width={148} height={34} rx={17} fill={it.c} stroke={INK} strokeWidth={5} />
          {T(0, 68, it.label.length > 9 ? 15 : 18, it.label, 'white')}
        </g>
      ))}
    </svg>
  );
};

/** Scene 8: rose scent drifts to the person beside, who smiles. */
export const RoseScent: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#FDE8EF" />
      <g transform="translate(110 220)">
        <path d="M0 40 L0 150" stroke={GREEN} strokeWidth={10} />
        <path d="M0 100 Q-40 80 -50 110 Q-20 120 0 100" fill={GREEN} stroke={INK} strokeWidth={4} />
        <circle r={58} fill={ROSE} stroke={INK} strokeWidth={6} />
        <path d="M-30 -6 Q0 -40 30 -6 Q0 24 -30 -6" fill={PINK} stroke={INK} strokeWidth={4} />
        <path d="M-14 -8 Q0 -22 14 -8" stroke={INK} strokeWidth={4} fill="none" />
      </g>
      {[0, 1, 2].map((i) => {
        const t = ((frame + i * 15) % 45) / 45;
        return <path key={i} d={`M${160 + t * 90} ${190 - i * 20} q15 -12 30 0 q15 12 30 0`} stroke={PINK} strokeWidth={6} fill="none" strokeLinecap="round" opacity={1 - t} />;
      })}
      {/* person beside, sniffing happily */}
      <g transform="translate(300 180)">
        <circle r={52} fill={SKIN} stroke={INK} strokeWidth={6} />
        <path d="M-50 -6 Q-48 -58 2 -58 Q50 -56 50 -8 Q36 -32 2 -32 Q-32 -32 -50 -6 Z" fill="#1B1716" stroke={INK} strokeWidth={5} />
        <path d="M-26 4 Q-17 -6 -8 4 M8 4 Q17 -6 26 4" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M-14 22 Q0 34 14 22" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M-62 60 Q-64 46 -40 44 L40 44 Q64 46 62 60 L62 120 L-62 120 Z" fill="#7BB6E0" stroke={INK} strokeWidth={6} />
      </g>
      {[[250, 90], [340, 90]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y - (frame % 30)}) scale(0.6)`} d="M0 14 C-30 -8 -20 -36 0 -18 C20 -36 30 -8 0 14 Z" fill={RED} stroke={INK} strokeWidth={5} opacity={1 - (frame % 30) / 30} />
      ))}
      <Tag x={200} y={372} w={170} t="BAU ROSE" fill={ROSE} s={22} />
    </svg>
  );
};

/** Scene 9: razor nick with a plaster, and an electric shaver pinching two eggs. */
export const ShaverOuch: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const shake = Math.sin(frame / 1.5) * 3;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#FDE4E1" />
      {/* skin with nick + plaster */}
      <g transform="translate(110 120)">
        <ellipse rx={80} ry={50} fill="#F2C9A8" stroke={INK} strokeWidth={6} />
        <path d="M-40 0 L30 -6" stroke={RED} strokeWidth={6} strokeLinecap="round" />
        <g transform="rotate(-20)">
          <rect x={-40} y={-14} width={80} height={28} rx={12} fill="#F5D0A8" stroke={INK} strokeWidth={4} />
          <rect x={-14} y={-10} width={28} height={20} rx={4} fill="#EFE2D0" />
        </g>
        <path d="M40 30 q6 10 0 16 q-6 -6 0 -16" fill={RED} stroke={INK} strokeWidth={2} />
      </g>
      {/* electric shaver pinching eggs */}
      <g transform={`translate(${270 + shake} 250)`}>
        <ellipse cx={-34} cy={30} rx={34} ry={44} fill="#FFF8E6" stroke={INK} strokeWidth={6} />
        <ellipse cx={34} cy={30} rx={34} ry={44} fill="#FFF8E6" stroke={INK} strokeWidth={6} />
        <path d="M-46 20 L-36 30 M-22 20 L-32 30 M22 20 L32 30 M46 20 L36 30" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <path d="M-44 52 Q-34 44 -24 52 M24 52 Q34 44 44 52" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
        <g transform="translate(0 -70)">
          <rect x={-26} y={-70} width={52} height={90} rx={20} fill="#5B5B66" stroke={INK} strokeWidth={6} />
          <rect x={-40} y={10} width={80} height={24} rx={8} fill="#9AA5B1" stroke={INK} strokeWidth={5} />
          <path d="M-30 34 L-24 44 L-18 34 L-12 44 L-6 34 L0 44 L6 34 L12 44 L18 34 L24 44 L30 34" stroke={INK} strokeWidth={3} fill="none" />
        </g>
      </g>
      {[[200, 200], [340, 190]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} l${i ? 14 : -14} -14 M${x + (i ? 4 : -4)} ${y + 10} l${i ? 18 : -18} -4`} stroke={RED} strokeWidth={5} strokeLinecap="round" />
      ))}
      <Tag x={200} y={372} w={190} t="SAKIT WEY!" s={24} />
    </svg>
  );
};

/** Scene 10: three tubes, price under RM20, buy 3. */
export const BuyThree: React.FC<{size?: number; p?: number}> = ({size = 720, p = 1}) => (
  <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
    <circle cx={200} cy={200} r={180} fill="#FDE8EF" />
    <Tube x={110} y={200} s={0.6} r={-10} />
    <Tube x={290} y={200} s={0.6} r={10} />
    <Tube x={200} y={190} s={0.72} />
    <g transform={`translate(300 70) rotate(8) scale(${p})`} opacity={p > 0.01 ? 1 : 0}>
      <path d="M-60 -30 L50 -30 L70 0 L50 30 L-60 30 Z" fill={YELLOW} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={52} cy={0} r={6} fill="white" stroke={INK} strokeWidth={3} />
      {T(-6, 9, 22, '< RM20')}
    </g>
    <Tag x={200} y={372} w={270} t="BELI 3 LEBIH BERBALOI" fill={GREEN} s={18} />
  </svg>
);

/** Scene 11: smooth, happy karipap and chick with sparkles. */
export const SmoothPair: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#FFF3D6" />
      <Karipap x={120} y={230} s={0.95} smooth />
      <GrumpyChick x={290} y={220} s={0.95} smooth />
      {[[70, 110], [200, 90], [340, 120], [200, 320]].map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={0.9 + Math.sin(frame / 6 + i) * 0.3} />
      ))}
      <Tag x={200} y={366} w={150} t="LICIN!" fill={GREEN} s={24} />
    </svg>
  );
};

/** Scene 12: tube next to a yellow shopping bag with a down arrow. */
export const HanaCta: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const b = Math.abs(Math.sin(frame / 6)) * 14;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#FDE8EF" />
      <Tube x={120} y={190} s={0.78} r={-6} />
      <g transform="translate(290 200)">
        <path d="M-60 -40 L60 -40 L70 90 L-70 90 Z" fill={YELLOW} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M-30 -40 Q-30 -90 0 -90 Q30 -90 30 -40" stroke={INK} strokeWidth={8} fill="none" />
      </g>
      <g transform={`translate(290 ${300 + b})`}>
        <path d="M0 -10 L0 40 M-20 20 L0 42 L20 20" stroke={RED} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
};

/* ---- v2 opening icons (owner's reference: hairy karipap / bearded angry bird + blue razor in a cartoon hand) ---- */

/** Curly black hair clump: many small loops scattered in an area. */
const Curls: React.FC<{cx: number; cy: number; rx: number; ry: number; n: number; seed?: number; top?: boolean}> = ({cx, cy, rx, ry, n, seed = 1, top = false}) => {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const a = Math.sin(i * 12.9898 + seed) * 43758.5453;
    const b = Math.sin(i * 78.233 + seed) * 12345.678;
    const u = a - Math.floor(a);
    const v = b - Math.floor(b);
    const x = cx + (u * 2 - 1) * rx;
    const y = cy + (v * 2 - 1) * ry * (top ? Math.max(0.2, 1 - Math.abs(u * 2 - 1) ** 2) : 1);
    const r = 5 + ((i * 7) % 5);
    const rot = (i * 57) % 360;
    out.push(
      <path key={i} transform={`translate(${x} ${y}) rotate(${rot})`} d={`M${-r} 0 a${r} ${r} 0 1 1 ${r} ${r} a${r * 0.7} ${r * 0.7} 0 1 1 ${-r * 0.4} ${-r}`} stroke="#15110F" strokeWidth={2.6} fill="none" strokeLinecap="round" />,
    );
  }
  return <g>{out}</g>;
};

/** Blue disposable razor held in a cartoon hand; razor head at (0,0), handle goes down-right. */
const RazorHand: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 25, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-6 10 L10 150 L30 148 L16 10 Z" fill="#3F5BD9" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M2 20 L14 140" stroke="#7F95F0" strokeWidth={4} strokeLinecap="round" />
    <rect x={-52} y={-14} width={112} height={28} rx={8} fill="#5D75E8" stroke={INK} strokeWidth={5} />
    <rect x={-44} y={-6} width={96} height={8} rx={2} fill="#DCE3EA" stroke={INK} strokeWidth={2} />
    {/* fist gripping the handle, sleeve going off to the right */}
    <g transform="translate(20 118) rotate(-25)">
      <path d="M30 -26 L170 -26 L170 40 L30 40 Z" fill="#F2C29A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <rect x={150} y={-34} width={60} height={82} rx={10} fill="#3A3A44" stroke={INK} strokeWidth={5} />
      <rect x={-30} y={-34} width={80} height={86} rx={30} fill="#F2C29A" stroke={INK} strokeWidth={5} />
      {[-26, -4, 18].map((yy, i) => (
        <path key={i} d={`M-30 ${yy + 20} L20 ${yy + 20}`} stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      ))}
      <path d="M30 -30 Q-6 -44 -20 -20 Q-10 -6 20 -8" fill="#F2C29A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    </g>
  </g>
);

/** Scene 1a: hairy karipap on a plate, razor coming in. */
export const HairyKaripap: React.FC<{size?: number; smooth?: boolean}> = ({size = 720, smooth = false}) => {
  const {frame} = useT();
  const sw = Math.sin(frame / 5) * 6;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#F6E4C8" />
      <ellipse cx={200} cy={280} rx={170} ry={34} fill="white" stroke={INK} strokeWidth={6} />
      <path d="M40 268 Q40 110 200 110 Q360 110 360 268 Z" fill="#E7A04C" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {/* crimped edge */}
      {Array.from({length: 15}).map((_, i) => {
        const t = Math.PI + (i / 14) * Math.PI;
        const x = 200 + Math.cos(t) * 168;
        const y = 272 + Math.sin(t) * 166;
        return <ellipse key={i} cx={x} cy={y} rx={15} ry={22} transform={`rotate(${(t * 180) / Math.PI + 90} ${x} ${y})`} fill="#D98B32" stroke={INK} strokeWidth={4} />;
      })}
      <path d="M90 190 Q120 150 170 140" stroke="#F8C98A" strokeWidth={10} fill="none" strokeLinecap="round" />
      {smooth ? (
        <>
          <path d="M80 200 Q110 140 190 128" stroke="white" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />
          <path d="M232 132 Q300 146 326 196" stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
          <path d="M168 196 Q180 184 192 196 M228 196 Q240 184 252 196" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M186 220 Q210 244 234 220" stroke={INK} strokeWidth={6} fill="#C0392B" strokeLinecap="round" />
          <circle cx={150} cy={218} r={12} fill="#F08A7A" opacity={0.7} />
          <circle cx={270} cy={218} r={12} fill="#F08A7A" opacity={0.7} />
          {[[70, 100], [330, 90], [360, 220], [40, 230]].map(([x, y], i) => (
            <Sparkle key={i} x={x} y={y} s={1.1 + Math.sin(frame / 5 + i) * 0.35} />
          ))}
          <Tag x={200} y={352} w={200} t="LICIN BERKILAT!" fill={GREEN} s={20} rot={-3} />
        </>
      ) : (
        <>
          <Curls cx={215} cy={200} rx={125} ry={62} n={120} seed={3} top />
          <path d="M50 330 q10 -8 20 0 M320 332 q8 -10 18 -2 M250 340 q6 -8 14 -2" stroke="#15110F" strokeWidth={3} fill="none" />
          <RazorHand x={150 + sw} y={170} r={28} s={0.75} />
          <Tag x={120} y={76} w={150} t="BULU KARIPAP" fill={PINK} s={18} rot={-6} />
        </>
      )}
    </svg>
  );
};

/** Scene 1b: original round brown bird, angry brows, hairy beard, razor. */
export const BeardBird: React.FC<{size?: number; smooth?: boolean}> = ({size = 720, smooth = false}) => {
  const {frame} = useT();
  const sw = Math.sin(frame / 5) * 6;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#E3E8EC" />
      {/* tuft */}
      <path d="M190 52 L176 18 L196 40 L204 6 L212 40 L232 20 L216 56 Z" fill="#C8875A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {/* wings */}
      <ellipse cx={62} cy={210} rx={30} ry={60} fill="#B8764A" stroke={INK} strokeWidth={6} transform="rotate(12 62 210)" />
      <ellipse cx={338} cy={210} rx={30} ry={60} fill="#B8764A" stroke={INK} strokeWidth={6} transform="rotate(-12 338 210)" />
      <circle cx={200} cy={190} r={140} fill="#C8875A" stroke={INK} strokeWidth={7} />
      <ellipse cx={200} cy={250} rx={92} ry={70} fill="#F4EDE4" />
      {/* eyes */}
      <ellipse cx={150} cy={150} rx={34} ry={30} fill="white" stroke={INK} strokeWidth={5} />
      <ellipse cx={250} cy={150} rx={34} ry={30} fill="white" stroke={INK} strokeWidth={5} />
      <circle cx={160} cy={156} r={13} fill={INK} />
      <circle cx={240} cy={156} r={13} fill={INK} />
      {smooth ? (
        <>
          <path d="M112 112 Q150 92 184 116" stroke="#1E1A18" strokeWidth={12} fill="none" strokeLinecap="round" />
          <path d="M288 112 Q250 92 216 116" stroke="#1E1A18" strokeWidth={12} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M104 106 L182 132 L178 150 L100 126 Z" fill="#1E1A18" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M296 106 L218 132 L222 150 L300 126 Z" fill="#1E1A18" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        </>
      )}
      <circle cx={120} cy={200} r={12} fill="#F08A7A" opacity={0.7} />
      <circle cx={280} cy={200} r={12} fill="#F08A7A" opacity={0.7} />
      {/* beak */}
      <path d="M176 178 Q200 160 224 178 L200 222 Z" fill="#F0B040" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {smooth ? (
        <>
          <path d="M170 236 Q200 262 230 236" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M96 130 Q110 80 160 64" stroke="white" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.8} />
          <path d="M150 280 Q200 300 250 280" stroke="white" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.9} />
          {[[60, 80], [345, 70], [360, 300], [40, 320]].map(([x, y], i) => (
            <Sparkle key={i} x={x} y={y} s={1.1 + Math.sin(frame / 5 + i) * 0.35} />
          ))}
          <Tag x={200} y={362} w={200} t="LICIN BERKILAT!" fill={GREEN} s={20} rot={-3} />
        </>
      ) : (
        <>
          <Curls cx={200} cy={272} rx={96} ry={44} n={110} seed={7} />
          {[120, 150, 180, 220, 250, 280].map((x, i) => (
            <path key={i} d={`M${x} 300 q${i % 2 ? 6 : -6} 26 ${i % 2 ? -4 : 4} 46`} stroke="#15110F" strokeWidth={3} fill="none" />
          ))}
          <RazorHand x={262 + sw} y={262} r={-10} s={0.62} />
          <Tag x={110} y={60} w={150} t="ANGRY BIRD" fill={PINK} s={19} rot={-6} />
        </>
      )}
    </svg>
  );
};

/** Scene 6: smooth, shiny hairless calf with a shine sweep. */
export const SmoothCalf: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const sweep = ((frame * 6) % 520) - 120;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <defs>
        <clipPath id="calfClip">
          <path d="M150 30 Q128 110 140 170 Q150 240 160 300 Q164 330 158 350 L222 352 Q230 320 240 280 Q268 190 262 120 Q258 70 250 30 Z" />
        </clipPath>
      </defs>
      <circle cx={200} cy={200} r={180} fill="#E7F3EC" />
      <g>
        <path d="M150 30 Q128 110 140 170 Q150 240 160 300 Q164 330 158 350 L222 352 Q230 320 240 280 Q268 190 262 120 Q258 70 250 30 Z" fill="#E9B48C" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {/* foot */}
        <path d="M158 350 Q150 372 170 380 L280 382 Q300 380 296 364 Q290 352 252 346 L222 340 Z" fill="#E9B48C" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <g clipPath="url(#calfClip)">
          <path d="M222 60 Q250 140 232 250" stroke="white" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.75} />
          <rect x={120} y={sweep} width={180} height={40} fill="white" opacity={0.45} transform={`skewY(-20)`} />
        </g>
      </g>
      {[[90, 90], [320, 70], [320, 250], [80, 280], [110, 190]].map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} s={1 + Math.sin(frame / 5 + i * 1.3) * 0.4} />
      ))}
      <Tag x={300} y={170} w={150} t="TANPA BULU" fill={GREEN} s={18} rot={6} />
    </svg>
  );
};
