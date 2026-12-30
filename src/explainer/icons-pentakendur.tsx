import React from 'react';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import {useT} from './icons';

/* Pentavite Collagen, "simptom kendur" video. */

const RED = '#E5362F';
const T = (x: number, y: number, s: number, t: string, fill = INK) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={s} fill={fill}>
    {t}
  </text>
);

/** Collagen level bars falling after age 25. */
export const CollagenDrop: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const grow = Math.min(1, frame / 24);
  const bars = [
    {age: '20', h: 230, c: '#F07EB0'},
    {age: '25', h: 220, c: '#F07EB0'},
    {age: '35', h: 170, c: '#F49BC1'},
    {age: '45', h: 120, c: '#F7B8D3'},
    {age: '55', h: 80, c: '#FAD3E4'},
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <path d="M40 40 L40 330 L380 330" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
      {bars.map((b, i) => {
        const x = 70 + i * 62;
        const h = b.h * grow;
        return (
          <g key={b.age}>
            <rect x={x} y={330 - h} width={44} height={h} rx={6} fill={b.c} stroke={INK} strokeWidth={6} />
            {T(x + 22, 362, 24, b.age)}
          </g>
        );
      })}
      <path d="M150 90 Q250 120 350 230" stroke={RED} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray="18 12" />
      <path d="M332 214 L354 236 L326 244" stroke={RED} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {T(220, 40, 34, 'KOLAGEN', '#C2477F')}
      {T(220, 394, 22, 'UMUR', INK)}
    </svg>
  );
};

/** Bowl of bone soup next to fried fish skin: "takkan nak makan hari-hari?" */
export const SoupFishSkin: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const steam = (i: number) => (
    <path key={i} d={`M${110 + i * 40} 150 q12 -18 0 -36 q-12 -18 0 -36`} stroke="#BBB" strokeWidth={7} fill="none" strokeLinecap="round" transform={`translate(0 ${-((frame * 0.8 + i * 6) % 12)})`} />
  );
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      {[0, 1, 2].map(steam)}
      <path d="M40 180 L260 180 Q250 290 150 290 Q50 290 40 180 Z" fill="white" stroke={INK} strokeWidth={9} />
      <ellipse cx={150} cy={182} rx={108} ry={18} fill="#E8B04B" stroke={INK} strokeWidth={6} />
      <path d="M110 176 L190 150 M182 142 Q200 146 196 160 M104 168 Q92 176 104 186" stroke={INK} strokeWidth={14} strokeLinecap="round" fill="none" />
      <path d="M110 176 L190 150" stroke="#F3EEDC" strokeWidth={8} strokeLinecap="round" />
      {T(150, 330, 26, 'SUP TULANG', '#8B5A3C')}
      {/* fish skin chips */}
      <ellipse cx={310} cy={250} rx={70} ry={22} fill="white" stroke={INK} strokeWidth={6} />
      {[[285, 228], [320, 218], [340, 236], [300, 244]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y}) rotate(${i * 30 - 30})`} d="M-22 0 Q-10 -14 6 -10 Q24 -4 20 8 Q2 14 -22 0 Z" fill="#E7B66B" stroke={INK} strokeWidth={4} />
      ))}
      {T(310, 300, 24, 'KULIT IKAN', '#8B5A3C')}
      {T(200, 60, 40, 'HARI-HARI?', RED)}
    </svg>
  );
};

/** Collagen triple helix with a "KOLAGEN" tag: "korang perlukan kolagen". */
export const CollagenHelix: React.FC<{size?: number}> = ({size = 700}) => {
  const {frame} = useT();
  const ph = frame * 0.12;
  const strand = (off: number, color: string) => {
    const pts: string[] = [];
    for (let y = 40; y <= 300; y += 6) {
      const x = 200 + Math.sin(y / 34 + ph + off) * 70;
      pts.push(`${x},${y}`);
    }
    return <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />;
  };
  const outline = (off: number) => {
    const pts: string[] = [];
    for (let y = 40; y <= 300; y += 6) pts.push(`${200 + Math.sin(y / 34 + ph + off) * 70},${y}`);
    return <polyline points={pts.join(' ')} fill="none" stroke={INK} strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" />;
  };
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={170} r={160} fill="#FDE3EE" />
      {outline(0)}
      {outline(2.1)}
      {outline(4.2)}
      {strand(0, '#F07EB0')}
      {strand(2.1, '#FFB547')}
      {strand(4.2, '#C2477F')}
      {[[90, 70], [320, 110], [300, 260]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y}) scale(${1 + Math.sin(frame * 0.3 + i) * 0.25})`} d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4 Z" fill="#FFD84D" stroke={INK} strokeWidth={3} />
      ))}
      <g transform="translate(200 348) rotate(-3)">
        <rect x={-120} y={-34} width={240} height={64} rx={16} fill="#F07EB0" stroke={INK} strokeWidth={7} />
        {T(0, 14, 40, 'KOLAGEN', 'white')}
      </g>
    </svg>
  );
};
