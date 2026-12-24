import React from 'react';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/*
 * Careleaf Shilajit v3 icons: stressed head, sleepless clock, junk food, Himalayan shilajit rock,
 * ashwagandha plant and a calm sleeper. Ink outline, flat colours.
 */

const RED = '#E5362F';
const SWEAT = '#7CC6F2';

/** Head with gritted teeth, angry brows, a scribble cloud and sweat. */
export const StressHead: React.FC<{size?: number}> = ({size = 340}) => {
  const {frame} = useT();
  const shake = Math.sin(frame * 1.7) * 3;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* scribble cloud */}
      <path
        d={`M110 70 Q140 ${30 + shake} 170 70 Q200 ${30 - shake} 230 70 Q260 ${30 + shake} 290 70`}
        fill="none" stroke={RED} strokeWidth={9} strokeLinecap="round"
      />
      <path d="M130 40 L150 20 L160 46 L182 22" fill="none" stroke={RED} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <g transform={`translate(${shake} 0)`}>
        <circle cx={200} cy={230} r={130} fill={SKIN} stroke={INK} strokeWidth={10} />
        <path d="M74 200 Q90 100 200 96 Q310 100 326 200 Q290 150 200 148 Q110 150 74 200 Z" fill={INK} />
        {/* angry brows */}
        <path d="M120 196 L180 216" stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <path d="M280 196 L220 216" stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <circle cx={155} cy={240} r={12} fill={INK} />
        <circle cx={245} cy={240} r={12} fill={INK} />
        {/* gritted teeth */}
        <rect x={140} y={288} width={120} height={44} rx={12} fill="white" stroke={INK} strokeWidth={8} />
        <path d="M140 310 L260 310 M170 288 L170 332 M200 288 L200 332 M230 288 L230 332" stroke={INK} strokeWidth={5} />
        {/* vein */}
        <path d="M290 150 L304 164 L290 170 L304 184" fill="none" stroke={RED} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path transform="translate(80 190) scale(1.4)" d="M0 -16 C7 -5 11 2 11 7 A11 11 0 0 1 -11 7 C-11 2 -7 -5 0 -16 Z" fill={SWEAT} stroke={INK} strokeWidth={4} />
    </svg>
  );
};

