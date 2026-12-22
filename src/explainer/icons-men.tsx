import React from 'react';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/*
 * Men's health icons (Careleaf Shilajit video): man boobs, pot belly, saggy arm, and the 2D
 * presenter (black blazer, yellow t-shirt) who stands in the bottom-right corner.
 */

const SKIN_DARK = '#D9A47A';
const RED = '#E5362F';
const SWEAT = '#7CC6F2';

/** Wobble value for jiggly fat: decays after each `period` frames. */
const jiggle = (frame: number, period = 45, amp = 1) => {
  const t = frame % period;
  return Math.sin(t * 0.9) * Math.exp(-t / 10) * amp;
};

const Sweat: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M0 -16 C7 -5 11 2 11 7 A11 11 0 0 1 -11 7 C-11 2 -7 -5 0 -16 Z"
    fill={SWEAT}
    stroke={INK}
    strokeWidth={4}
  />
);

/* ───────── man boobs: soft chest sagging over the ribs ───────── */

export const ManBoobs: React.FC<{size?: number}> = ({size = 440}) => {
  const {frame} = useT();
  const j = jiggle(frame, 40, 0.06);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* torso */}
      <path
        d="M70 40 Q200 10 330 40 L350 120 Q360 260 320 390 L80 390 Q40 260 50 120 Z"
        fill={SKIN}
        stroke={INK}
        strokeWidth={9}
        strokeLinejoin="round"
      />
      {/* neck notch + collar bones */}
      <path d="M170 34 Q200 60 230 34" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M100 70 Q150 80 185 72 M215 72 Q250 80 300 70" stroke={SKIN_DARK} strokeWidth={7} fill="none" strokeLinecap="round" />
      {/* sagging chest, jiggles */}
      {[130, 270].map((cx, i) => (
        <g key={i} transform={`translate(${cx} 150) scale(${1 + j} ${1 - j}) translate(${-cx} -150)`}>
          <path
            d={`M${cx - 72} 120 Q${cx - 80} 225 ${cx} 232 Q${cx + 76} 228 ${cx + 66} 130`}
            fill={SKIN}
            stroke={INK}
            strokeWidth={8}
            strokeLinecap="round"
          />
          <path d={`M${cx - 50} 222 Q${cx} 246 ${cx + 46} 222`} stroke={SKIN_DARK} strokeWidth={7} fill="none" strokeLinecap="round" />
          <circle cx={cx + (i ? -8 : 8)} cy={196} r={9} fill="#C9776A" stroke={INK} strokeWidth={4} />
        </g>
      ))}
      {/* belly line + navel */}
      <path d="M150 320 Q200 335 250 320" stroke={SKIN_DARK} strokeWidth={7} fill="none" strokeLinecap="round" />
      <ellipse cx={200} cy={352} rx={7} ry={10} fill={INK} />
      <Sweat x={350} y={70} s={1.2} />
      <Sweat x={40} y={110} s={0.9} />
    </svg>
  );
};

/* ───────── pot belly hanging over the belt ───────── */

export const BellyFat: React.FC<{size?: number}> = ({size = 440}) => {
  const {frame} = useT();
  const j = jiggle(frame, 36, 0.05);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* trousers */}
      <path d="M95 300 L305 300 L320 400 L80 400 Z" fill="#3B4A6B" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M200 312 L200 400" stroke={INK} strokeWidth={6} />
      {/* chest */}
      <path d="M95 10 Q200 -6 305 10 L310 120 L90 120 Z" fill={SKIN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {/* belly */}
      <g transform={`translate(200 200) scale(${1 + j} ${1 - j * 0.6}) translate(-200 -200)`}>
        <path
          d="M92 100 Q10 200 70 300 Q120 350 200 350 Q280 350 330 300 Q390 200 308 100 Z"
          fill={SKIN}
          stroke={INK}
          strokeWidth={9}
          strokeLinejoin="round"
        />
        <path d="M100 300 Q200 336 300 300" stroke={SKIN_DARK} strokeWidth={7} fill="none" strokeLinecap="round" />
        <ellipse cx={200} cy={250} rx={9} ry={13} fill={INK} />
        <path d="M60 180 Q70 150 90 140" stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
      </g>
      {/* belt peeking under the belly */}
      <path d="M84 318 Q200 360 316 318 L318 336 Q200 380 82 336 Z" fill="#6B3E22" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <rect x={180} y={340} width={40} height={30} rx={5} fill="#F2B705" stroke={INK} strokeWidth={6} />
      {/* strain lines */}
      <g stroke={RED} strokeWidth={8} strokeLinecap="round">
        <path d="M24 230 L-6 222 M28 262 L-4 270" />
        <path d="M376 230 L406 222 M372 262 L404 270" />
      </g>
    </svg>
  );
};

/* ───────── flexed arm with a flat bicep and a hanging underarm ───────── */

