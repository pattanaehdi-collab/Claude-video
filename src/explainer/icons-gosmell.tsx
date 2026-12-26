import React from 'react';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/* GoSmell (tawas spray) icons. Ink outline, flat colours. Men only for armpit scenes. */

const RED = '#E5362F';
const BLUE = '#3D7BE0';
const GREEN = '#5DBB46';
const YELLOW = '#FFD84D';
const STINK = '#9BBF3B';
const CRYSTAL = '#E6F4FF';
const T = (x: number, y: number, s: number, t: string, fill = INK) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={s} fill={fill}>
    {t}
  </text>
);

/** A chunky, odd-looking alum crystal. */
export const AlumRock: React.FC<{x?: number; y?: number; s?: number; wet?: boolean}> = ({x = 0, y = 0, s = 1, wet}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-50 -10 L-30 -52 L18 -60 L54 -26 L50 22 L10 52 L-40 40 Z" fill={CRYSTAL} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-30 -52 L-6 -10 L18 -60 M-6 -10 L54 -26 M-6 -10 L10 52 M-6 -10 L-50 -10" stroke="#9CC3EA" strokeWidth={5} fill="none" />
    <path d="M-36 -30 L-26 -44" stroke="white" strokeWidth={7} strokeLinecap="round" />
    {wet
      ? [[-40, 60], [0, 72], [34, 62]].map(([dx, dy], i) => (
          <path key={i} transform={`translate(${dx} ${dy})`} d="M0 0 Q9 15 0 22 Q-9 15 0 0 Z" fill="#7CC6F2" stroke={INK} strokeWidth={4} />
        ))
      : null}
  </g>
);

/** Shirtless man, arm raised, rubbing a big alum rock on his armpit. */
export const RockArmpit: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const rub = Math.sin(frame * 0.6) * 14;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* torso */}
      <path d="M90 400 Q80 300 120 250 L250 250 Q300 300 290 400 Z" fill={SKIN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {/* raised arm */}
      <path d="M236 262 L276 112 L196 104" stroke={INK} strokeWidth={56} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M236 262 L276 112 L196 104" stroke={SKIN} strokeWidth={38} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* head */}
      <circle cx={160} cy={190} r={60} fill={SKIN} stroke={INK} strokeWidth={9} />
      <path d="M100 182 Q104 128 162 126 Q216 128 220 178 Q188 154 160 154 Q128 154 100 182 Z" fill={INK} />
      <circle cx={146} cy={196} r={6} fill={INK} />
      <circle cx={180} cy={196} r={6} fill={INK} />
      <path d="M148 222 Q164 232 180 222" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* other arm holding rock */}
      <path d="M110 300 Q150 300 196 270" stroke={INK} strokeWidth={42} strokeLinecap="round" fill="none" />
      <path d="M110 300 Q150 300 196 270" stroke={SKIN} strokeWidth={26} strokeLinecap="round" fill="none" />
      <g transform={`translate(${rub} ${-rub * 0.4})`}>
        <AlumRock x={236} y={236} s={1.05} />
        <circle cx={206} cy={262} r={20} fill={SKIN} stroke={INK} strokeWidth={7} />
      </g>
      {/* rub lines */}
      <path d="M300 220 L330 210 M302 250 L334 250" stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
    </svg>
  );
};

/** Alum crystal close-up with a BATU TAWAS tag. */
export const AlumCrystal: React.FC<{size?: number; wet?: boolean; tag?: string}> = ({size = 700, wet, tag = 'BATU TAWAS'}) => {
  const {frame} = useT();
  const glint = 0.4 + 0.6 * Math.abs(Math.sin(frame * 0.15));
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <AlumRock x={200} y={180} s={2.4} wet={wet} />
      <path transform="translate(270 90)" d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5 Z" fill="white" stroke={INK} strokeWidth={3} opacity={glint} />
      {wet ? null : (
        <g transform="translate(200 350) rotate(-4)">
          <rect x={-125} y={-30} width={250} height={60} rx={14} fill={YELLOW} stroke={INK} strokeWidth={7} />
          {T(0, 12, 32, tag)}
        </g>
      )}
    </svg>
  );
};

