import React from 'react';
import {arabicFont, fontFamily} from '../fonts';
import {INK} from './theme';
import {SKIN, useT} from './icons';

/* Oxyenergy Lutein x baca Al-Quran (voice Sifupat, male presenter).
 * The mushaf's writing is drawn as abstract wavy lines, never real text. */

const RED = '#E5362F';
const GREEN = '#2E9E5B';
const GOLD = '#E8B23A';
const COVER = '#1F6B4F';
const T = (x: number, y: number, s: number, t: string, fill = INK) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={s} fill={fill}>
    {t}
  </text>
);
const Tag: React.FC<{x: number; y: number; w: number; t: string; fill?: string; s?: number; rot?: number}> = ({x, y, w, t, fill = RED, s = 22, rot = -4}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2} y={-24} width={w} height={46} rx={12} fill={fill} stroke={INK} strokeWidth={6} />
    {T(0, 8, s, t, 'white')}
  </g>
);

/** Wavy "script" lines for one page. */
const Lines: React.FC<{x: number; y: number; w: number; n?: number; gap?: number; color?: string; sw?: number}> = ({x, y, w, n = 6, gap = 24, color = INK, sw = 5}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const yy = y + i * gap;
      const seg = w / 6;
      let d = `M${x} ${yy}`;
      for (let k = 0; k < 6; k++) d += ` q${seg / 2} ${k % 2 ? 7 : -7} ${seg} 0`;
      return <path key={i} d={d} stroke={color} strokeWidth={sw} fill="none" strokeLinecap="round" />;
    })}
  </g>
);


/* Surah Al-Fatihah, laid out across the two pages of the open mushaf. */
const FATIHAH_R = [
  'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
  'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ',
  'ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
  'مَٰلِكِ يَوْمِ ٱلدِّينِ',
  'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
];
const FATIHAH_L = [
  'ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ',
  'صِرَٰطَ ٱلَّذِينَ أَنْعَمْتَ',
  'عَلَيْهِمْ غَيْرِ ٱلْمَغْضُوبِ',
  'عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ',
];
const Ayat: React.FC<{cx: number; y: number; lines: string[]; gap?: number}> = ({cx, y, lines, gap = 28}) => (
  <g>
    {lines.map((t, i) => (
      <text key={i} x={cx} y={y + i * gap} textAnchor="middle" direction="rtl" fontFamily={arabicFont} fontSize={15} fill={INK}
        textLength={t.length > 18 ? 100 : undefined} lengthAdjust="spacingAndGlyphs">
        {t}
      </text>
    ))}
  </g>
);

/** Open mushaf on a rehal. blur 0..1 doubles the lines (ghost image). */
export const Mushaf: React.FC<{size?: number; blur?: number; bare?: boolean}> = ({size = 720, blur = 0, bare = false}) => {
  const {frame} = useT();
  const off = blur * (5 + Math.sin(frame / 5) * 2);
  const pages = (
    <g>
      {/* rehal */}
      <path d="M80 330 L200 250 L320 330" stroke="#8A5A2B" strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d="M120 360 L280 300 M280 360 L120 300" stroke="#6E4520" strokeWidth={12} strokeLinecap="round" />
      {/* cover + pages */}
      <path d="M40 120 L200 140 L360 120 L360 300 L200 320 L40 300 Z" fill={COVER} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M54 110 Q130 96 200 128 L200 306 Q130 276 54 290 Z" fill="#FFF8E6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M346 110 Q270 96 200 128 L200 306 Q270 276 346 290 Z" fill="#FFF8E6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={70} y={124} width={114} height={150} rx={6} fill="none" stroke={GOLD} strokeWidth={4} />
      <rect x={216} y={124} width={114} height={150} rx={6} fill="none" stroke={GOLD} strokeWidth={4} />
      {blur > 0 ? (
        <g opacity={0.35} transform={`translate(${off} ${off * 0.6})`}>
          <Ayat cx={127} y={156} lines={FATIHAH_L} gap={34} />
          <Ayat cx={273} y={152} lines={FATIHAH_R} gap={27} />
        </g>
      ) : null}
      <g style={{filter: blur > 0 ? `blur(${blur * 1.2}px)` : undefined}}>
        <Ayat cx={127} y={156} lines={FATIHAH_L} gap={34} />
        <Ayat cx={273} y={152} lines={FATIHAH_R} gap={27} />
      </g>
    </g>
  );
  if (bare) return pages;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={210} r={180} fill="#E7F3EC" />
      <g transform="translate(200 230) scale(1.2) translate(-200 -220)">{pages}</g>
      {blur > 0 ? <Tag x={200} y={58} w={260} t="BERBAYANG?" s={26} /> : null}
    </svg>
  );
};