export const SaggyArm: React.FC<{size?: number}> = ({size = 460}) => {
  const {frame} = useT();
  const j = jiggle(frame, 30, 1);
  const sag = 340 + j * 16;
  const arm = `M30 150 Q150 128 250 150 Q262 100 282 60 L372 74 Q360 150 342 228 Q330 262 290 268 Q180 ${sag} 30 278 Z`;
  return (
    <svg width={size} height={size * 0.87} viewBox="0 0 460 400" style={{overflow: 'visible'}}>
      {/* shoulder / torso edge */}
      <path d="M-20 120 Q20 110 50 140 L50 300 Q10 320 -20 310 Z" fill={SKIN_DARK} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d={arm} fill={SKIN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {/* fold under the sagging arm */}
      <path d={`M90 ${292 + j * 5} Q180 ${sag - 18} 270 ${276 + j * 3}`} stroke={SKIN_DARK} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* tiny bicep bump */}
      <path d="M120 140 Q160 126 200 138" stroke={SKIN_DARK} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* elbow crease */}
      <path d="M262 150 Q276 176 300 186" stroke={SKIN_DARK} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* fist */}
      <g transform="rotate(10 328 40)">
        <rect x={270} y={-14} width={116} height={92} rx={36} fill={SKIN} stroke={INK} strokeWidth={9} />
        <path d="M296 12 L360 12 M296 38 L360 38" stroke={SKIN_DARK} strokeWidth={6} strokeLinecap="round" />
      </g>
      {/* wobble lines */}
      <g stroke={RED} strokeWidth={7} strokeLinecap="round" fill="none" opacity={Math.min(1, Math.abs(j) * 3)}>
        <path d="M110 352 Q120 364 110 376 M180 366 Q190 378 180 390 M250 352 Q260 364 250 376" />
      </g>
      <Sweat x={420} y={140} />
    </svg>
  );
};

/* ───────── presenter: 2D man, black blazer, yellow t-shirt ───────── */

/**
 * Half-body presenter. talk 0..1 opens the mouth; point lifts his right arm (screen left) toward
 * the centre box.
 */
export const Presenter: React.FC<{size?: number; talk?: number; point?: number}> = ({size = 380, talk = 0, point = 1}) => {
  const {frame} = useT();
  const blink = frame % 110 < 5;
  const bob = Math.sin(frame / 14) * 3;
  const armRot = -20 * point + Math.sin(frame / 10) * 3 * point;
  const BLAZER = '#1F1F26';
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 360 468" style={{overflow: 'visible'}}>
      <g transform={`translate(0 ${bob})`}>
        {/* pointing arm (behind body) */}
        <g transform={`rotate(${armRot} 90 340)`}>
          <path d="M90 340 L20 230" stroke={INK} strokeWidth={70} strokeLinecap="round" />
          <path d="M90 340 L20 230" stroke={BLAZER} strokeWidth={56} strokeLinecap="round" />
          <path d="M8 190 L-18 140" stroke={INK} strokeWidth={26} strokeLinecap="round" />
          <path d="M8 190 L-18 140" stroke={SKIN} strokeWidth={14} strokeLinecap="round" />
          <circle cx={14} cy={200} r={28} fill={SKIN} stroke={INK} strokeWidth={7} />
        </g>
        {/* body: blazer */}
        <path d="M24 468 Q30 336 180 318 Q330 336 336 468 Z" fill={BLAZER} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        {/* yellow tee */}
        <path d="M130 324 Q180 344 230 324 L222 468 L138 468 Z" fill="#FFD23F" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M150 328 Q180 350 210 328" stroke={INK} strokeWidth={6} fill="none" />
        {/* lapels */}
        <path d="M128 322 L164 420 L140 468 L104 468 L96 360 Z" fill="#2E2E38" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M232 322 L196 420 L220 468 L256 468 L264 360 Z" fill="#2E2E38" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {/* neck */}
        <path d="M152 262 L152 328 Q180 340 208 328 L208 262 Z" fill={SKIN_DARK} stroke={INK} strokeWidth={6} />
        {/* ears */}
        <circle cx={98} cy={196} r={20} fill={SKIN} stroke={INK} strokeWidth={6} />
        <circle cx={262} cy={196} r={20} fill={SKIN} stroke={INK} strokeWidth={6} />
        {/* head */}
        <ellipse cx={180} cy={192} rx={82} ry={94} fill={SKIN} stroke={INK} strokeWidth={8} />
        {/* hair */}
        <path
          d="M98 188 Q86 96 176 90 Q272 88 264 186 Q256 140 222 130 Q196 146 150 134 Q112 142 98 188 Z"
          fill="#1B1716"
          stroke={INK}
          strokeWidth={6}
          strokeLinejoin="round"
        />
        {/* brows */}
        <path d="M130 168 Q148 158 166 166 M194 166 Q212 158 230 168" stroke="#1B1716" strokeWidth={9} strokeLinecap="round" fill="none" />
        {/* eyes */}
        {blink ? (
          <path d="M136 196 L160 196 M200 196 L224 196" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        ) : (
          <g fill={INK}>
            <ellipse cx={148} cy={196} rx={9} ry={12} />
            <ellipse cx={212} cy={196} rx={9} ry={12} />
            <circle cx={151} cy={192} r={3} fill="white" />
            <circle cx={215} cy={192} r={3} fill="white" />
          </g>
        )}
        {/* nose */}
        <path d="M180 204 Q172 228 186 232" stroke={SKIN_DARK} strokeWidth={6} fill="none" strokeLinecap="round" />
        {/* stubble */}
        <path d="M120 236 Q180 300 240 236 Q232 284 180 286 Q128 284 120 236 Z" fill="#1B1716" opacity={0.14} />
        {/* mouth */}
        {talk > 0.05 ? (
          <ellipse cx={180} cy={252} rx={22} ry={6 + 12 * talk} fill="#7A2A2A" stroke={INK} strokeWidth={6} />
        ) : (
          <path d="M154 246 Q180 268 206 246" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
        )}
      </g>
    </svg>
  );
};