/** Big tick with "SETTLE". */
export const SettleTick: React.FC<{size?: number}> = ({size = 600}) => (
  <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
    <circle cx={200} cy={180} r={130} fill={GREEN} stroke={INK} strokeWidth={10} />
    <path d="M136 182 L184 230 L268 132" stroke="white" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {T(200, 370, 50, 'SETTLE!')}
  </svg>
);

/** Clean sweat drop on the left; bacteria join it and a stink cloud rises when `bact` -> 1. */
export const SweatBacteria: React.FC<{size?: number; bact?: number}> = ({size = 700, bact = 1}) => {
  const {frame} = useT();
  const bug = (x: number, y: number, i: number) => (
    <g key={i} transform={`translate(${x + Math.sin(frame * 0.3 + i) * 4} ${y}) scale(${bact})`}>
      <ellipse rx={30} ry={22} fill={STINK} stroke={INK} strokeWidth={6} />
      {[-18, 0, 18].map((dx) => (
        <path key={dx} d={`M${dx} 18 l-4 14`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      ))}
      <circle cx={-9} cy={-4} r={5} fill="white" stroke={INK} strokeWidth={2} />
      <circle cx={9} cy={-4} r={5} fill="white" stroke={INK} strokeWidth={2} />
      <path d="M-8 9 Q0 3 8 9" stroke={INK} strokeWidth={3} fill="none" />
    </g>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* sweat drop */}
      <path d="M200 120 Q270 220 250 270 Q230 320 200 320 Q170 320 150 270 Q130 220 200 120 Z" fill="#7CC6F2" stroke={INK} strokeWidth={9} />
      <path d="M176 240 Q170 270 186 290" stroke="white" strokeWidth={9} fill="none" strokeLinecap="round" />
      {bact < 0.1 ? T(200, 370, 34, 'TAK BAU', GREEN) : null}
      {bug(100, 290, 0)}
      {bug(300, 280, 1)}
      {bug(120, 200, 2)}
      {bug(290, 190, 3)}
      {/* stink cloud */}
      <g opacity={bact} transform={`translate(0 ${-frame * 0.3 % 10})`}>
        {[[150, 70], [200, 50], [250, 70], [200, 85]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={30} fill={STINK} stroke={INK} strokeWidth={6} opacity={0.85} />
        ))}
        <path d="M120 120 q10 -14 0 -28 M280 120 q10 -14 0 -28" stroke={STINK} strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/** Man in a shirt next to a clock: fresh with sparkles in the morning, stinky at noon. */
export const ShirtMan: React.FC<{size?: number; stink?: boolean}> = ({size = 700, stink}) => {
  const {frame} = useT();
  const hour = stink ? 1 : 8;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform="translate(330 70)">
        <circle r={50} fill="white" stroke={INK} strokeWidth={8} />
        <path d="M0 0 L0 -34" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <path d="M0 0 L22 0" stroke={RED} strokeWidth={7} strokeLinecap="round" transform={`rotate(${hour * 30 - 90})`} />
        <circle r={5} fill={INK} />
        {T(0, 78, 26, stink ? '1 PTG' : '8 PG', stink ? RED : GREEN)}
      </g>
      <path d="M50 400 Q56 290 160 280 Q264 290 270 400 Z" fill={BLUE} stroke={INK} strokeWidth={9} />
      <circle cx={160} cy={200} r={66} fill={SKIN} stroke={INK} strokeWidth={9} />
      <path d="M94 190 Q98 130 162 128 Q222 130 226 186 Q192 160 160 160 Q126 160 94 190 Z" fill={INK} />
      {stink ? (
        <>
          <path d="M132 204 L150 210 M188 204 L170 210" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <path d="M140 240 Q160 228 180 240" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
          {/* sweat patches + stink lines */}
          <ellipse cx={80} cy={330} rx={22} ry={30} fill="#2B5FAE" opacity={0.8} />
          <ellipse cx={240} cy={330} rx={22} ry={30} fill="#2B5FAE" opacity={0.8} />
          {[60, 90, 230, 260].map((x, i) => (
            <path key={i} d={`M${x} 290 q12 -16 0 -32 q-12 -16 0 -32`} stroke={STINK} strokeWidth={8} fill="none" strokeLinecap="round" transform={`translate(0 ${-(frame * 0.6 + i * 5) % 12})`} />
          ))}
        </>
      ) : (
        <>
          <path d="M138 208 Q146 200 154 208 M168 208 Q176 200 184 208" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M136 234 Q160 254 184 234" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
          {[[70, 140], [250, 150], [80, 280], [250, 300]].map(([x, y], i) => (
            <path key={i} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * Math.abs(Math.sin(frame * 0.15 + i))})`} d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5 Z" fill={YELLOW} stroke={INK} strokeWidth={3} />
          ))}
        </>
      )}
    </svg>
  );
};

/** Office man pulls a rock out of his bag; coworker shocked. */
export const OfficeRock: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const shake = Math.sin(frame * 1.2) * 2;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* man */}
      <path d="M10 400 Q16 300 100 290 Q180 300 186 400 Z" fill="#3B4A6B" stroke={INK} strokeWidth={8} />
      <path d="M86 292 L100 330 L114 292 Z" fill={RED} stroke={INK} strokeWidth={5} />
      <circle cx={100} cy={220} r={56} fill={SKIN} stroke={INK} strokeWidth={8} />
      <path d="M46 212 Q50 160 102 158 Q152 160 156 206 Q128 184 100 184 Q72 184 46 212 Z" fill={INK} />
      <circle cx={88} cy={226} r={5} fill={INK} />
      <circle cx={116} cy={226} r={5} fill={INK} />
      <path d="M90 252 Q104 246 118 252" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* bag */}
      <rect x={130} y={320} width={90} height={70} rx={10} fill="#8B5A3C" stroke={INK} strokeWidth={7} />
      {/* rock raised */}
      <path d="M160 300 Q170 250 186 214" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d="M160 300 Q170 250 186 214" stroke={SKIN} strokeWidth={16} strokeLinecap="round" />
      <AlumRock x={196} y={180} s={0.9} />
      {/* coworker */}
      <g transform={`translate(${shake} 0)`}>
        <path d="M240 400 Q246 300 320 290 Q394 300 400 400 Z" fill="#E9E4F2" stroke={INK} strokeWidth={8} />
        <circle cx={320} cy={220} r={54} fill={SKIN} stroke={INK} strokeWidth={8} />
        <path d="M268 212 Q272 162 322 160 Q370 162 374 206 Q346 186 320 186 Q294 186 268 212 Z" fill={INK} />
        <circle cx={306} cy={222} r={10} fill="white" stroke={INK} strokeWidth={4} />
        <circle cx={336} cy={222} r={10} fill="white" stroke={INK} strokeWidth={4} />
        <circle cx={306} cy={222} r={4} fill={INK} />
        <circle cx={336} cy={222} r={4} fill={INK} />
        <ellipse cx={321} cy={254} rx={10} ry={13} fill="#7A1F2B" stroke={INK} strokeWidth={4} />
        {T(350, 140, 64, '?!', RED)}
      </g>
    </svg>
  );
};

/** A spray bottle misting one body zone: armpit, body or foot. */
export const SprayZone: React.FC<{size?: number; zone: 'ketiak' | 'badan' | 'kaki'}> = ({size = 700, zone}) => {
  const {frame} = useT();
  const mist = (cx: number, cy: number) =>
    [0, 1, 2, 3, 4, 5].map((i) => {
      const t = ((frame * 2 + i * 10) % 60) / 60;
      return <circle key={i} cx={cx - t * 80} cy={cy + (i - 2.5) * 8 * t} r={6 + t * 8} fill="#CFE8FF" stroke={INK} strokeWidth={2} opacity={1 - t} />;
    });
  const bottle = (x: number, y: number) => (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-6} y={-70} width={30} height={20} rx={4} fill={INK} />
      <rect x={-14} y={-52} width={28} height={16} rx={4} fill={INK} />
      <rect x={-28} y={-38} width={56} height={110} rx={14} fill="#3A2A1E" stroke={INK} strokeWidth={6} />
      <rect x={-24} y={-10} width={48} height={60} fill="#F4F0DC" stroke={INK} strokeWidth={3} />
      {T(0, 26, 13, 'GoSmell', '#E57A2B')}
    </g>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {zone === 'ketiak' ? (
        <>
          <path d="M60 400 Q52 300 90 250 L200 250 Q240 300 232 400 Z" fill={SKIN} stroke={INK} strokeWidth={9} />
          <path d="M186 262 L226 112 L146 104" stroke={INK} strokeWidth={56} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M186 262 L226 112 L146 104" stroke={SKIN} strokeWidth={38} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={120} cy={190} r={56} fill={SKIN} stroke={INK} strokeWidth={9} />
          <path d="M64 182 Q68 130 122 128 Q172 130 176 178 Q146 156 120 156 Q90 156 64 182 Z" fill={INK} />
          <path d="M106 196 Q112 190 118 196 M128 196 Q134 190 140 196" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          {mist(300, 230)}
          {bottle(340, 260)}
        </>
      ) : zone === 'badan' ? (
        <>
          <path d="M20 400 Q24 230 90 214 L210 214 Q276 230 280 400 Z" fill={SKIN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <rect x={128} y={170} width={44} height={50} fill={SKIN} stroke={INK} strokeWidth={8} />
          <circle cx={150} cy={130} r={54} fill={SKIN} stroke={INK} strokeWidth={9} />
          <path d="M96 122 Q100 72 152 70 Q202 72 206 118 Q176 96 150 96 Q122 96 96 122 Z" fill={INK} />
          <path d="M134 136 Q140 130 146 136 M156 136 Q162 130 168 136" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M100 290 Q124 304 146 290 M156 290 Q178 304 202 290" stroke={INK} strokeWidth={6} fill="none" opacity={0.5} />
          {mist(310, 220)}
          {bottle(350, 250)}
        </>
      ) : (
        <>
          <path d="M60 60 L60 270 Q60 330 120 340 L250 340 Q280 336 276 304 Q270 280 220 270 L130 250 L130 60 Z" fill={SKIN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          {mist(300, 230)}
          {bottle(340, 250)}
        </>
      )}
      <g transform="translate(110 40)">
        <rect x={-74} y={-26} width={148} height={52} rx={12} fill={YELLOW} stroke={INK} strokeWidth={6} />
        {T(0, 12, 32, zone.toUpperCase())}
      </g>
    </svg>
  );
};

/** Drying: armpit with wind lines and a timer. */
export const DryTimer: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const sweep = (frame * 6) % 360;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform="translate(200 190)">
        <circle r={130} fill="white" stroke={INK} strokeWidth={10} />
        <path d={`M0 0 L0 -110 A110 110 0 ${sweep > 180 ? 1 : 0} 1 ${110 * Math.sin((sweep * Math.PI) / 180)} ${-110 * Math.cos((sweep * Math.PI) / 180)} Z`} fill="#CFE8FF" />
        <path d="M0 0 L0 -96" stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${sweep})`} />
        <circle r={10} fill={INK} />
        <rect x={-24} y={-158} width={48} height={26} rx={6} fill={INK} />
      </g>
      {[100, 150, 200].map((y, i) => (
        <path key={i} d={`M20 ${y + 80} q30 -16 60 0 t60 0`} stroke="#7CC6F2" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} transform={`translate(${(frame * 2 + i * 20) % 30} 0)`} />
      ))}
      {T(200, 380, 44, 'KERING')}
    </svg>
  );
};

/** T-shirt dropping on with a tick. */
export const TeeOn: React.FC<{size?: number}> = ({size = 700}) => (
  <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
    <path d="M120 60 L160 40 Q200 70 240 40 L280 60 L360 120 L320 180 L290 160 L290 360 L110 360 L110 160 L80 180 L40 120 Z" fill={BLUE} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M160 40 Q200 90 240 40" stroke={INK} strokeWidth={8} fill="none" />
    <g transform="translate(300 300)">
      <circle r={44} fill={GREEN} stroke={INK} strokeWidth={8} />
      <path d="M-20 0 L-5 15 L22 -14" stroke="white" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
);

const stinkWave = (x: number, y: number, frame: number, i: number, s = 1) => (
  <path key={`w${i}`} d={`M${x} ${y} q${12 * s} ${-16 * s} 0 ${-32 * s} q${-12 * s} ${-16 * s} 0 ${-32 * s}`} stroke={STINK} strokeWidth={8 * s} fill="none" strokeLinecap="round" transform={`translate(0 ${-((frame * 0.8 + i * 7) % 14)})`} opacity={0.9} />
);

/** Packed train: men holding the overhead rail, armpits stinking; one man pinches his nose. */
export const CrowdStink: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const sway = Math.sin(frame * 0.12) * 4;
  const man = (x: number, shirt: string, k: number) => (
    <g key={k} transform={`translate(${x} 0)`}>
      {/* arm up to rail */}
      <path d="M22 250 L30 120" stroke={INK} strokeWidth={40} strokeLinecap="round" />
      <path d="M22 250 L30 120" stroke={SKIN} strokeWidth={26} strokeLinecap="round" />
      <path d="M-50 400 Q-46 270 0 258 Q46 270 50 400 Z" fill={shirt} stroke={INK} strokeWidth={7} />
      <ellipse cx={26} cy={268} rx={12} ry={18} fill="#2B5FAE" opacity={0.5} />
      <circle cx={0} cy={210} r={40} fill={SKIN} stroke={INK} strokeWidth={7} />
      <path d="M-40 204 Q-38 166 2 164 Q40 166 42 200 Q20 184 0 184 Q-20 184 -40 204 Z" fill={INK} />
      <path d="M-14 214 L-4 214 M8 214 L18 214" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d="M-10 234 Q2 228 14 234" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      {stinkWave(50, 250, frame, k)}
    </g>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* rail */}
      <path d="M0 100 L400 100" stroke="#8B95A5" strokeWidth={14} strokeLinecap="round" />
      <path d="M0 100 L400 100" stroke={INK} strokeWidth={3} opacity={0.4} />
      <g transform={`translate(${sway} 0)`}>
        {man(70, BLUE, 0)}
        {man(200, '#E5362F', 1)}
      </g>
      {/* nose-pinching man */}
      <g transform="translate(330 0)">
        <path d="M-56 400 Q-52 280 0 268 Q52 280 56 400 Z" fill={GREEN} stroke={INK} strokeWidth={7} />
        <circle cx={0} cy={220} r={42} fill={SKIN} stroke={INK} strokeWidth={7} />
        <path d="M-42 212 Q-40 172 2 170 Q42 172 44 208 Q22 190 0 190 Q-22 190 -42 212 Z" fill={INK} />
        <path d="M-18 220 L-6 214 M18 220 L6 214" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <path d="M-12 252 Q0 244 12 252" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M-40 330 Q-20 290 -4 236" stroke={INK} strokeWidth={30} strokeLinecap="round" />
        <path d="M-40 330 Q-20 290 -4 236" stroke={SKIN} strokeWidth={18} strokeLinecap="round" />
        <circle cx={-2} cy={234} r={12} fill={SKIN} stroke={INK} strokeWidth={5} />
        {T(30, 160, 40, 'EEE!', RED)}
      </g>
      {/* stink clouds */}
      {[[110, 60], [250, 52]].map(([x, y], i) => (
        <g key={i} opacity={0.85}>
          <circle cx={x} cy={y} r={22} fill={STINK} stroke={INK} strokeWidth={5} />
          <circle cx={x + 24} cy={y + 6} r={18} fill={STINK} stroke={INK} strokeWidth={5} />
        </g>
      ))}
    </svg>
  );
};