/** Man squinting with the mushaf pressed close to his face. */
export const MushafClose: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const push = Math.sin(frame / 10) * 6;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#FFF3D6" />
      {/* head (side-ish view) */}
      <g transform="translate(120 190)">
        <circle r={86} fill={SKIN} stroke={INK} strokeWidth={7} />
        <path d="M-84 -14 Q-80 -96 4 -96 Q84 -92 84 -16 Q60 -56 4 -56 Q-50 -56 -84 -14 Z" fill="#1B1716" stroke={INK} strokeWidth={5} />
        {/* squint eyes */}
        <path d="M6 -4 L32 4 L6 12" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-40 -4 L-14 4 L-40 12" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M-10 -26 L20 -20 M-44 -24 L-20 -22" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <path d="M-16 46 Q4 36 24 46" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M60 -50 q8 14 0 22 q-8 -8 0 -22" fill="#8FD3F5" stroke={INK} strokeWidth={3} />
      </g>
      {/* mushaf close to face, tilted */}
      <g transform={`translate(${272 - push} 196) rotate(-12)`}>
        <path d="M-70 -110 L70 -110 L70 110 L-70 110 Z" fill={COVER} stroke={INK} strokeWidth={7} />
        <rect x={-58} y={-98} width={116} height={196} rx={6} fill="#FFF8E6" stroke={INK} strokeWidth={5} />
        <g opacity={0.3} transform="translate(5 4)">
          <Ayat cx={0} y={-62} lines={[...FATIHAH_R, ...FATIHAH_L.slice(0, 2)]} gap={26} />
        </g>
        <g style={{filter: 'blur(0.9px)'}}>
          <Ayat cx={0} y={-62} lines={[...FATIHAH_R, ...FATIHAH_L.slice(0, 2)]} gap={26} />
        </g>
        {/* hands */}
        <ellipse cx={-70} cy={60} rx={20} ry={26} fill={SKIN} stroke={INK} strokeWidth={5} />
        <ellipse cx={70} cy={60} rx={20} ry={26} fill={SKIN} stroke={INK} strokeWidth={5} />
      </g>
      <path d="M210 90 L240 90 M210 90 L222 80 M210 90 L222 100" stroke={RED} strokeWidth={7} strokeLinecap="round" />
      <Tag x={200} y={352} w={250} t="DEKAT SANGAT!" rot={3} />
    </svg>
  );
};

/** Red, watery, tired eye with falling tears. */
export const SoreEye: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const drop = (frame % 40) / 40;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#FDE4E1" />
      <path d="M50 190 Q200 60 350 190 Q200 300 50 190 Z" fill="white" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {/* red veins */}
      {[
        'M70 190 q30 -8 50 6 q10 10 30 4',
        'M330 190 q-30 -10 -50 4 q-12 10 -30 2',
        'M100 160 q20 10 40 4',
        'M300 160 q-20 12 -42 6',
        'M110 222 q24 -4 40 8',
        'M292 222 q-22 -6 -40 8',
      ].map((d, i) => (
        <path key={i} d={d} stroke={RED} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.85} />
      ))}
      <circle cx={200} cy={190} r={58} fill="#7A5230" stroke={INK} strokeWidth={6} />
      <circle cx={200} cy={190} r={26} fill={INK} />
      <circle cx={214} cy={176} r={9} fill="white" />
      {/* heavy lid */}
      <path d="M50 190 Q200 60 350 190 Q200 118 50 190 Z" fill={SKIN} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {/* tears */}
      <path d={`M300 ${236 + drop * 110} q-14 22 0 30 q14 -8 0 -30`} fill="#8FD3F5" stroke={INK} strokeWidth={4} opacity={1 - drop * 0.6} />
      <path d={`M120 ${236 + ((drop + 0.5) % 1) * 110} q-12 20 0 27 q12 -7 0 -27`} fill="#8FD3F5" stroke={INK} strokeWidth={4} />
      <Tag x={110} y={70} w={120} t="PEDIH" rot={-8} />
      <Tag x={290} y={70} w={130} t="BERAIR" fill="#2F8FD0" rot={6} />
      <Tag x={200} y={350} w={130} t="PENAT" fill="#8A6BB0" rot={-2} />
    </svg>
  );
};