/* ───────── chubby thighs rubbing together under short trousers ───────── */

export const ThighFat: React.FC<{size?: number}> = ({size = 440}) => {
  const {frame} = useT();
  const j = jiggle(frame + 12, 36, 0.05);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* thighs, wobble */}
      {[0, 1].map((i) => {
        const cx = i ? 262 : 138;
        return (
          <g key={i} transform={`translate(${cx} 230) scale(${1 + j} ${1 - j * 0.5}) translate(${-cx} -230)`}>
            <path
              d={i ? 'M200 120 Q300 110 352 150 Q372 250 320 330 Q300 390 250 390 Q214 390 206 330 Q196 250 200 120 Z' : 'M200 120 Q100 110 48 150 Q28 250 80 330 Q100 390 150 390 Q186 390 194 330 Q204 250 200 120 Z'}
              fill={SKIN}
              stroke={INK}
              strokeWidth={9}
              strokeLinejoin="round"
            />
            {/* cellulite dimples */}
            {[
              [i ? 290 : 110, 240],
              [i ? 312 : 88, 276],
              [i ? 276 : 124, 300],
              [i ? 300 : 100, 320],
            ].map(([x, y], k) => (
              <path key={k} d={`M${x - 8} ${y} Q${x} ${y + 6} ${x + 8} ${y}`} stroke={SKIN_DARK} strokeWidth={5} fill="none" strokeLinecap="round" />
            ))}
            <path d={i ? 'M330 180 Q342 200 340 230' : 'M70 180 Q58 200 60 230'} stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.55} />
          </g>
        );
      })}
      {/* shorts */}
      <path d="M44 40 L356 40 L362 170 Q300 196 214 176 L200 150 L186 176 Q100 196 38 170 Z" fill="#3B4A6B" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M44 40 L356 40 L356 66 L44 66 Z" fill="#2E3A55" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M200 66 L200 150" stroke={INK} strokeWidth={6} />
      {/* rubbing marks between the thighs */}
      <g stroke={RED} strokeWidth={7} strokeLinecap="round">
        <path d="M186 228 L214 236 M186 256 L214 248" />
      </g>
      {/* strain lines */}
      <g stroke={RED} strokeWidth={8} strokeLinecap="round">
        <path d="M18 230 L-12 222 M22 262 L-10 270" />
        <path d="M382 230 L412 222 M378 262 L410 270" />
      </g>
    </svg>
  );
};

/* ───────── numb leg: bare leg glowing red with pins-and-needles sparks ───────── */