/** One man, arm behind head, armpit pouring out a green stink cloud with flies. */
export const StinkyArmpit: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const fly = (i: number) => {
    const a = frame * 0.2 + i * 2.1;
    return (
      <g key={i} transform={`translate(${290 + Math.cos(a) * 50} ${170 + Math.sin(a * 1.3) * 40})`}>
        <ellipse rx={8} ry={6} fill={INK} />
        <ellipse cx={-5} cy={-8} rx={6} ry={4} fill="white" stroke={INK} strokeWidth={2} opacity={0.8} />
        <ellipse cx={5} cy={-8} rx={6} ry={4} fill="white" stroke={INK} strokeWidth={2} opacity={0.8} />
      </g>
    );
  };
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <path d="M60 400 Q52 300 90 250 L200 250 Q240 300 232 400 Z" fill={SKIN} stroke={INK} strokeWidth={9} />
      <path d="M186 262 L226 112 L146 104" stroke={INK} strokeWidth={56} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M186 262 L226 112 L146 104" stroke={SKIN} strokeWidth={38} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={120} cy={190} r={56} fill={SKIN} stroke={INK} strokeWidth={9} />
      <path d="M64 182 Q68 130 122 128 Q172 130 176 178 Q146 156 120 156 Q90 156 64 182 Z" fill={INK} />
      <path d="M102 196 L118 202 M146 196 L130 202" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d="M106 228 Q122 218 138 228" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      <ellipse cx={204} cy={246} rx={16} ry={24} fill="#C9A26B" opacity={0.6} />
      {/* stink cloud from armpit */}
      {[[260, 220, 34], [300, 190, 30], [320, 240, 28], [280, 260, 24]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r * (0.9 + 0.1 * Math.sin(frame * 0.2 + i))} fill={STINK} stroke={INK} strokeWidth={6} opacity={0.9} />
      ))}
      {[0, 1, 2].map((i) => fly(i))}
      {stinkWave(230, 300, frame, 5, 1.2)}
      <g transform="translate(320 340) rotate(-6)">
        <rect x={-60} y={-26} width={120} height={52} rx={12} fill={RED} stroke={INK} strokeWidth={6} />
        {T(0, 12, 32, 'BUSUK!', 'white')}
      </g>
    </svg>
  );
};