/** One juzuk feels heavy: a mushaf on a scale + progress bar stuck low. */
export const JuzukHeavy: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const p = 0.18 + Math.sin(frame / 9) * 0.02;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#EFE8FA" />
      {/* weight */}
      <path d="M120 250 L280 250 L310 330 L90 330 Z" fill="#5B5B66" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M170 250 Q170 214 200 214 Q230 214 230 250" stroke={INK} strokeWidth={10} fill="none" />
      {T(200, 305, 30, '1 JUZUK', 'white')}
      {/* sweat */}
      <path d="M320 220 q-10 16 0 22 q10 -6 0 -22" fill="#8FD3F5" stroke={INK} strokeWidth={3} />
      {/* progress */}
      <g transform="translate(200 120)">
        <rect x={-140} y={-24} width={280} height={48} rx={24} fill="white" stroke={INK} strokeWidth={7} />
        <rect x={-132} y={-16} width={264 * p} height={32} rx={16} fill={RED} />
        {T(0, -40, 24, 'KHATAM?')}
      </g>
      <Tag x={200} y={365} w={170} t="RASA BERAT" fill="#8A6BB0" rot={-3} />
    </svg>
  );
};

/** Glasses: stage 0 "tukar je settle?", stage 1 glasses OK + eye needs nutrients. */
export const GlassesNutri: React.FC<{size?: number; stage?: number}> = ({size = 720, stage = 0}) => {
  const {frame} = useT();
  const bob = Math.sin(frame / 10) * 4;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill={stage ? '#E7F3EC' : '#FFF3D6'} />
      <g transform={`translate(200 ${stage ? 130 + bob : 190 + bob}) scale(${stage ? 0.8 : 1.1})`}>
        <circle cx={-70} cy={0} r={56} fill="#DDF1FB" stroke={INK} strokeWidth={9} />
        <circle cx={70} cy={0} r={56} fill="#DDF1FB" stroke={INK} strokeWidth={9} />
        <path d="M-14 -6 Q0 -18 14 -6" stroke={INK} strokeWidth={9} fill="none" />
        <path d="M-126 -8 L-160 -20 M126 -8 L160 -20" stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <path d="M-92 -26 L-70 -40 M48 -26 L70 -40" stroke="white" strokeWidth={8} strokeLinecap="round" />
      </g>
      {stage === 0 ? (
        <>
          <Tag x={200} y={80} w={250} t="TUKAR JE SETTLE?" fill="#5B5B66" />
          <g transform="translate(300 300)">
            <circle r={44} fill="white" stroke={INK} strokeWidth={6} />
            {T(0, 10, 30, '40+', RED)}
          </g>
        </>
      ) : (
        <>
          <g transform="translate(300 60)">
            <circle r={28} fill={GREEN} stroke={INK} strokeWidth={5} />
            <path d="M-12 0 L-3 10 L14 -10" stroke="white" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* eye + plus */}
          <g transform="translate(200 280)">
            <path d="M-110 0 Q0 -80 110 0 Q0 80 -110 0 Z" fill="white" stroke={INK} strokeWidth={7} />
            <circle r={36} fill="#5B8FD6" stroke={INK} strokeWidth={5} />
            <circle r={15} fill={INK} />
            <circle cx={10} cy={-10} r={6} fill="white" />
          </g>
          <g transform="translate(330 250)">
            <circle r={30} fill={GREEN} stroke={INK} strokeWidth={5} />
            <path d="M-14 0 L14 0 M0 -14 L0 14" stroke="white" strokeWidth={8} strokeLinecap="round" />
          </g>
          <Tag x={200} y={366} w={180} t="+ NUTRISI" fill={GREEN} rot={-2} />
        </>
      )}
    </svg>
  );
};