/** Alarm clock at 3:00 with a moon and a shaking bell: not enough sleep. */
export const SleeplessClock: React.FC<{size?: number}> = ({size = 340}) => {
  const {frame} = useT();
  const ring = frame % 30 < 16 ? Math.sin(frame * 2.2) * 8 : 0;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`rotate(${ring} 200 220)`}>
        {/* bells */}
        <circle cx={110} cy={96} r={42} fill="#F2B705" stroke={INK} strokeWidth={9} />
        <circle cx={290} cy={96} r={42} fill="#F2B705" stroke={INK} strokeWidth={9} />
        {/* legs */}
        <path d="M120 340 L96 380 M280 340 L304 380" stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <circle cx={200} cy={220} r={140} fill={RED} stroke={INK} strokeWidth={10} />
        <circle cx={200} cy={220} r={112} fill="white" stroke={INK} strokeWidth={8} />
        {[0, 90, 180, 270].map((a) => (
          <path key={a} d="M200 122 L200 140" stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${a} 200 220)`} />
        ))}
        <path d="M200 220 L200 156" stroke={INK} strokeWidth={11} strokeLinecap="round" />
        <path d="M200 220 L250 220" stroke={INK} strokeWidth={13} strokeLinecap="round" />
        <circle cx={200} cy={220} r={10} fill={INK} />
      </g>
      {/* moon */}
      <path d="M340 250 A40 40 0 1 0 372 316 A32 32 0 1 1 340 250 Z" fill="#FFD84D" stroke={INK} strokeWidth={6} />
      {/* ring lines */}
      <g stroke={INK} strokeWidth={7} strokeLinecap="round" opacity={ring ? 1 : 0}>
        <path d="M40 60 L18 44 M36 100 L10 100" />
        <path d="M360 60 L382 44 M364 100 L390 100" />
      </g>
    </svg>
  );
};

/** Burger, fries and a soda: processed food. */
export const JunkFood: React.FC<{size?: number}> = ({size = 340}) => {
  const {frame} = useT();
  const bob = Math.sin(frame * 0.2) * 4;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* soda */}
      <g transform={`translate(0 ${-bob})`}>
        <path d="M290 150 L370 150 L356 360 L304 360 Z" fill={RED} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <rect x={282} y={132} width={96} height={22} rx={6} fill="white" stroke={INK} strokeWidth={7} />
        <path d="M340 132 L356 70 L380 64" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <path d="M300 230 Q330 214 362 230" stroke="white" strokeWidth={8} fill="none" />
      </g>
      {/* fries */}
      <g>
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={30 + i * 18} y={150 - (i % 2) * 22} width={16} height={110} rx={4} fill="#FFD84D" stroke={INK} strokeWidth={5} transform={`rotate(${(i - 2) * 6} ${38 + i * 18} 250)`} />
        ))}
        <path d="M20 230 L140 230 L124 360 L36 360 Z" fill={RED} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <circle cx={80} cy={294} r={18} fill="#FFD84D" stroke={INK} strokeWidth={5} />
      </g>
      {/* burger */}
      <g transform={`translate(0 ${bob})`}>
        <path d="M110 250 Q200 150 290 250 Z" fill="#E59A3C" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        {[[160, 220], [200, 205], [240, 222], [190, 232]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx={6} ry={4} fill="#FFF3D6" />
        ))}
        <path d="M100 254 Q130 278 160 256 Q190 280 220 256 Q250 280 300 254 L300 266 L100 266 Z" fill="#5DBB46" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M110 268 L290 268 L300 284 L100 284 Z" fill="#FFD84D" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <rect x={104} y={284} width={192} height={34} rx={14} fill="#7A3E1E" stroke={INK} strokeWidth={8} />
        <path d="M108 318 L292 318 Q292 356 200 356 Q108 356 108 318 Z" fill="#E59A3C" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      </g>
    </svg>
  );
};

/** Himalayan mountain with a dark shilajit resin oozing from a rock crack, plus sparkles. */
export const ShilajitRock: React.FC<{size?: number; drip?: number}> = ({size = 700, drip = 1}) => {
  const {frame} = useT();
  const d = ((frame % 60) / 60) * drip;
  const sparkle = (i: number) => 0.4 + 0.6 * Math.abs(Math.sin(frame * 0.15 + i));
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* sky sun */}
      <circle cx={310} cy={80} r={36} fill="#FFD84D" stroke={INK} strokeWidth={6} />
      {/* back mountain */}
      <path d="M150 360 L250 120 L360 360 Z" fill="#8FA3BF" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M222 186 L250 120 L280 186 L264 176 L250 192 L236 176 Z" fill="white" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {/* front mountain */}
      <path d="M20 360 L150 70 L290 360 Z" fill="#6E7F99" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M112 156 L150 70 L190 156 L170 144 L150 164 L130 144 Z" fill="white" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {/* rock ledge with crack */}
      <path d="M70 260 Q150 236 230 262 L240 300 Q150 284 60 300 Z" fill="#5A4A3E" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M140 262 L150 280 L144 290" stroke={INK} strokeWidth={5} fill="none" />
      {/* resin ooze + falling drop */}
      <path d="M134 286 Q150 282 164 288 L160 300 Q150 318 140 300 Z" fill="#2A1A10" stroke={INK} strokeWidth={5} />
      <path
        transform={`translate(150 ${306 + d * 50}) scale(${0.6 + d * 0.5})`}
        d="M0 -16 C7 -5 11 2 11 7 A11 11 0 0 1 -11 7 C-11 2 -7 -5 0 -16 Z"
        fill="#2A1A10" stroke={INK} strokeWidth={4} opacity={1 - d * 0.4}
      />
      {/* ground */}
      <path d="M0 360 L400 360" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      {/* sparkles */}
      {[[60, 120], [330, 200], [90, 210], [370, 300], [220, 60]].map(([x, y], i) => (
        <path
          key={i}
          transform={`translate(${x} ${y}) scale(${sparkle(i)})`}
          d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5 Z"
          fill="#FFD84D" stroke={INK} strokeWidth={3}
        />
      ))}
    </svg>
  );
};

/** Ashwagandha plant: leaves, orange berries in papery husks, and a root. */
export const AshwagandhaPlant: React.FC<{size?: number}> = ({size = 380}) => {
  const {frame} = useT();
  const sway = Math.sin(frame * 0.08) * 3;
  const leaf = (x: number, y: number, r: number, k: number) => (
    <path key={k} transform={`translate(${x} ${y}) rotate(${r})`} d="M0 0 Q40 -26 80 0 Q40 26 0 0 Z" fill="#5DBB46" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  );
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* soil */}
      <path d="M40 260 L360 260" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {/* root */}
      <path d="M200 260 Q190 310 200 380 M198 300 Q170 320 150 360 M202 320 Q236 340 250 376" fill="none" stroke="#B98552" strokeWidth={14} strokeLinecap="round" />
      <path d="M200 260 Q190 310 200 380 M198 300 Q170 320 150 360 M202 320 Q236 340 250 376" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" opacity={0.5} />
      <g transform={`rotate(${sway} 200 260)`}>
        <path d="M200 260 L200 60" stroke="#3E8E34" strokeWidth={10} strokeLinecap="round" />
        {leaf(200, 220, -160, 1)}
        {leaf(200, 210, -20, 2)}
        {leaf(200, 160, -150, 3)}
        {leaf(200, 150, -30, 4)}
        {leaf(200, 100, -140, 5)}
        {leaf(200, 92, -40, 6)}
        {/* berries */}
        {[[150, 186], [256, 176], [160, 126], [244, 118], [200, 52]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={17} fill="#F2742B" stroke={INK} strokeWidth={6} />
            <circle cx={x - 5} cy={y - 5} r={4} fill="white" opacity={0.7} />
          </g>
        ))}
      </g>
    </svg>
  );
};

/** Calm sleeping face on a pillow with a moon and floating Zz. */
export const CalmSleeper: React.FC<{size?: number}> = ({size = 380}) => {
  const {frame} = useT();
  const z = (i: number) => ((frame + i * 20) % 60) / 60;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <path d="M300 40 A44 44 0 1 0 344 112 A34 34 0 1 1 300 40 Z" fill="#FFD84D" stroke={INK} strokeWidth={6} />
      <rect x={40} y={250} width={320} height={110} rx={50} fill="white" stroke={INK} strokeWidth={9} />
      <circle cx={190} cy={240} r={110} fill={SKIN} stroke={INK} strokeWidth={10} />
      <path d="M84 220 Q96 130 190 128 Q284 130 296 220 Q260 176 190 174 Q120 176 84 220 Z" fill={INK} />
      {/* closed eyes */}
      <path d="M130 248 Q150 266 170 248" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M210 248 Q230 266 250 248" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
      {/* smile and cheeks */}
      <path d="M160 298 Q190 320 220 298" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
      <circle cx={126} cy={282} r={14} fill="#F4A3A3" opacity={0.7} />
      <circle cx={254} cy={282} r={14} fill="#F4A3A3" opacity={0.7} />
      {/* Zz */}
      {[0, 1, 2].map((i) => (
        <text key={i} x={270 + z(i) * 60} y={170 - z(i) * 110} fontSize={30 + i * 8} fontWeight={900} fill="#5B7BD5" stroke={INK} strokeWidth={2} opacity={1 - z(i)} fontFamily="Arial Black, sans-serif">Z</text>
      ))}
    </svg>
  );
};

/** Stopwatch: red sweep arc from `from` to `to` minutes (out of 60) with the minutes in the middle. */
export const Stopwatch: React.FC<{size?: number; from?: number; to: number; progress?: number; color?: string}> = ({
  size = 420,
  from = 0,
  to,
  progress = 1,
  color = RED,
}) => {
  const {frame} = useT();
  const m = from + (to - from) * progress;
  const a = (m / 60) * 2 * Math.PI;
  const r = 128;
  const x = 200 + r * Math.sin(a);
  const y = 230 - r * Math.cos(a);
  const large = m > 30 ? 1 : 0;
  const tick = frame % 30 < 15 ? 0 : 4;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* crown + side button */}
      <rect x={176} y={40} width={48} height={30} rx={8} fill="#C9CDD6" stroke={INK} strokeWidth={8} />
      <rect x={188} y={66} width={24} height={22} fill="#C9CDD6" stroke={INK} strokeWidth={7} />
      <rect x={300} y={88} width={36} height={22} rx={6} fill="#C9CDD6" stroke={INK} strokeWidth={7} transform={`rotate(40 318 99) translate(0 ${-tick})`} />
      <circle cx={200} cy={230} r={160} fill="#3B4A6B" stroke={INK} strokeWidth={10} />
      <circle cx={200} cy={230} r={140} fill="white" stroke={INK} strokeWidth={7} />
      {m > 0.05 && (
        <path d={`M200 230 L200 ${230 - r} A${r} ${r} 0 ${large} 1 ${x} ${y} Z`} fill={color} opacity={0.85} />
      )}
      {Array.from({length: 12}).map((_, i) => (
        <path key={i} d="M200 96 L200 110" stroke={INK} strokeWidth={i % 3 === 0 ? 8 : 5} strokeLinecap="round" transform={`rotate(${i * 30} 200 230)`} />
      ))}
      <path d={`M200 230 L${x} ${y}`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <circle cx={200} cy={230} r={12} fill={INK} />
      {/* minutes label */}
      <rect x={130} y={300} width={140} height={56} rx={14} fill="white" stroke={INK} strokeWidth={6} />
      <text x={200} y={342} textAnchor="middle" fontSize={40} fontWeight={900} fill={INK} fontFamily="Arial Black, sans-serif">
        {Math.round(m)} MIN
      </text>
    </svg>
  );
};

/** Husband and wife (hijab) hugging, with floating hearts. */
export const CoupleHug: React.FC<{size?: number; hearts?: number}> = ({size = 420, hearts = 1}) => {
  const {frame} = useT();
  const sway = Math.sin(frame * 0.1) * 2;
  const h = (i: number) => ((frame + i * 25) % 75) / 75;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <g transform={`rotate(${sway} 200 380)`}>
        {/* man body (left) */}
        <path d="M40 400 Q50 250 150 240 Q210 236 232 290 L240 400 Z" fill="#3B6FD6" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        {/* woman body (right) */}
        <path d="M360 400 Q356 270 270 250 Q200 240 180 300 L176 400 Z" fill="#E86FA0" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        {/* man head */}
        <circle cx={150} cy={170} r={66} fill={SKIN} stroke={INK} strokeWidth={9} />
        <path d="M86 160 Q92 98 152 98 Q210 100 216 156 Q190 128 150 128 Q110 128 86 160 Z" fill={INK} />
        <path d="M168 176 Q180 188 192 176" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M150 210 Q170 222 190 208" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        <circle cx={196} cy={198} r={10} fill="#F4A3A3" opacity={0.8} />
        {/* woman head with hijab */}
        <path d="M200 260 Q186 150 262 128 Q336 130 330 220 Q326 270 300 290 Z" fill="#F5C542" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <ellipse cx={262} cy={192} rx={48} ry={54} fill={SKIN} stroke={INK} strokeWidth={7} />
        <path d="M222 188 Q234 200 246 188" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M232 222 Q248 234 264 222" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        <circle cx={226} cy={210} r={9} fill="#F4A3A3" opacity={0.8} />
        {/* man's arm around her */}
        <path d="M120 300 Q200 330 300 300" stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" />
        <path d="M120 300 Q200 330 300 300" stroke="#3B6FD6" strokeWidth={20} fill="none" strokeLinecap="round" />
        <circle cx={304} cy={298} r={18} fill={SKIN} stroke={INK} strokeWidth={6} />
        {/* her hand on his shoulder */}
        <circle cx={112} cy={262} r={18} fill={SKIN} stroke={INK} strokeWidth={6} />
      </g>
      {/* hearts */}
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          transform={`translate(${120 + i * 80} ${110 - h(i) * 100}) scale(${(0.8 + i * 0.2) * hearts})`}
          d="M0 10 C-22 -6 -14 -26 0 -14 C14 -26 22 -6 0 10 Z"
          fill={RED} stroke={INK} strokeWidth={4} opacity={(1 - h(i)) * hearts}
        />
      ))}
    </svg>
  );
};

/** Man in the gym who can't lift a dumbbell: arm trembles, dumbbell stays low, sweat and wavy strain marks. */
export const WeakLift: React.FC<{size?: number}> = ({size = 600}) => {
  const {frame} = useT();
  const t = frame % 60;
  // tries to curl up a little, then drops back
  const lift = t < 36 ? Math.sin((t / 36) * Math.PI) * 18 : 0;
  const shake = Math.sin(frame * 2.4) * 3;
  const hy = 300 - lift;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* gym floor + wall weight plates */}
      <path d="M0 390 L400 390" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {[[40, 60, 34], [40, 140, 26], [360, 60, 30]].map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill="#3B4A6B" stroke={INK} strokeWidth={6} />
          <circle cx={x} cy={y} r={r * 0.3} fill="white" stroke={INK} strokeWidth={4} />
        </g>
      ))}
      {/* legs */}
      <path d="M140 300 L130 388 M200 300 L212 388" stroke="#2E3A55" strokeWidth={38} strokeLinecap="round" />
      <path d="M110 390 L150 390 M196 390 L236 390" stroke={INK} strokeWidth={16} strokeLinecap="round" />
      {/* tank top body */}
      <path d="M110 170 Q170 150 230 170 L224 310 L116 310 Z" fill="#E5362F" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {/* left arm hanging, hand on knee */}
      <path d="M114 182 Q86 240 118 300" stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d="M114 182 Q86 240 118 300" stroke={SKIN} strokeWidth={18} fill="none" strokeLinecap="round" />
      {/* right arm: thin, trembling, dumbbell low */}
      <g transform={`translate(${shake} 0)`}>
        <path d={`M226 182 Q270 230 262 ${hy - 6}`} stroke={INK} strokeWidth={28} fill="none" strokeLinecap="round" />
        <path d={`M226 182 Q270 230 262 ${hy - 6}`} stroke={SKIN} strokeWidth={16} fill="none" strokeLinecap="round" />
        {/* dumbbell */}
        <g transform={`translate(262 ${hy})`}>
          <rect x={-40} y={-6} width={80} height={12} rx={4} fill="#8F96A6" stroke={INK} strokeWidth={5} />
          <rect x={-60} y={-26} width={26} height={52} rx={6} fill="#1C1A2B" stroke={INK} strokeWidth={5} />
          <rect x={34} y={-26} width={26} height={52} rx={6} fill="#1C1A2B" stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={0} r={14} fill={SKIN} stroke={INK} strokeWidth={5} />
        </g>
        {/* strain marks */}
        <g stroke={RED} strokeWidth={6} strokeLinecap="round" fill="none">
          <path d={`M300 ${hy - 50} q8 -8 16 0 t16 0`} />
          <path d={`M206 ${hy - 70} q8 -8 16 0 t16 0`} />
        </g>
      </g>
      {/* head */}
      <circle cx={170} cy={110} r={58} fill={SKIN} stroke={INK} strokeWidth={9} />
      <path d="M112 104 Q118 46 172 46 Q224 48 228 100 Q204 76 170 76 Q136 76 112 104 Z" fill={INK} />
      {/* exhausted face: tight eyes, open mouth */}
      <path d="M140 108 L158 116 L140 124" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M202 108 L184 116 L202 124" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={171} cy={146} rx={16} ry={10} fill={INK} />
      {/* sweat */}
      {[[108, 92, 1.2], [236, 96, 1], [226, 150, 0.9]].map(([x, y, s], i) => (
        <path key={i} transform={`translate(${x} ${y + ((frame + i * 10) % 30) * 0.6}) scale(${s})`} d="M0 -16 C7 -5 11 2 11 7 A11 11 0 0 1 -11 7 C-11 2 -7 -5 0 -16 Z" fill={SWEAT} stroke={INK} strokeWidth={4} />
      ))}
    </svg>
  );
};

/** Mood swing: a face swinging like a pendulum, flipping between happy and angry. */
export const MoodSwing: React.FC<{size?: number}> = ({size = 360}) => {
  const {frame} = useT();
  const ang = Math.sin(frame * 0.14) * 28;
  const happy = Math.sin(frame * 0.14) > 0;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* curved swing arrows */}
      <path d="M70 250 Q60 330 130 370" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M118 356 L132 372 L112 380" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M330 250 Q340 330 270 370" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M282 356 L268 372 L288 380" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      {/* pivot */}
      <circle cx={200} cy={30} r={12} fill={INK} />
      <g transform={`rotate(${ang} 200 30)`}>
        <path d="M200 30 L200 120" stroke={INK} strokeWidth={8} />
        <circle cx={200} cy={220} r={100} fill={happy ? '#FFD84D' : '#F0584E'} stroke={INK} strokeWidth={10} />
        {happy ? (
          <g>
            <path d="M150 200 Q165 182 180 200" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
            <path d="M220 200 Q235 182 250 200" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
            <path d="M150 244 Q200 296 250 244 Z" fill={INK} />
          </g>
        ) : (
          <g>
            <path d="M142 182 L182 198" stroke={INK} strokeWidth={10} strokeLinecap="round" />
            <path d="M258 182 L218 198" stroke={INK} strokeWidth={10} strokeLinecap="round" />
            <circle cx={165} cy={212} r={10} fill={INK} />
            <circle cx={235} cy={212} r={10} fill={INK} />
            <path d="M156 270 Q200 236 244 270" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
            <path d="M262 136 L276 150 L262 156 L276 170" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </g>
    </svg>
  );
};