/** Generic roll-on deodorant (no brand) with a big red X. */
export const RollOnNo: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const x = Math.min(1, Math.max(0, (frame - 8) / 10));
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform="translate(200 210) rotate(-8)">
        <rect x={-62} y={-150} width={124} height={70} rx={30} fill="#9AA6B8" stroke={INK} strokeWidth={8} />
        <circle cx={0} cy={-80} r={40} fill="#E8EEF5" stroke={INK} strokeWidth={8} />
        <path d="M-62 -80 L-62 130 Q-62 160 -32 160 L32 160 Q62 160 62 130 L62 -80 Z" fill="white" stroke={INK} strokeWidth={8} />
        <rect x={-62} y={-80} width={124} height={16} fill="#9AA6B8" stroke={INK} strokeWidth={6} />
        <rect x={-46} y={0} width={92} height={80} rx={10} fill="#DDE6F2" stroke={INK} strokeWidth={5} />
        {T(0, 50, 26, 'ROLL')}
      </g>
      <g opacity={x} transform={`translate(200 200) scale(${0.6 + 0.4 * x})`}>
        <path d="M-150 -150 L150 150 M150 -150 L-150 150" stroke={INK} strokeWidth={50} strokeLinecap="round" />
        <path d="M-150 -150 L150 150 M150 -150 L-150 150" stroke={RED} strokeWidth={34} strokeLinecap="round" />
      </g>
    </svg>
  );
};