/** The body can't make lutein: a body with a crossed-out factory, lutein drop outside. */
export const NoLuteinBody: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const glow = 0.6 + Math.sin(frame / 8) * 0.2;
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#FFF3D6" />
      {/* body silhouette */}
      <g transform="translate(140 210)">
        <circle cx={0} cy={-110} r={42} fill={SKIN} stroke={INK} strokeWidth={7} />
        <path d="M-70 150 L-70 -20 Q-70 -60 -30 -60 L30 -60 Q70 -60 70 -20 L70 150 Z" fill="#F4C64E" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {/* factory inside */}
        <g transform="translate(0 40)">
          <path d="M-44 40 L-44 -6 L-20 6 L-20 -6 L4 6 L4 -30 L24 -30 L24 40 Z" fill="white" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-56 -40 L56 52 M56 -40 L-56 52" stroke={RED} strokeWidth={10} strokeLinecap="round" />
        </g>
      </g>
      {/* lutein drop */}
      <g transform="translate(300 170)">
        <circle r={62} fill={GOLD} opacity={glow * 0.35} />
        <path d="M0 -56 Q44 0 34 26 Q22 56 0 56 Q-22 56 -34 26 Q-44 0 0 -56 Z" fill={GOLD} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M-14 0 Q-16 18 -4 28" stroke="white" strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
      <Tag x={300} y={270} w={140} t="LUTEIN" fill="#D08A16" rot={3} />
      <Tag x={200} y={30} w={280} t="TAK BOLEH HASILKAN" />
    </svg>
  );
};

/** Nutrient drops falling into an eye. */
export const EyeFeed: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#E7F3EC" />
      {[0, 1, 2].map((i) => {
        const t = ((frame + i * 14) % 42) / 42;
        return (
          <path key={i} transform={`translate(${150 + i * 50} ${60 + t * 130})`} d="M0 -22 Q18 0 14 10 Q9 22 0 22 Q-9 22 -14 10 Q-18 0 0 -22 Z" fill={i === 1 ? GREEN : GOLD} stroke={INK} strokeWidth={4} opacity={1 - t * 0.7} />
        );
      })}
      <g transform="translate(200 260)">
        <path d="M-150 0 Q0 -110 150 0 Q0 110 -150 0 Z" fill="white" stroke={INK} strokeWidth={8} />
        <circle r={50} fill="#5B8FD6" stroke={INK} strokeWidth={6} />
        <circle r={22} fill={INK} />
        <circle cx={14} cy={-14} r={9} fill="white" />
        <path d="M-150 0 Q0 -110 150 0" stroke={INK} strokeWidth={8} fill="none" />
      </g>
      <Tag x={200} y={370} w={250} t="NUTRISI UNTUK MATA" fill={GREEN} rot={-2} />
    </svg>
  );
};