export const NumbLeg: React.FC<{size?: number}> = ({size = 500}) => {
  const {frame} = useT();
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.25);
  const flick = frame % 10 < 6 ? 1 : 0.35;
  const LEG_RED = '#F0584E';
  const sparks: [number, number, number][] = [
    [70, 120, 0], [330, 150, 3], [40, 250, 6], [360, 280, 2], [120, 360, 5], [300, 60, 8], [210, 30, 4],
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* red aura */}
      <ellipse cx={200} cy={220} rx={150} ry={170} fill={RED} opacity={0.12 + 0.12 * pulse} />
      {/* leg: thigh at top, knee, shin, foot pointing right */}
      <path
        d="M126 10 L266 10 Q262 100 246 160 Q240 178 244 196 Q250 250 236 300 L240 326 Q300 326 340 344 Q364 358 350 380 L178 382 Q156 378 160 350 Q164 316 156 290 Q120 250 126 200 Q130 178 136 160 Q118 90 126 10 Z"
        fill={LEG_RED}
        stroke={INK}
        strokeWidth={9}
        strokeLinejoin="round"
      />
      {/* knee and ankle creases */}
      <path d="M168 168 Q196 152 226 168 Q196 186 168 168" stroke="#B8322B" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M176 322 Q200 332 224 324" stroke="#B8322B" strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* toes */}
      <path d="M296 340 L300 380 M318 346 L322 380 M338 354 L340 380" stroke="#B8322B" strokeWidth={5} strokeLinecap="round" />
      {/* shine */}
      <path d="M160 60 Q150 110 156 150" stroke="white" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5} />
      {/* pins-and-needles dots inside the leg */}
      <g fill="white" opacity={0.85 * flick}>
        {[[180, 90], [210, 130], [170, 230], [205, 260], [190, 300], [260, 350], [215, 60]].map(([x, y], i) => (
          <circle key={i} cx={x + ((frame + i * 3) % 6) - 3} cy={y} r={5} />
        ))}
      </g>
      {/* electric sparks around the leg */}
      <g stroke={RED} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {sparks.map(([x, y, ph], i) => (
          <path key={i} d={`M${x - 14} ${y - 12} L${x + 4} ${y - 2} L${x - 6} ${y + 4} L${x + 14} ${y + 14}`} opacity={(frame + ph) % 10 < 6 ? 1 : 0.2} />
        ))}
      </g>
    </svg>
  );
};

/* ───────── can't sleep: man in bed, eyes wide open, clock at 3:00, moon outside ───────── */

export const CantSleep: React.FC<{size?: number}> = ({size = 560}) => {
  const {frame} = useT();
  const blink = frame % 70 < 3 ? 0.2 : 1;
  const toss = Math.sin(frame * 0.12) * 3;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {/* night window */}
      <rect x={20} y={20} width={130} height={110} rx={10} fill="#2B3A67" stroke={INK} strokeWidth={8} />
      <path d="M85 20 L85 130 M20 75 L150 75" stroke={INK} strokeWidth={6} />
      <path d="M118 36 A20 20 0 1 0 136 64 A15 15 0 1 1 118 36 Z" fill="#FFD84D" stroke={INK} strokeWidth={4} />
      <circle cx={42} cy={44} r={3} fill="white" />
      <circle cx={60} cy={100} r={3} fill="white" />
      {/* wall clock 3:00 */}
      <g transform="translate(300 78)">
        <circle r={58} fill="white" stroke={INK} strokeWidth={9} />
        {[0, 90, 180, 270].map((a) => (
          <path key={a} d="M0 -46 L0 -36" stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${a})`} />
        ))}
        <path d="M0 0 L0 -36" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <path d="M0 0 L28 0" stroke={RED} strokeWidth={8} strokeLinecap="round" />
        <circle r={6} fill={INK} />
      </g>
      {/* bed */}
      <rect x={20} y={300} width={360} height={60} rx={10} fill="#8B5A3C" stroke={INK} strokeWidth={9} />
      <rect x={20} y={230} width={26} height={150} rx={8} fill="#8B5A3C" stroke={INK} strokeWidth={8} />
      <g transform={`translate(0 ${toss})`}>
        {/* pillow */}
        <rect x={48} y={228} width={130} height={60} rx={28} fill="white" stroke={INK} strokeWidth={8} />
        {/* head */}
        <circle cx={112} cy={232} r={50} fill={SKIN} stroke={INK} strokeWidth={9} />
        <path d="M64 222 Q74 172 120 178 Q160 184 162 222 Q140 200 112 200 Q86 200 64 222 Z" fill={INK} />
        {/* wide open eyes */}
        {[92, 132].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={234} rx={13} ry={15 * blink} fill="white" stroke={INK} strokeWidth={5} />
            <circle cx={x} cy={236} r={5 * blink} fill={INK} />
            <path d={`M${x - 13} 256 Q${x} 264 ${x + 13} 256`} stroke="#8E6AA8" strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        ))}
        <path d="M100 274 Q112 268 124 274" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        {/* blanket */}
        <path d="M150 262 Q260 236 372 262 L372 312 L150 312 Q140 290 150 262 Z" fill="#4A7BD0" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <path d="M200 270 L200 310 M260 256 L260 310 M320 258 L320 310" stroke="#3A63AD" strokeWidth={5} />
      </g>
      {/* crossed-out Zzz */}
      <g transform="translate(170 196)">
        <text x={0} y={0} fontSize={46} fontWeight={900} fill="#8E6AA8" stroke={INK} strokeWidth={3} fontFamily="Arial Black, sans-serif">Zzz</text>
        <path d="M-6 -42 L104 6" stroke={RED} strokeWidth={10} strokeLinecap="round" />
      </g>
      <Sweat x={58} y={196} s={1.1} />
    </svg>
  );
};