/** Front view: man with both hands behind his head, both armpits dark (hitam). */
export const DarkArmpit: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const pulse = 1 + 0.05 * Math.sin(frame * 0.3);
  const arm = (d: string) => (
    <>
      <path d={d} stroke={INK} strokeWidth={58} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={SKIN} strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
  const pit = (cx: number, flip: number) => (
    <g>
      <ellipse cx={cx} cy={238} rx={26} ry={40} fill="url(#pitDark)" transform={`rotate(${flip * 25} ${cx} 238)`} />
      <circle cx={cx} cy={238} r={44 * pulse} fill="none" stroke={RED} strokeWidth={8} strokeDasharray="16 10" />
    </g>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <defs>
        <radialGradient id="pitDark" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3B2A20" />
          <stop offset="65%" stopColor="#5A4030" stopOpacity={0.9} />
          <stop offset="100%" stopColor="#5A4030" stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* arms: elbows out and up, hands behind head */}
      {/* torso */}
      <path d="M110 400 L112 250 Q124 226 200 224 Q276 226 288 250 L290 400 Z" fill={SKIN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {arm('M138 250 L62 120 L170 96')}
      {arm('M262 250 L338 120 L230 96')}
      <path d="M160 300 Q180 312 196 300 M204 300 Q220 312 240 300" stroke={INK} strokeWidth={5} fill="none" opacity={0.45} />
      {pit(110, 1)}
      {pit(290, -1)}
      {/* head */}
      <circle cx={200} cy={150} r={58} fill={SKIN} stroke={INK} strokeWidth={9} />
      <path d="M142 142 Q146 88 202 86 Q256 88 260 138 Q228 116 200 116 Q170 116 142 142 Z" fill={INK} />
      <circle cx={182} cy={156} r={6} fill={INK} />
      <circle cx={218} cy={156} r={6} fill={INK} />
      <path d="M184 188 Q200 178 216 188" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <g transform="translate(200 372) rotate(-3)">
        <rect x={-112} y={-28} width={224} height={56} rx={12} fill={RED} stroke={INK} strokeWidth={6} />
        {T(0, 13, 32, 'KETIAK HITAM', 'white')}
      </g>
    </svg>
  );
};