/** After Subuh: a man reading the mushaf on a rehal, sunrise through the window. */
export const SubuhRead: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const sun = Math.min(1, frame / 45);
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#FFF3D6" />
      {/* window with sunrise */}
      <g>
        <rect x={230} y={40} width={130} height={120} rx={10} fill="#FFD9A0" stroke={INK} strokeWidth={6} />
        <circle cx={295} cy={160 - sun * 50} r={30} fill="#FF9F3D" stroke={INK} strokeWidth={5} />
        <rect x={230} y={130} width={130} height={30} fill="#FFD9A0" />
        <path d="M230 130 L360 130" stroke={INK} strokeWidth={5} />
        <path d="M295 40 L295 160 M230 100 L360 100" stroke={INK} strokeWidth={5} />
        <rect x={230} y={40} width={130} height={120} rx={10} fill="none" stroke={INK} strokeWidth={6} />
      </g>
      {/* man: kopiah, calm happy eyes */}
      <g transform="translate(120 150)">
        <circle r={60} fill={SKIN} stroke={INK} strokeWidth={7} />
        <path d="M-52 -22 Q-50 -70 0 -70 Q50 -70 52 -22 Z" fill="white" stroke={INK} strokeWidth={6} />
        <path d="M-52 -22 L52 -22" stroke={INK} strokeWidth={5} />
        <path d="M-30 6 Q-20 -4 -10 6 M10 6 Q20 -4 30 6" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M-18 28 Q0 42 18 28" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M-80 60 Q-80 50 -50 50 L50 50 Q80 50 80 60 L80 150 L-80 150 Z" fill="#7BB6E0" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      </g>
      <g transform="translate(70 150) scale(0.75)">
        <Mushaf bare />
      </g>
      {/* sparkles */}
      {[[60, 60], [200, 40], [40, 250]].map(([x, y], i) => (
        <path key={i} transform={`translate(${x} ${y}) scale(${0.8 + Math.sin(frame / 6 + i) * 0.25})`} d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" fill={GOLD} stroke={INK} strokeWidth={3} />
      ))}
      <Tag x={310} y={232} w={150} t="LEBIH SELESA" fill={GREEN} s={20} rot={4} />
    </svg>
  );
};

/** Family tadarus under a crescent moon, khatam progress filling. */
export const Tadarus: React.FC<{size?: number}> = ({size = 720}) => {
  const {frame} = useT();
  const p = Math.min(0.9, 0.35 + frame / 160);
  const Person: React.FC<{x: number; s: number; tudung?: boolean; shirt: string}> = ({x, s, tudung, shirt}) => (
    <g transform={`translate(${x} 230) scale(${s})`}>
      <path d="M-50 40 Q-50 26 -30 26 L30 26 Q50 26 50 40 L50 110 L-50 110 Z" fill={shirt} stroke={INK} strokeWidth={6} />
      {tudung ? <path d="M-46 30 Q-50 -56 0 -56 Q50 -56 46 30 Z" fill="#F4C64E" stroke={INK} strokeWidth={6} /> : null}
      <circle cy={-10} r={36} fill={SKIN} stroke={INK} strokeWidth={6} />
      {tudung ? <path d="M-36 -14 Q-34 -50 0 -50 Q34 -50 36 -14 Q20 -36 0 -36 Q-20 -36 -36 -14 Z" fill="#F4C64E" stroke={INK} strokeWidth={5} /> : <path d="M-32 -26 Q-30 -50 0 -50 Q30 -50 32 -26 Z" fill="white" stroke={INK} strokeWidth={5} />}
      <path d="M-16 -8 Q-10 -14 -4 -8 M4 -8 Q10 -14 16 -8" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M-10 8 Q0 16 10 8" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* small mushaf */}
      <path d="M-30 50 L0 56 L30 50 L30 86 L0 92 L-30 86 Z" fill={COVER} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-26 46 Q-12 44 0 52 L0 86 Q-12 80 -26 82 Z M26 46 Q12 44 0 52 L0 86 Q12 80 26 82 Z" fill="#FFF8E6" stroke={INK} strokeWidth={4} />
    </g>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" style={{overflow: 'visible'}}>
      <circle cx={200} cy={200} r={180} fill="#E6EEF8" />
      {/* crescent */}
      <g transform="translate(330 150)">
        <circle r={30} fill={GOLD} stroke={INK} strokeWidth={5} />
        <circle cx={13} cy={-8} r={26} fill="#E6EEF8" />
      </g>
      <Person x={90} s={0.95} shirt="#7BB6E0" />
      <Person x={310} s={0.95} tudung shirt="#F07BA8" />
      <Person x={200} s={0.75} shirt="#8CCB7A" />
      {/* khatam bar */}
      <g transform="translate(190 70)">
        <rect x={-130} y={-20} width={260} height={40} rx={20} fill="white" stroke={INK} strokeWidth={6} />
        <rect x={-123} y={-13} width={246 * p} height={26} rx={13} fill={GREEN} />
        {T(0, 48, 20, 'TARGET KHATAM')}
      </g>
    </svg>
  );
};
