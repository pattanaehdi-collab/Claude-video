import React from 'react';
import {INK} from './theme';
import {SKIN, useT} from './icons';

const SKIN_DARK = '#D9A47A';

/* ───────── presenter: 2D woman, yellow hijab, black blazer, yellow top ───────── */

/**
 * Female version of the Style 1 presenter (same pose, size and lip sync as Presenter in
 * icons-men.tsx). talk 0..1 opens the mouth; point lifts her arm toward the centre box.
 */
export const PresenterWoman: React.FC<{size?: number; talk?: number; point?: number}> = ({size = 380, talk = 0, point = 1}) => {
  const {frame} = useT();
  const blink = frame % 110 < 5;
  const bob = Math.sin(frame / 14) * 3;
  const armRot = -20 * point + Math.sin(frame / 10) * 3 * point;
  const BLAZER = '#1F1F26';
  const HIJAB = '#FFD23F';
  const HIJAB_DARK = '#E8B520';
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
        {/* yellow top */}
        <path d="M130 324 L230 324 L222 468 L138 468 Z" fill="#FFD23F" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {/* lapels */}
        <path d="M128 322 L164 420 L140 468 L104 468 L96 360 Z" fill="#2E2E38" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M232 322 L196 420 L220 468 L256 468 L264 360 Z" fill="#2E2E38" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {/* hijab: back drape over shoulders and chest */}
        <path
          d="M84 200 Q74 300 100 352 Q140 392 180 394 Q220 392 260 352 Q286 300 276 200 Q270 90 180 82 Q90 90 84 200 Z"
          fill={HIJAB}
          stroke={INK}
          strokeWidth={8}
          strokeLinejoin="round"
        />
        <path d="M118 330 Q150 360 180 362 M242 330 Q210 360 180 362" stroke={HIJAB_DARK} strokeWidth={6} fill="none" strokeLinecap="round" />
        {/* face */}
        <path d="M110 186 Q110 112 180 110 Q250 112 250 186 Q248 270 180 284 Q112 270 110 186 Z" fill={SKIN} stroke={INK} strokeWidth={7} />
        {/* inner cap edge */}
        <path d="M110 170 Q118 112 180 108 Q242 112 250 170" stroke={HIJAB_DARK} strokeWidth={10} fill="none" strokeLinecap="round" />
        {/* brows */}
        <path d="M132 166 Q148 156 164 162 M196 162 Q212 156 228 166" stroke="#3A2A22" strokeWidth={7} strokeLinecap="round" fill="none" />
        {/* eyes with lashes */}
        {blink ? (
          <path d="M136 194 Q148 200 160 194 M200 194 Q212 200 224 194" stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none" />
        ) : (
          <g>
            <g fill={INK}>
              <ellipse cx={148} cy={194} rx={9} ry={12} />
              <ellipse cx={212} cy={194} rx={9} ry={12} />
              <circle cx={151} cy={190} r={3} fill="white" />
              <circle cx={215} cy={190} r={3} fill="white" />
            </g>
            <path d="M136 184 L130 178 M160 184 L166 178 M200 184 L194 178 M224 184 L230 178" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          </g>
        )}
        {/* blush */}
        <ellipse cx={130} cy={226} rx={14} ry={8} fill="#F48FA8" opacity={0.5} />
        <ellipse cx={230} cy={226} rx={14} ry={8} fill="#F48FA8" opacity={0.5} />
        {/* nose */}
        <path d="M180 204 Q174 222 186 226" stroke={SKIN_DARK} strokeWidth={5} fill="none" strokeLinecap="round" />
        {/* mouth */}
        {talk > 0.05 ? (
          <ellipse cx={180} cy={250} rx={18} ry={5 + 11 * talk} fill="#8E2E3E" stroke={INK} strokeWidth={5} />
        ) : (
          <path d="M158 244 Q180 264 202 244" stroke="#B3384E" strokeWidth={7} fill="none" strokeLinecap="round" />
        )}
      </g>
    </svg>
  );
};