/** Man sweating heavily, drops flying, wet shirt. */
export const SweatyMan: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const drop = (x: number, y: number, i: number) => {
    const t = ((frame * 1.5 + i * 13) % 40) / 40;
    return <path key={i} transform={`translate(${x + (x > 200 ? 1 : -1) * t * 30} ${y + t * 40})`} d="M0 0 Q12 18 0 28 Q-12 18 0 0 Z" fill="#7CC6F2" stroke={INK} strokeWidth={4} opacity={1 - t * 0.6} />;
  };
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <path d="M70 400 Q76 290 200 280 Q324 290 330 400 Z" fill="#E9E4D0" stroke={INK} strokeWidth={9} />
      <ellipse cx={110} cy={340} rx={28} ry={38} fill="#9BB6C9" opacity={0.8} />
      <ellipse cx={290} cy={340} rx={28} ry={38} fill="#9BB6C9" opacity={0.8} />
      <ellipse cx={200} cy={330} rx={30} ry={24} fill="#9BB6C9" opacity={0.6} />
      <circle cx={200} cy={190} r={74} fill={SKIN} stroke={INK} strokeWidth={9} />
      <path d="M126 180 Q130 112 202 110 Q270 112 274 176 Q236 148 200 148 Q162 148 126 180 Z" fill={INK} />
      <path d="M168 196 L184 202 M232 196 L216 202" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={200} cy={236} rx={16} ry={10} fill="#7A1F2B" stroke={INK} strokeWidth={4} />
      <path d="M250 150 Q262 168 250 178 Q238 168 250 150 Z" fill="#7CC6F2" stroke={INK} strokeWidth={4} />
      {[[110, 150], [290, 140], [90, 230], [310, 220], [130, 100], [270, 90]].map(([x, y], i) => drop(x, y, i))}
      {T(200, 60, 44, 'BERPELUH!', BLUE)}
    </svg>
  );
};

/** Magnifier hunting for an alum rock, question marks around. */
export const HardToFind: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const mx = Math.sin(frame * 0.1) * 40;
  const my = Math.cos(frame * 0.13) * 20;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {T(80, 110, 70, '?', RED)}
      {T(330, 90, 56, '?', RED)}
      {T(320, 330, 64, '?', RED)}
      <AlumRock x={110} y={300} s={0.6} />
      <g transform={`translate(${200 + mx} ${190 + my})`}>
        <circle r={90} fill="#EAF6FF" stroke={INK} strokeWidth={12} opacity={0.9} />
        <path d="M64 64 L140 140" stroke={INK} strokeWidth={34} strokeLinecap="round" />
        <path d="M64 64 L140 140" stroke="#8B5A3C" strokeWidth={20} strokeLinecap="round" />
        <path d="M-50 -30 Q-40 -56 -14 -64" stroke="white" strokeWidth={10} fill="none" strokeLinecap="round" />
      </g>
      {T(200, 390, 40, 'SUSAH CARI!')}
    </svg>
  );
};

const Bottle: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-8} y={-110} width={34} height={24} rx={4} fill={INK} />
    <rect x={-18} y={-88} width={36} height={22} rx={5} fill={INK} />
    <rect x={-40} y={-68} width={80} height={170} rx={20} fill="#3A2A1E" stroke={INK} strokeWidth={7} />
    <rect x={-34} y={-28} width={68} height={92} fill="#F4F0DC" stroke={INK} strokeWidth={3} />
    {T(0, 10, 17, 'GoSmell', '#E57A2B')}
    <rect x={-34} y={40} width={68} height={14} fill="#E57A2B" />
  </g>
);

/** 2 bottles + 1 FREE bottle; `free` ramps 0..1 to bring in the free one. */
export const PromoBottles: React.FC<{size?: number; free?: number}> = ({size = 700, free = 1}) => {
  const {frame} = useT();
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <Bottle x={70} y={220} s={0.95} />
      <Bottle x={160} y={220} s={0.95} />
      {T(232, 236, 70, '+')}
      <g opacity={free} transform={`translate(320 ${220 - (1 - free) * 60}) scale(${0.5 + 0.5 * free})`}>
        <Bottle x={0} y={0} s={1.05} />
        <g transform={`translate(0 -150) rotate(${-8 + Math.sin(frame * 0.2) * 4})`}>
          <rect x={-60} y={-28} width={120} height={56} rx={14} fill={GREEN} stroke={INK} strokeWidth={6} />
          {T(0, 13, 34, 'FREE!', 'white')}
        </g>
      </g>
      <g transform="translate(115 370)">
        <rect x={-90} y={-26} width={180} height={52} rx={12} fill={YELLOW} stroke={INK} strokeWidth={6} />
        {T(0, 12, 30, 'BELI 2')}
      </g>
    </svg>
  );
};

/** Man (arm behind head) rubbing a generic roll-on (no brand) on his armpit. */
export const RollOnArmpit: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const rub = Math.sin(frame * 0.6) * 12;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <path d="M90 400 Q80 300 120 250 L250 250 Q300 300 290 400 Z" fill={SKIN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M236 262 L276 112 L196 104" stroke={INK} strokeWidth={56} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M236 262 L276 112 L196 104" stroke={SKIN} strokeWidth={38} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={160} cy={190} r={60} fill={SKIN} stroke={INK} strokeWidth={9} />
      <path d="M100 182 Q104 128 162 126 Q216 128 220 178 Q188 154 160 154 Q128 154 100 182 Z" fill={INK} />
      <circle cx={146} cy={196} r={6} fill={INK} />
      <circle cx={180} cy={196} r={6} fill={INK} />
      <path d="M150 224 L178 224" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d="M110 320 Q150 320 192 300" stroke={INK} strokeWidth={42} strokeLinecap="round" fill="none" />
      <path d="M110 320 Q150 320 192 300" stroke={SKIN} strokeWidth={26} strokeLinecap="round" fill="none" />
      <g transform={`translate(${rub} ${-rub * 0.5})`}>
        <g transform="translate(206 282) rotate(35)">
          <circle cx={0} cy={-58} r={18} fill="#E8EEF5" stroke={INK} strokeWidth={6} />
          <path d="M-24 -58 L-24 50 Q-24 64 -10 64 L10 64 Q24 64 24 50 L24 -58 Z" fill="white" stroke={INK} strokeWidth={6} />
          <rect x={-24} y={-58} width={48} height={10} fill="#9AA6B8" stroke={INK} strokeWidth={4} />
          <rect x={-16} y={-20} width={32} height={50} rx={6} fill="#DDE6F2" stroke={INK} strokeWidth={3} />
        </g>
        <circle cx={196} cy={300} r={20} fill={SKIN} stroke={INK} strokeWidth={7} />
      </g>
      <path d="M300 220 L330 210 M302 250 L334 250" stroke={INK} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
      <g transform="translate(320 340) rotate(-6)">
        <rect x={-70} y={-26} width={140} height={52} rx={12} fill="#9AA6B8" stroke={INK} strokeWidth={6} />
        {T(0, 12, 30, 'ROLL-ON')}
      </g>
    </svg>
  );
};
