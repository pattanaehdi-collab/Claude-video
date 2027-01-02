import React from 'react';
import {Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from '../fonts';
import {INK} from './theme';
import type {VisualCtx} from './visuals';
import {
  BloodOrange,
  CleanFloor,
  CollagenPowder,
  EmojiIcon,
  Fish,
  IngredientBadge,
  MirrorLines,
  MoistFace,
  PeptideChain,
  Pomegranate,
  PrayingMan,
  Raspberry,
  Scaled,
  TearCalendar,
  ThinSkin,
  WomanFace,
  popAt,
  wordAt,
} from './icons';
import {BellyFat, CantSleep, ManBoobs, NumbLeg, SaggyArm, ThighFat} from './icons-men';
import {AcneFace, BloatedBelly, GutBacteria, SlowGut, StomachAcid, TightShirt} from './icons-gut';
import {Brain, FlexArm} from './icons-brain';
import {CouchMan, TiredMan, ZincTank} from './icons-energy';
import {BlueLightShield, Blueberries, BlurChart, Goji, HappyEye, LuteinFromFood, MaculaEye, Marigold, PromoBottles, ScreenTime, ThickGlasses, VegBowl, VitaminC} from './icons-lutein';
import {CalmHusband, CortisolGauge, DoubleChin, HormoneSeesaw, NutsGreensPlates} from './icons-nhf';
import {CalciumRoute, D3K2Bottle, D3K2Team, DateNight, OfficeNoSun, StudyBars, Sunbathe, VitDFood, VitDLow, WifeBrag} from './icons-d3k2';
import {AlumCrystal, CrowdStink, DarkArmpit, DryTimer, HardToFind, PromoBottles as GsPromo, RollOnArmpit, RollOnNo, StinkyArmpit, SweatyMan, OfficeRock, RockArmpit, SettleTick, ShirtMan, SprayZone, SweatBacteria, TeeOn} from './icons-gosmell';
import {Balloon, BlackSeeds, ClearFocus, EnergyGauge, HamsterPhone, IngredientsHunt, PricyTag, ResinYuck, SaleTimer, SickMan, SleepWake, YummyGummy} from './icons-shilajit4';
import {AircondSweat, CoupleBored, GrandpaResin, MorningSad, StinkGoat, TestoLow, ThinBeard} from './icons-shilajit5';
import {BrokenInsulin, InsulinLock, MgTile, NoSugar, RelaxHead, Scientist, SleepyCraving, StressVsSugar, StuckScale, TiredPancreas, Walker} from './icons-kortisol';
import {ComfyWalk, DayTag, FreshBreath, HappyGut, LightBelly, MonthCalendar, YogurtTempe} from './icons-drgut';
import {CollagenDrop, CollagenHelix, SoupFishSkin} from './icons-pentakendur';
import {BloodCells, BumperDrop, BustDrop, CalledKak, HormoneStorm, MoodUpDown, NenekFeel, NutrientTiles, PalePeriod, PeriodIron, PillBottles, PillMagic, PillNoLift, PopiaSkin, SleptStillTired, TiredDay, VeggieNine, VitBottle, VitTile, Nutrien14} from './icons-pwomen';
import {MenPerks, MenTiles, MorningPeak, SignalBars, SteakOyster, LongBalloon, YoungSalute} from './icons-pmen';
import {EyeDoctor, EyeSection, FloaterSky, Hourglass, JellyEyeBalloon, NutriNotCure} from './icons-floaters';
import {HeartStill, LoveBalance, LoveBrain, NotCrazy, NutriLow, SofaTired} from './icons-pgeram';
import {EyeFeed, GlassesNutri, JuzukHeavy, Mushaf, MushafClose, NoLuteinBody, SoreEye, SubuhRead, Tadarus} from './icons-lquran';
import {BDissolve, BDrain, BTiles, BigPill, Bersalam, JemaahSemut, KakiTunggu, LemonKkm, NerveWire, StokKering, TerusBangun, TvSemutStool} from './icons-bsolat';
import {BeardBird, HairyKaripap, SmoothCalf, BuyThree, HanaCta, HanaTube, IngredientBadges, KaktusPair, RoseScent, ShaveIrritation, ShaverOuch, SlowGrow, SmoothPair, SurfaceCut, ThreeSteps} from './icons-hfemme';
import {AshwagandhaPlant, CalmSleeper, CoupleHug, JunkFood, ShilajitRock, SleeplessClock, MoodSwing, Stopwatch, StressHead, WeakLift} from './icons-shilajit';
import {BlurCenter, ConeRod, Eye, EyeTwitch, Floaters, PainLines} from './icons-eye';
import {DrinkingMan, Liver} from './icons-liver';
import {Clock, FingertipMassage, Hearts, NoResidue, OilyHair, PhoneChat, ScalpSebum, SprayDemo} from './icons-hair';

/*
 * Hand-drawn style SVG illustrations (thick ink outline + soft hard shadow), animated in sync
 * with the line being spoken. Used via visual: {type: 'illustration', name: ...}.
 */

const SKIN = '#F2C49B';
const SKIN_SHADE = '#E2A97C';
const HAIR = '#2B211D';
const SHIRT = '#3B6FE0';
const SHADOW = 'drop-shadow(12px 14px 0 rgba(28,26,43,0.16))';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const useT = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {frame, fps, ms: (frame / fps) * 1000};
};

const pop = (frame: number, fps: number, delayMs = 0) =>
  spring({frame: frame - Math.round((delayMs / 1000) * fps), fps, config: {damping: 11, stiffness: 170}});

/* ───────────── Rajah: shocked man + comb full of fallen hair ───────────── */

const ShockedMan: React.FC<{frame: number}> = ({frame}) => {
  const shake = Math.sin(frame * 1.9) * 3;
  return (
    <svg width={330} height={380} viewBox="0 0 300 345" style={{overflow: 'visible', transform: `translateX(${shake}px)`}}>
      {/* shirt + shoulders */}
      <path d="M30 345 Q30 262 150 252 Q270 262 270 345 Z" fill={SHIRT} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M118 256 L150 292 L182 256" fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {/* neck */}
      <rect x={124} y={215} width={52} height={50} fill={SKIN_SHADE} stroke={INK} strokeWidth={8} />
      {/* ears */}
      <ellipse cx={58} cy={150} rx={18} ry={26} fill={SKIN} stroke={INK} strokeWidth={8} />
      <ellipse cx={242} cy={150} rx={18} ry={26} fill={SKIN} stroke={INK} strokeWidth={8} />
      {/* head */}
      <ellipse cx={150} cy={140} rx={92} ry={102} fill={SKIN} stroke={INK} strokeWidth={8} />
      {/* short hair */}
      <path
        d="M58 128 Q52 44 150 36 Q248 44 242 128 Q228 92 196 86 Q170 100 150 84 Q128 100 104 86 Q72 92 58 128 Z"
        fill={HAIR}
        stroke={INK}
        strokeWidth={8}
        strokeLinejoin="round"
      />
      {/* raised eyebrows */}
      <path d="M92 102 Q112 86 132 98" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M168 98 Q188 86 208 102" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      {/* wide eyes */}
      <circle cx={112} cy={132} r={23} fill="white" stroke={INK} strokeWidth={7} />
      <circle cx={188} cy={132} r={23} fill="white" stroke={INK} strokeWidth={7} />
      <circle cx={112} cy={134} r={8} fill={INK} />
      <circle cx={188} cy={134} r={8} fill={INK} />
      {/* open mouth */}
      <ellipse cx={150} cy={196} rx={22} ry={28} fill="#5B1F22" stroke={INK} strokeWidth={7} />
      <ellipse cx={150} cy={212} rx={13} ry={8} fill="#E36D73" />
      {/* sweat drop */}
      <path d="M236 70 Q248 92 236 100 Q224 92 236 70 Z" fill="#7CC8F2" stroke={INK} strokeWidth={5} />
    </svg>
  );
};

const Comb: React.FC<{hairP: number}> = ({hairP}) => {
  const teeth = Array.from({length: 15});
  // fallen hairs tangled in the teeth, drawn on as hairP goes 0 -> 1
  const strands = Array.from({length: 22}).map((_, i) => {
    const x = 34 + (i * 212) / 21 + (random(`hx${i}`) - 0.5) * 8;
    const len = 90 + random(`hl${i}`) * 110;
    const sway = (random(`hs${i}`) - 0.5) * 70;
    return {d: `M${x} 70 C ${x + sway} ${70 + len * 0.35}, ${x - sway} ${70 + len * 0.7}, ${x + sway * 0.6} ${70 + len}`, delay: random(`hd${i}`) * 0.5};
  });
  return (
    <svg width={300} height={360} viewBox="0 0 280 340" style={{overflow: 'visible'}}>
      {strands.map((s, i) => {
        const p = interpolate(hairP, [s.delay, s.delay + 0.5], [0, 1], clamp);
        return (
          <path key={i} d={s.d} fill="none" stroke={HAIR} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
        );
      })}
      {teeth.map((_, i) => (
        <rect key={i} x={26 + i * 15.5} y={58} width={9} height={78} rx={4} fill="#F0A94A" stroke={INK} strokeWidth={5} />
      ))}
      <rect x={14} y={14} width={252} height={58} rx={22} fill="#F0A94A" stroke={INK} strokeWidth={8} />
      <rect x={34} y={28} width={120} height={10} rx={5} fill="rgba(255,255,255,0.55)" />
    </svg>
  );
};

const CombShock: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps, ms} = useT();
  const combP = pop(frame, fps);
  const manP = pop(frame, fps, ctx.spokenStartMs + 250);
  const span = Math.max(600, ctx.spokenEndMs - ctx.spokenStartMs);
  const hairP = interpolate(ms, [ctx.spokenStartMs, ctx.spokenStartMs + span * 0.8], [0, 1], clamp);
  const bangP = pop(frame, fps, ctx.spokenStartMs + 500);
  return (
    <div style={{position: 'relative', display: 'flex', alignItems: 'flex-end', gap: 10, filter: SHADOW}}>
      <div style={{transform: `scale(${combP}) rotate(-14deg)`, transformOrigin: '50% 20%'}}>
        <Comb hairP={hairP} />
      </div>
      <div style={{transform: `scale(${manP})`, transformOrigin: '50% 100%', position: 'relative'}}>
        <ShockedMan frame={frame} />
        <div
          style={{
            position: 'absolute',
            right: -30,
            top: -40,
            fontFamily,
            fontWeight: 900,
            fontSize: 110,
            color: '#E5362F',
            WebkitTextStroke: `8px ${INK}`,
            paintOrder: 'stroke fill',
            transform: `scale(${bangP}) rotate(12deg)`,
          }}
        >
          !!
        </div>
      </div>
    </div>
  );
};

/* ───────────── Rajah: hair on top of the head getting thinner ───────────── */

const ThinningHead: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps, ms} = useT();
  const p0 = pop(frame, fps);
  const span = Math.max(600, ctx.spokenEndMs - ctx.spokenStartMs);
  // 0 = full hair, 1 = thin crown
  const thin = interpolate(ms, [ctx.spokenStartMs + span * 0.2, ctx.spokenStartMs + span * 0.95], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  // strands on the crown, in rows; the ones nearest the centre-top disappear first
  const strands: {x: number; y: number; r: number; th: number}[] = [];
  for (let row = 0; row < 6; row++) {
    const y = 60 + row * 13;
    // half-width of the head ellipse (cx 150, cy 148, rx 92, ry 104) at this height, inset
    const half = 92 * Math.sqrt(Math.max(0, 1 - ((y - 148) / 104) ** 2)) - 18;
    const count = 7 + row * 2;
    for (let k = 0; k < count; k++) {
      const x = 150 - half + (2 * half * k) / (count - 1);
      const centre = Math.abs(x - 150) / (half + 1); // 0 at middle
      const th = 0.15 + centre * 0.7 + row * 0.03 + random(`t${row}-${k}`) * 0.18;
      strands.push({x, y, r: (x - 150) * 0.12, th});
    }
  }
  const scalpShine = interpolate(thin, [0.4, 1], [0, 1], clamp);
  return (
    <div style={{transform: `scale(${p0})`, filter: SHADOW}}>
      <svg width={420} height={470} viewBox="0 0 300 335" style={{overflow: 'visible'}}>
        <path d="M40 335 Q40 268 150 258 Q260 268 260 335 Z" fill={SHIRT} stroke={INK} strokeWidth={8} />
        <rect x={124} y={222} width={52} height={46} fill={SKIN_SHADE} stroke={INK} strokeWidth={8} />
        <ellipse cx={58} cy={160} rx={17} ry={25} fill={SKIN} stroke={INK} strokeWidth={8} />
        <ellipse cx={242} cy={160} rx={17} ry={25} fill={SKIN} stroke={INK} strokeWidth={8} />
        <ellipse cx={150} cy={148} rx={92} ry={104} fill={SKIN} stroke={INK} strokeWidth={8} />
        {/* side hair stays */}
        <path d="M60 150 Q56 104 76 80 L86 132 Z" fill={HAIR} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M240 150 Q244 104 224 80 L214 132 Z" fill={HAIR} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {/* scalp shine shows as hair goes */}
        <ellipse cx={132} cy={86} rx={26} ry={12} fill="white" opacity={0.7 * scalpShine} transform="rotate(-18 132 86)" />
        {/* crown strands */}
        {strands.map((s, i) => {
          const o = interpolate(thin, [s.th - 0.12, s.th], [1, 0], clamp);
          if (o <= 0) return null;
          return (
            <path
              key={i}
              d={`M${s.x} ${s.y + 14} Q ${s.x + s.r * 0.5 - 4} ${s.y + 4}, ${s.x + s.r * 0.9 - 2} ${s.y - 8}`}
              stroke={HAIR}
              strokeWidth={7}
              strokeLinecap="round"
              fill="none"
              opacity={o}
            />
          );
        })}
        {/* worried face */}
        <path d="M96 128 Q114 118 132 126" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <path d="M168 126 Q186 118 204 128" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <ellipse cx={114} cy={152} rx={10} ry={13} fill={INK} />
        <ellipse cx={186} cy={152} rx={10} ry={13} fill={INK} />
        <circle cx={117} cy={146} r={3.5} fill="white" />
        <circle cx={189} cy={146} r={3.5} fill="white" />
        <path d="M124 206 Q150 192 176 206" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      </svg>
    </div>
  );
};

/* ───────────── Rajah: brittle hair snapping under a magnifier ───────────── */

const BrittleHair: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps, ms} = useT();
  const p0 = pop(frame, fps);
  const span = Math.max(600, ctx.spokenEndMs - ctx.spokenStartMs);
  const snapAt = ctx.spokenStartMs + span * 0.55;
  const fall = interpolate(ms, [snapAt, snapAt + 1400], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
  const crack = interpolate(ms, [snapAt - 500, snapAt], [0, 1], clamp);
  const strandsX = [120, 180, 240];
  const wave = (x: number, y0: number, y1: number) =>
    `M${x} ${y0} C ${x - 22} ${y0 + (y1 - y0) * 0.33}, ${x + 22} ${y0 + (y1 - y0) * 0.66}, ${x} ${y1}`;
  return (
    <div style={{transform: `scale(${p0})`, filter: SHADOW}}>
      <svg width={460} height={500} viewBox="0 0 360 390" style={{overflow: 'visible'}}>
        <defs>
          <clipPath id="lens">
            <circle cx={180} cy={170} r={150} />
          </clipPath>
        </defs>
        {/* handle */}
        <rect x={262} y={272} width={44} height={120} rx={18} fill="#8A5A3B" stroke={INK} strokeWidth={8} transform="rotate(-40 284 332)" />
        {/* lens */}
        <circle cx={180} cy={170} r={150} fill="#FFF8EA" />
        <g clipPath="url(#lens)">
          {strandsX.map((x, i) =>
            i === 1 ? (
              <g key={i}>
                {/* top half stays */}
                <path d={wave(x, 0, 170)} stroke="#4A382F" strokeWidth={18} strokeLinecap="round" fill="none" />
                {/* bottom half breaks off and falls */}
                <g transform={`translate(${fall * 30} ${fall * 140}) rotate(${fall * 28} ${x} 180)`}>
                  <path d={wave(x, 180, 360)} stroke="#4A382F" strokeWidth={18} strokeLinecap="round" fill="none" />
                </g>
                {/* snap burst */}
                {[0, 1, 2, 3, 4, 5].map((k) => {
                  const a = (k / 6) * Math.PI * 2;
                  const b = interpolate(fall, [0, 0.15, 0.5], [0, 1, 0], clamp);
                  return (
                    <line key={`b${k}`} x1={x + Math.cos(a) * 24} y1={178 + Math.sin(a) * 24} x2={x + Math.cos(a) * (24 + 30 * b)} y2={178 + Math.sin(a) * (24 + 30 * b)} stroke="#E5362F" strokeWidth={6} strokeLinecap="round" opacity={b} />
                  );
                })}
                {/* crack lines */}
                <path d={`M${x - 14} 168 L${x + 4} 176 L${x - 6} 182 L${x + 14} 190`} stroke="#E5362F" strokeWidth={5} fill="none" opacity={crack} />
                {/* flakes */}
                {[0, 1, 2, 3].map((k) => (
                  <rect
                    key={k}
                    x={x - 10 + k * 7}
                    y={176}
                    width={6}
                    height={6}
                    fill="#6B5244"
                    transform={`translate(${(k - 1.5) * 30 * fall} ${fall * (120 + k * 30)})`}
                    opacity={fall > 0 ? 1 - fall * 0.6 : 0}
                  />
                ))}
              </g>
            ) : (
              <g key={i}>
                <path d={wave(x, 0, 290)} stroke="#4A382F" strokeWidth={18} strokeLinecap="round" fill="none" />
                {/* split, frayed ends */}
                <path d={`M${x} 288 L${x - 18} 336 M${x} 288 L${x + 4} 344 M${x} 288 L${x + 20} 330`} stroke="#4A382F" strokeWidth={7} strokeLinecap="round" />
              </g>
            ),
          )}
          {/* dull highlight on strands */}
          {strandsX.map((x, i) => (
            <path key={`h${i}`} d={wave(x - 4, 10, 120)} stroke="rgba(255,255,255,0.25)" strokeWidth={4} fill="none" />
          ))}
        </g>
        <circle cx={180} cy={170} r={150} fill="none" stroke={INK} strokeWidth={12} />
        <path d="M84 96 Q110 56 158 44" stroke="white" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.8} />
      </svg>
    </div>
  );
};

/* ───────────── Rajah: 4-week calendar, current week ticks off ───────────── */

const GREEN = '#22B45A';
const ORANGE = '#FF8A1F';
const RED = '#E5362F';

const WeekCalendar: React.FC<{week: number; ctx: VisualCtx}> = ({week, ctx}) => {
  const {frame, fps, ms} = useT();
  const cardP = pop(frame, fps);
  const span = Math.max(600, ctx.spokenEndMs - ctx.spokenStartMs);
  const tickP = interpolate(ms, [ctx.spokenStartMs + span * 0.35, ctx.spokenStartMs + span * 0.6], [0, 1], clamp);
  const pulse = 1 + Math.sin(frame / 5) * 0.035;
  const tiles = [1, 2, 3, 4];
  return (
    <div style={{filter: SHADOW, transform: `scale(${cardP}) rotate(-2deg)`}}>
      <svg width={620} height={440} viewBox="0 0 620 440" style={{overflow: 'visible'}}>
        <rect x={10} y={30} width={600} height={400} rx={36} fill="white" stroke={INK} strokeWidth={9} />
        <path d="M10 66 Q10 30 46 30 L574 30 Q610 30 610 66 L610 130 L10 130 Z" fill={RED} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        {[150, 310, 470].map((x) => (
          <rect key={x} x={x - 12} y={4} width={24} height={60} rx={12} fill="#CFCFD8" stroke={INK} strokeWidth={7} />
        ))}
        <text x={310} y={104} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={54} fill="white" letterSpacing={6}>
          MINGGU
        </text>
        {tiles.map((n, i) => {
          const x = 40 + i * 140;
          const done = n < week;
          const cur = n === week;
          const fill = done ? GREEN : cur ? ORANGE : '#ECEAF2';
          const sc = cur ? pulse : 1;
          const cx = x + 60;
          const cy = 280;
          return (
            <g key={n} transform={`translate(${cx} ${cy}) scale(${sc}) translate(${-cx} ${-cy})`}>
              <rect x={x} y={200} width={120} height={160} rx={22} fill={fill} stroke={INK} strokeWidth={8} />
              <text
                x={cx}
                y={300}
                textAnchor="middle"
                fontFamily={fontFamily}
                fontWeight={900}
                fontSize={84}
                fill={done || cur ? 'white' : '#A9A6B8'}
                stroke={done || cur ? INK : 'none'}
                strokeWidth={6}
                paintOrder="stroke fill"
                opacity={done ? 0.3 : 1 - tickP * 0.7}
              >
                {n}
              </text>
              {done || cur ? (
                <path
                  d={`M${x + 22} ${282} L${x + 52} ${318} L${x + 104} ${236}`}
                  fill="none"
                  stroke="white"
                  strokeWidth={16}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={done ? 0 : 1 - tickP}
                  style={{filter: 'drop-shadow(3px 3px 0 rgba(28,26,43,0.55))'}}
                />
              ) : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/* ───────────── Rajah: creaky knee ("krat krup") ───────────── */

const SoundWord: React.FC<{text: string; p: number; x: number; y: number; rot: number; color: string}> = ({text, p, x, y, rot, color}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      fontFamily,
      fontWeight: 900,
      fontSize: 92,
      color,
      WebkitTextStroke: `9px ${INK}`,
      paintOrder: 'stroke fill',
      transform: `scale(${p}) rotate(${rot}deg)`,
      opacity: Math.min(1, p * 2),
      whiteSpace: 'nowrap',
    }}
  >
    {text}
  </div>
);

const CreakyKnee: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps, ms} = useT();
  const legP = pop(frame, fps);
  const span = Math.max(600, ctx.spokenEndMs - ctx.spokenStartMs);
  const k1 = ctx.spokenStartMs + span * 0.6;
  const k2 = ctx.spokenStartMs + span * 0.8;
  const p1 = pop(frame, fps, k1);
  const p2 = pop(frame, fps, k2);
  const hit = (at: number) => Math.max(0, 1 - Math.abs(ms - at) / 260);
  const jolt = (hit(k1) + hit(k2)) * Math.sin(frame * 2.3) * 7;
  const glow = interpolate(ms, [k1 - 400, k1], [0, 1], clamp) * (0.75 + Math.sin(frame / 3) * 0.25);
  // thick outlined "tube" limb: ink stroke under a coloured stroke
  const limb = (d: string, color: string, w: number) => (
    <>
      <path d={d} stroke={INK} strokeWidth={w + 16} strokeLinecap="round" fill="none" />
      <path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" fill="none" />
    </>
  );
  return (
    <div style={{position: 'relative', width: 600, height: 470, transform: `scale(${legP}) translateX(${jolt}px)`}}>
      <svg width={600} height={470} viewBox="0 0 600 470" style={{overflow: 'visible', filter: SHADOW}}>
        {/* shin + foot */}
        {limb('M300 210 L250 390', SKIN, 78)}
        <path d="M206 372 Q200 436 262 440 L352 440 Q378 438 372 412 Q366 392 330 386 L292 372 Z" fill="#7A5236" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        {/* thigh (trousers) */}
        {limb('M90 130 L300 210', '#5B6B8C', 96)}
        {/* knee cap */}
        <circle cx={300} cy={212} r={46} fill={SKIN} stroke={INK} strokeWidth={8} />
        {/* pain glow + crack lines */}
        <circle cx={300} cy={212} r={58 + glow * 16} fill={RED} opacity={0.28 * glow} />
        <path d="M282 196 L298 214 L288 226 L306 240" stroke={RED} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={glow} />
        {[-60, -20, 20, 60, 100].map((a, i) => {
          const r1 = 70;
          const r2 = 100 + glow * 12;
          const rad = (a * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={300 + Math.cos(rad) * r1}
              y1={212 + Math.sin(rad) * r1 - 0}
              x2={300 + Math.cos(rad) * r2}
              y2={212 + Math.sin(rad) * r2}
              stroke={INK}
              strokeWidth={8}
              strokeLinecap="round"
              opacity={glow}
            />
          );
        })}
      </svg>
      <SoundWord text="KRAT!" p={p1} x={360} y={60} rot={10} color="#FFD23F" />
      <SoundWord text="KRUP!" p={p2} x={380} y={250} rot={-8} color={RED} />
    </div>
  );
};

/* ───────────── Combined scenes (main drawing + side icon) ───────────── */

const Row: React.FC<{children: React.ReactNode; gap?: number}> = ({children, gap = 24}) => (
  <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap}}>{children}</div>
);

/** Old couple + collagen powder (pops in on "kolagen"). */
const EldersCollagen: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  const span = Math.max(600, ctx.spokenEndMs - ctx.spokenStartMs);
  return (
    <Row gap={10}>
      <EmojiIcon e="👵" size={170} p={pop(frame, fps, ctx.spokenStartMs)} />
      <EmojiIcon e="👴" size={170} p={pop(frame, fps, ctx.spokenStartMs + span * 0.15)} />
      <div style={{filter: SHADOW, transform: `scale(${popAt(frame, fps, wordAt(ctx, 'KOLAGEN', 0.6) - 120)})`}}>
        <CollagenPowder size={270} />
      </div>
    </Row>
  );
};

/** Week calendar (scaled down) + a side icon that pops in on a keyword. */
const WeekWith: React.FC<{week: number; ctx: VisualCtx; side: (ms: number, frame: number, fps: number) => React.ReactNode; sideAtMs: number}> = ({
  week,
  ctx,
  side,
  sideAtMs,
}) => {
  const {frame, fps, ms} = useT();
  const sideP = popAt(frame, fps, sideAtMs);
  return (
    <Row gap={10}>
      <Scaled w={620} h={440} s={0.74}>
        <WeekCalendar week={week} ctx={ctx} />
      </Scaled>
      <div style={{filter: SHADOW, transform: `scale(${sideP})`}}>{side(ms, frame, fps)}</div>
    </Row>
  );
};

const CreakyKneeSkin: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps, ms} = useT();
  const at = wordAt(ctx, 'KULIT', 0.3);
  const p = interpolate(ms, [at, at + 1100], [0, 1], clamp);
  return (
    <Row gap={0}>
      <div style={{filter: SHADOW, transform: `scale(${popAt(frame, fps, at - 150)})`}}>
        <ThinSkin p={p} size={290} />
      </div>
      <Scaled w={600} h={470} s={0.78}>
        <CreakyKnee ctx={ctx} />
      </Scaled>
    </Row>
  );
};

/** Blood orange, pomegranate, fish (900MG), raspberry, each popping in as it is named. */
const Ingredients: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  const items: [React.ReactNode, number][] = [
    [<BloodOrange key="o" size={192} />, wordAt(ctx, 'BLOOD', 0.05)],
    [<Pomegranate key="p" size={192} />, wordAt(ctx, 'DELIMA', 0.3)],
    [<Fish key="f" size={192} badge="900MG" />, wordAt(ctx, '900MG', 0.5)],
    [<Raspberry key="r" size={192} />, wordAt(ctx, 'RASBERI', 0.9)],
  ];
  return (
    <Row gap={18}>
      {items.map(([node, at], i) => (
        <div key={i} style={{filter: SHADOW, transform: `scale(${popAt(frame, fps, at - 120)}) translateY(${i % 2 ? 26 : -10}px)`}}>
          {node}
        </div>
      ))}
    </Row>
  );
};

/** Man praying (pops in on "solat") + walking emoji (on "jalan"). */
const SolatWalk: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  return (
    <Row gap={40}>
      <div style={{filter: SHADOW, transform: `scale(${popAt(frame, fps, wordAt(ctx, 'SOLAT', 0.1) - 150)})`}}>
        <PrayingMan size={270} />
      </div>
      <EmojiIcon e="🚶" size={240} p={popAt(frame, fps, wordAt(ctx, 'JALAN', 0.45) - 120)} />
    </Row>
  );
};

/** Woman smiling in a mirror; crow's feet draw in on "garis halus". */
const SmileLines: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps, ms} = useT();
  const at = wordAt(ctx, 'GARIS', 0.3);
  const lines = interpolate(ms, [at, at + 1300], [0, 1], clamp);
  return (
    <div style={{filter: SHADOW, transform: `scale(${pop(frame, fps)})`}}>
      <MirrorLines lines={lines} size={450} />
    </div>
  );
};

/** Face sagging with red down arrows on "kendur". */
const SaggingFace: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps, ms} = useT();
  const at = wordAt(ctx, 'KENDUR', 0.4);
  const sag = interpolate(ms, [at - 300, at + 700], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const arrowY = sag * 26;
  return (
    <div style={{position: 'relative', filter: SHADOW, transform: `scale(${pop(frame, fps)})`}}>
      <WomanFace sag={sag} lines={0.25} size={440} />
      {[-1, 1].map((d) => (
        <svg key={d} width={70} height={130} viewBox="0 0 70 130" style={{position: 'absolute', left: 220 + d * 250 - 35, top: 190 + arrowY, opacity: sag}}>
          <path d="M35 8 L35 100 M12 78 L35 104 L58 78" stroke="#E5362F" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      ))}
    </div>
  );
};

const Peptides: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {ms} = useT();
  const a = wordAt(ctx, 'PEPTIDE', 0.05);
  const b = wordAt(ctx, 'AMINO', 0.45);
  const p = interpolate(ms, [a, b + 400], [0, 1], clamp);
  return (
    <div style={{filter: SHADOW}}>
      <PeptideChain p={p} size={760} />
    </div>
  );
};

const ThreeIngredients: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  const kinds = ['retinol', 'peptide', 'bakuchiol'] as const;
  const words = ['RETINOL', 'PEPTIDE', 'BAKUCHIOL'];
  return (
    <Row gap={14}>
      {kinds.map((k, i) => (
        <div key={k} style={{filter: SHADOW, transform: `scale(${popAt(frame, fps, wordAt(ctx, words[i], 0.5 + i * 0.15) - 120)}) translateY(${i === 1 ? 30 : 0}px)`}}>
          <IngredientBadge kind={k} size={250} />
        </div>
      ))}
    </Row>
  );
};

/* ───── dry shampoo scenes ───── */

const OilyHairScene: React.FC<{ctx: VisualCtx}> = () => {
  const {frame, fps} = useT();
  return (
    <div style={{filter: SHADOW, transform: `scale(${pop(frame, fps)}) rotate(-2deg)`}}>
      <OilyHair size={460} />
    </div>
  );
};

const SebumScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps, ms} = useT();
  const at = wordAt(ctx, 'MINYAK', 0.3);
  return (
    <div style={{filter: SHADOW, transform: `scale(${pop(frame, fps)})`}}>
      <ScalpSebum p={interpolate(ms, [at - 200, at + 2200], [0, 1], clamp)} size={520} />
    </div>
  );
};

const TudungTired: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  return (
    <Row gap={10}>
      <div style={{filter: SHADOW, transform: `scale(${pop(frame, fps)})`}}>
        <WomanFace mood="tired" size={360} />
      </div>
      <div style={{filter: SHADOW, transform: `scale(${popAt(frame, fps, wordAt(ctx, 'SEHARIAN', 0.25) - 120)}) rotate(8deg)`}}>
        <Clock size={210} />
      </div>
    </Row>
  );
};

const PhoneInvite: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  return (
    <div style={{filter: SHADOW, transform: `scale(${pop(frame, fps)}) rotate(-4deg)`}}>
      <PhoneChat size={300} p1={popAt(frame, fps, wordAt(ctx, 'KAWAN', 0.35) - 100)} p2={popAt(frame, fps, wordAt(ctx, 'SEMPAT', 0.75) - 100)} />
    </div>
  );
};

const ShyFace: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  return (
    <Row gap={0}>
      <div style={{filter: SHADOW, transform: `scale(${pop(frame, fps)})`}}>
        <WomanFace mood="shy" size={390} />
      </div>
      <div style={{opacity: popAt(frame, fps, wordAt(ctx, 'SEGAN', 0.4) - 150)}}>
        <Hearts size={150} />
      </div>
    </Row>
  );
};

const SprayScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps, ms} = useT();
  const sembur = wordAt(ctx, 'SEMBUR', 0.3);
  const thirty = wordAt(ctx, '30', 0.7);
  const shake = interpolate(ms, [sembur - 250, sembur], [1, 0], clamp);
  const spray = interpolate(ms, [sembur, sembur + 200], [0, 1], clamp);
  return (
    <div style={{filter: SHADOW, transform: `scale(${pop(frame, fps)})`}}>
      <SprayDemo shake={shake} spray={spray} label={popAt(frame, fps, thirty - 120)} size={700} />
    </div>
  );
};

const MassageScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps, ms} = useT();
  const at = wordAt(ctx, 'URUT', 0.2);
  return (
    <div style={{filter: SHADOW, transform: `scale(${pop(frame, fps)})`}}>
      <FingertipMassage p={interpolate(ms, [at - 200, at + 200], [0, 1], clamp)} size={470} />
    </div>
  );
};

const NoResidueScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps, ms} = useT();
  const tak = wordAt(ctx, 'TAK', 0.4);
  const putih = wordAt(ctx, 'PUTIH', 0.85);
  return (
    <div style={{filter: SHADOW, transform: `scale(${pop(frame, fps)})`}}>
      <NoResidue fade={interpolate(ms, [tak - 300, putih - 150], [0, 1], clamp)} tick={popAt(frame, fps, putih - 100)} size={470} />
    </div>
  );
};

const MonthTear: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  const t1 = Math.max(ctx.durMs * 0.22, 200);
  const t2 = Math.max(ctx.durMs * 0.5, t1 + 380);
  return (
    <div style={{filter: SHADOW, transform: `scale(${pop(frame, fps)}) rotate(-3deg)`}}>
      <TearCalendar tears={[t1, t2]} size={380} />
    </div>
  );
};

/* ───── eye (lutein) scenes ───── */

const EyeFloaters: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps, ms} = useT();
  const at = wordAt(ctx, 'FLOATERS', 0.2);
  return (
    <div style={{position: 'relative', width: 560, height: 420, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{filter: SHADOW, transform: `scale(${pop(frame, fps)})`}}>
        <Eye size={440} look={Math.sin(ms / 700) * 22} />
      </div>
      <Floaters w={560} h={420} o={interpolate(ms, [at - 200, at + 500], [0, 1], clamp)} />
    </div>
  );
};

const EyeScreen: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps, ms} = useT();
  const kering = wordAt(ctx, 'KERING', 0.2);
  const merah = wordAt(ctx, 'MERAH', 0.4);
  return (
    <Row gap={6}>
      <div style={{filter: SHADOW, transform: `scale(${pop(frame, fps)})`}}>
        <Eye
          size={360}
          squint={interpolate(ms, [kering, kering + 600], [0, 0.35], clamp)}
          red={interpolate(ms, [merah - 200, merah + 300], [0, 1], clamp)}
          dry={ms > kering}
        />
      </div>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4}}>
        <EmojiIcon e="📱" size={120} p={popAt(frame, fps, wordAt(ctx, 'PHONE', 0.6) - 100)} />
        <EmojiIcon e="💻" size={120} p={popAt(frame, fps, wordAt(ctx, 'LAPTOP', 0.7) - 100)} />
      </div>
    </Row>
  );
};

const EyeGlare: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps, ms} = useT();
  const pedih = wordAt(ctx, 'PEDIH', 0.2);
  const cahaya = wordAt(ctx, 'CAHAYA', 0.35);
  const sq = interpolate(ms, [pedih - 150, pedih + 350], [0, 0.85], clamp);
  return (
    <Row gap={0}>
      <div style={{transform: `scale(${popAt(frame, fps, cahaya - 150)}) rotate(${frame * 0.8}deg)`}}>
        <EmojiIcon e="☀️" size={170} p={1} />
      </div>
      <div style={{filter: SHADOW, transform: `scale(${pop(frame, fps)})`}}>
        <Eye size={340} squint={sq} red={sq * 0.6} />
      </div>
      <PainLines p={sq} />
    </Row>
  );
};

const BlurScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps, ms} = useT();
  const at = wordAt(ctx, 'KABUR', 0.3);
  return (
    <div style={{filter: SHADOW, transform: `scale(${pop(frame, fps)}) rotate(-2deg)`}}>
      <BlurCenter blur={interpolate(ms, [at - 300, at + 900], [0, 1], clamp)} size={470} />
    </div>
  );
};

/* ───── men's health (shilajit) scenes ───── */

const Jiggly: React.FC<{children: React.ReactNode; rot?: number}> = ({children, rot = 0}) => {
  const {frame, fps} = useT();
  return <div style={{filter: SHADOW, transform: `scale(${pop(frame, fps)}) rotate(${rot}deg)`}}>{children}</div>;
};

/* ───── "ambil biotin / zinc / folic acid": problem on the left, labelled supplement bottle pops in ───── */

const SupplementBottle: React.FC<{label: string[]; color: string; size?: number}> = ({label, color, size = 420}) => (
  <svg width={size * 0.66} height={size} viewBox="0 0 200 304" style={{overflow: 'visible'}}>
    <rect x={22} y={70} width={156} height={226} rx={30} fill="#FFF8EE" stroke={INK} strokeWidth={7} />
    <rect x={36} y={8} width={128} height={62} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
    {[56, 76, 96, 116, 136].map((x) => (
      <path key={x} d={`M${x + 4} 20 L${x + 4} 58`} stroke={INK} strokeWidth={4} opacity={0.25} strokeLinecap="round" />
    ))}
    <rect x={22} y={124} width={156} height={124} fill={color} stroke={INK} strokeWidth={7} />
    {label.map((t, i) => (
      <text key={t} x={100} y={186 + (i - (label.length - 1) / 2) * 38 + 12} textAnchor="middle" fontFamily={fontFamily} fontWeight={900}
        fontSize={t.length > 6 ? 32 : 38} fill="#FFFFFF" stroke={INK} strokeWidth={1.5}>
        {t}
      </text>
    ))}
    <path d="M44 96 L44 112 M44 262 L44 278" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.9} />
  </svg>
);

const TakeSupplement: React.FC<{ctx: VisualCtx; kind: 'biotin' | 'zinc' | 'folic'}> = ({ctx, kind}) => {
  const {frame, fps, ms} = useT();
  const at = wordAt(ctx, 'AMBIL', 0.6);
  // the fitting icon first, then it shrinks away and the labelled bottle pops in on "ambil"
  const out = interpolate(ms, [at - 220, at], [1, 0], clamp);
  const bottle = popAt(frame, fps, at - 230);
  const wob = Math.sin(frame / 7) * 3;
  // the first icon plays its own animation out before "ambil"
  const early = {...ctx, spokenEndMs: Math.max(ctx.spokenStartMs + 700, at - 150)};
  const cfg = {
    biotin: {first: <ThinningHead ctx={early} />, s: 1.9, label: ['BIOTIN'], color: '#22B45A'},
    zinc: {first: <CombShock ctx={early} />, s: 1.32, label: ['ZINC'], color: '#3D7BE0'},
    folic: {first: <LongHair ctx={ctx} />, s: 1, label: ['FOLIC', 'ACID'], color: '#F28C28'},
  }[kind];
  return (
    <div style={{position: 'relative', width: 760, height: 760, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      {out > 0 ? (
        <div style={{position: 'absolute', transform: `scale(${cfg.s * out})`, opacity: out}}>{cfg.first}</div>
      ) : null}
      {bottle > 0.01 ? (
        <div style={{position: 'absolute', filter: SHADOW, transform: `scale(${bottle}) rotate(${wob}deg)`, transformOrigin: '50% 90%'}}>
          <SupplementBottle label={cfg.label} color={cfg.color} size={580} />
        </div>
      ) : null}
    </div>
  );
};

/** Long, shiny, healthy hair (front view), with sparkles popping on SIHAT / TEBAL / KUAT. */
const LongHair: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  const sway = Math.sin(frame / 10) * 6;
  const HAIR = '#3B2A20';
  const sparks: [number, number, number, string][] = [
    [70, 120, popAt(frame, fps, wordAt(ctx, 'SIHAT', 0.55) - 100), '#FFC83D'],
    [440, 200, popAt(frame, fps, wordAt(ctx, 'TEBAL', 0.75) - 100), '#FFC83D'],
    [90, 400, popAt(frame, fps, wordAt(ctx, 'KUAT', 0.92) - 100), '#FFC83D'],
  ];
  const star = (x: number, y: number, s: number, c: string, k: number) => (
    <path key={k} transform={`translate(${x} ${y}) scale(${s})`} d="M0 -34 Q6 -6 34 0 Q6 6 0 34 Q-6 6 -34 0 Q-6 -6 0 -34 Z" fill={c} stroke={INK} strokeWidth={5} />
  );
  return (
    <div style={{filter: SHADOW, transform: `scale(${pop(frame, fps)})`}}>
      <svg width={700} height={700} viewBox="0 0 500 500" style={{overflow: 'visible'}}>
        {/* hair behind the head, falling past the shoulders */}
        <path d={`M130 170 Q120 60 250 50 Q380 60 370 170 L${392 + sway} 420 Q${330 + sway} 450 300 420 L200 420 Q${170 + sway} 450 ${108 + sway} 420 Z`} fill={HAIR} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        {/* shoulders */}
        <path d="M110 500 Q120 400 250 395 Q380 400 390 500 Z" fill="#F4C542" stroke={INK} strokeWidth={8} />
        {/* neck + face */}
        <rect x={222} y={290} width={56} height={70} fill={SKIN} stroke={INK} strokeWidth={8} />
        <ellipse cx={250} cy={210} rx={92} ry={108} fill={SKIN} stroke={INK} strokeWidth={8} />
        {/* front hair strands over the shoulders */}
        <path d={`M160 150 Q150 260 ${150 + sway} 400 L${185 + sway} 405 Q190 270 200 160 Z`} fill={HAIR} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d={`M340 150 Q350 260 ${350 + sway} 400 L${315 + sway} 405 Q310 270 300 160 Z`} fill={HAIR} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {/* fringe */}
        <path d="M152 170 Q160 92 250 88 Q340 92 348 170 Q300 120 250 140 Q200 118 152 170 Z" fill={HAIR} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        {/* shine */}
        <path d="M195 110 Q230 96 268 102" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.8} />
        <path d={`M166 220 Q160 290 ${164 + sway} 360`} stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.6} />
        <path d={`M334 220 Q340 290 ${336 + sway} 360`} stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.6} />
        {/* face */}
        <circle cx={215} cy={210} r={9} fill={INK} />
        <circle cx={285} cy={210} r={9} fill={INK} />
        <path d="M218 255 Q250 282 282 255" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
        <circle cx={196} cy={245} r={12} fill="#F28C8C" opacity={0.5} />
        <circle cx={304} cy={245} r={12} fill="#F28C8C" opacity={0.5} />
        {sparks.map(([x, y, sp, c], i) => star(x, y, sp * (1 + Math.sin(frame / 5 + i) * 0.08), c, i))}
      </svg>
    </div>
  );
};

/* ───── gut (probiotic) scenes: drawn to fill the Style 1 box ───── */

const GutBacteriaScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  return (
    <Jiggly>
      <GutBacteria size={780} badP={popAt(frame, fps, wordAt(ctx, 'JAHAT', 0.4) - 150)} />
    </Jiggly>
  );
};

const AcneScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {ms} = useT();
  const at = wordAt(ctx, 'JERAWAT', 0.2);
  return (
    <Jiggly>
      <AcneFace size={760} p={interpolate(ms, [at - 200, at + 1600], [0, 1], clamp)} />
    </Jiggly>
  );
};

const LowProbioticScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {ms, frame, fps} = useT();
  const kurang = wordAt(ctx, 'KURANG', 0.1);
  const macam = wordAt(ctx, 'MACAM', 0.3);
  // good bugs vanish (one stays) and bad bugs swell while "kurang probiotik" is said
  const goodLeft = interpolate(ms, [kurang, kurang + 1400], [1, 0.2], clamp);
  const badP = interpolate(ms, [kurang, kurang + 1400], [1, 1.3], clamp);
  // then the gut shrinks into the top-left tile and the three results pop in, one per phrase
  const g = interpolate(ms, [macam, macam + 450], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const Q = 195;
  const tiles: [React.ReactNode, number, number, number][] = [
    [<SlowGut key="s" size={350} />, wordAt(ctx, 'PENCERNAAN', 0.55), Q, -Q],
    [<NoToilet key="t" />, wordAt(ctx, 'TANDAS', 0.75), -Q, Q],
    [<BloatedBelly key="b" size={330} />, wordAt(ctx, 'KEMBUNG', 0.92), Q, Q],
  ];
  return (
    <div style={{width: 780, height: 780, position: 'relative', filter: SHADOW, transform: `scale(${pop(frame, fps)})`}}>
      <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${-Q * g}px, ${-Q * g}px) scale(${1 - 0.52 * g})`}}>
        <GutBacteria size={780} goodLeft={goodLeft} badP={badP} />
      </div>
      {tiles.map(([node, at, x, y], i) => (
        <div key={i} style={{position: 'absolute', left: 390 + x - 180, top: 390 + y - 180, width: 360, height: 360, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${popAt(frame, fps, at - 150)})`}}>
          {node}
        </div>
      ))}
    </div>
  );
};

/** An emoji under a red "no" sign (e.g. toilet: susah nak ke tandas; glasses: stop pakai cermin mata). */
const NoSign: React.FC<{e: string; size?: number}> = ({e, size = 340}) => (
  <div style={{position: 'relative', width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <EmojiIcon e={e} size={size * 0.72} p={1} />
    <svg width={size} height={size} viewBox="0 0 340 340" style={{position: 'absolute', left: 0, top: 0}}>
      <circle cx={170} cy={170} r={140} fill="none" stroke="#E5362F" strokeWidth={22} opacity={0.9} />
      <path d="M71 71 L269 269" stroke="#E5362F" strokeWidth={22} strokeLinecap="round" opacity={0.9} />
    </svg>
  </div>
);
const NoToilet: React.FC = () => <NoSign e="🚽" />;

/** Big glasses; the red "no" sign pops in on STOP. */
const NoGlassesScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  const sign = popAt(frame, fps, wordAt(ctx, 'STOP', 0.1) + 120);
  return (
    <div style={{position: 'relative', width: 640, height: 640, display: 'flex', alignItems: 'center', justifyContent: 'center', filter: SHADOW}}>
      <Jiggly>
        <EmojiIcon e="👓" size={440} p={1} />
      </Jiggly>
      <svg width={640} height={640} viewBox="0 0 340 340" style={{position: 'absolute', left: 0, top: 0, transform: `scale(${sign})`}}>
        <circle cx={170} cy={170} r={140} fill="none" stroke="#E5362F" strokeWidth={22} opacity={0.9} />
        <path d="M71 71 L269 269" stroke="#E5362F" strokeWidth={22} strokeLinecap="round" opacity={0.9} />
      </svg>
    </div>
  );
};

/** Bloodshot eye: veins and sore pink rims grow in on "MAKIN TERUK". */
const RedEyeScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {ms} = useT();
  const at = wordAt(ctx, 'TERUK', 0.3);
  const red = interpolate(ms, [ctx.spokenStartMs, at], [0.35, 1], clamp);
  return (
    <Jiggly>
      <div style={{filter: SHADOW}}>
        <Eye size={680} squint={0.25 * red} red={red} dry={red > 0.7} bloodshot={red} />
      </div>
    </Jiggly>
  );
};

/** Tired man: battery drains as he says PENAT. */
const TiredManScene: React.FC<{ctx: VisualCtx; from: number; to: number; word: string}> = ({ctx, from, to, word}) => {
  const {ms} = useT();
  const at = wordAt(ctx, word, 0.5);
  return (
    <Jiggly>
      <div style={{filter: SHADOW}}>
        <TiredMan size={720} energy={interpolate(ms, [ctx.spokenStartMs, at], [from, to], clamp)} />
      </div>
    </Jiggly>
  );
};

const ZincEmptyScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {ms} = useT();
  const at = wordAt(ctx, 'KOSONG', 0.5);
  return (
    <Jiggly>
      <div style={{filter: SHADOW}}>
        <ZincTank size={700} level={interpolate(ms, [ctx.spokenStartMs, at], [0.85, 0], clamp)} />
      </div>
    </Jiggly>
  );
};

const CouchScene: React.FC = () => (
  <Jiggly>
    <div style={{filter: SHADOW}}>
      <CouchMan size={760} />
    </div>
  </Jiggly>
);

/** Brain scenes: focus (HARI KETIGA), oxygen + dopamine, fog clearing. */
const BrainScene: React.FC<{ctx: VisualCtx; mode: 'focus' | 'oxygen' | 'fog'}> = ({ctx, mode}) => {
  const {ms} = useT();
  const ramp = (word: string, frac: number) =>
    interpolate(ms, [ctx.spokenStartMs, wordAt(ctx, word, frac)], [0, 1], clamp);
  const focus = mode === 'focus' ? ramp('FOKUS', 0.4) : mode === 'fog' ? ramp('KURANG', 0.8) : 0.6;
  const o2 = mode === 'oxygen' ? ramp('OKSIGEN', 0.6) : 0;
  const dopamine = mode === 'oxygen' ? ramp('DOPAMIN', 0.35) : 0;
  const fog = mode === 'fog' ? 1 - ramp('KURANG', 0.8) : 0;
  return (
    <Jiggly>
      <div style={{filter: SHADOW}}>
        <Brain size={720} focus={focus} o2={o2} dopamine={dopamine} fog={fog} />
      </div>
    </Jiggly>
  );
};

/** Arm scenes: fibres repair, muscle grows, muscle defined. */
const ArmScene: React.FC<{ctx: VisualCtx; mode: 'repair' | 'grow' | 'defined'}> = ({ctx, mode}) => {
  const {ms} = useT();
  const ramp = (word: string, frac: number) =>
    interpolate(ms, [ctx.spokenStartMs, wordAt(ctx, word, frac)], [0, 1], clamp);
  const repair = mode === 'repair' ? ramp('BARU', 0.85) : 1;
  const grow = mode === 'repair' ? 0 : mode === 'grow' ? ramp('BERTAMBAH', 0.4) : 0.6 + 0.4 * ramp('TERBENTUK', 0.8);
  const defined = mode === 'defined' ? ramp('TERBENTUK', 0.8) : 0;
  return (
    <Jiggly>
      <div style={{filter: SHADOW}}>
        <FlexArm size={720} repair={repair} grow={grow} defined={defined} />
      </div>
    </Jiggly>
  );
};

/** Side-profile photo with a double chin; a red dashed "ideal jawline" draws in on JAWLINE. */
const JawlineScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {ms} = useT();
  const at = wordAt(ctx, 'JAWLINE', 0.3);
  const draw = interpolate(ms, [at - 100, at + 700], [0, 1], clamp);
  const len = 330;
  return (
    <Jiggly>
      <div style={{position: 'relative', width: 660, height: 660, filter: SHADOW}}>
        <Img src={staticFile('explainer/nhf-magnesium/hook.jpg')} style={{width: 660, height: 660, borderRadius: 18}} />
        <svg width={660} height={660} viewBox="0 0 720 720" style={{position: 'absolute', left: 0, top: 0}}>
          <path
            d="M168 494 Q300 474 428 384"
            fill="none"
            stroke="#FF2D2D"
            strokeWidth={9}
            strokeLinecap="round"
            strokeDasharray="22 16"
            style={{clipPath: `inset(0 ${100 - draw * 100}% 0 0)`}}
          />
          <circle cx={168} cy={494} r={9} fill="#FF2D2D" opacity={draw > 0 ? 1 : 0} />
          <circle cx={428} cy={384} r={9} fill="#FF2D2D" opacity={draw > 0.98 ? 1 : 0} />
        </svg>
      </div>
    </Jiggly>
  );
};

/** Belly (PINGGANG) and thighs (PEHA) side by side, each popping in on its word. */
const WaistThighScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  const a = popAt(frame, fps, wordAt(ctx, 'PINGGANG', 0.1) - 100);
  const b = popAt(frame, fps, wordAt(ctx, 'PEHA', 0.25) - 100);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 10, filter: SHADOW}}>
      <div style={{transform: `scale(${a})`}}><BellyFat size={380} /></div>
      <div style={{transform: `scale(${b})`}}><ThighFat size={380} /></div>
    </div>
  );
};

/** Stress (head), not enough sleep (clock), processed food: each pops in on its word. */
const StressLifeScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  const a = popAt(frame, fps, wordAt(ctx, 'STRESS', 0.05) - 100);
  const b = popAt(frame, fps, wordAt(ctx, 'TIDUR', 0.35) - 100);
  const c = popAt(frame, fps, wordAt(ctx, 'PROCESSED', 0.7) - 100);
  return (
    <div style={{position: 'relative', width: 760, height: 700, filter: SHADOW}}>
      <div style={{position: 'absolute', left: 10, top: 0, transform: `scale(${a})`}}><StressHead size={360} /></div>
      <div style={{position: 'absolute', right: 10, top: 0, transform: `scale(${b})`}}><SleeplessClock size={360} /></div>
      <div style={{position: 'absolute', left: 200, top: 340, transform: `scale(${c})`}}><JunkFood size={360} /></div>
    </div>
  );
};

/** Ashwagandha plant, then a calm sleeper when "tidur" is said. */
const AshwaSleepScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  const a = popAt(frame, fps, wordAt(ctx, 'ASHWAGANDHA', 0.1) - 100);
  const b = popAt(frame, fps, wordAt(ctx, 'STRESS', 0.6) - 100);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 10, filter: SHADOW}}>
      <div style={{transform: `scale(${a})`}}><AshwagandhaPlant size={390} /></div>
      <div style={{transform: `scale(${b})`}}><CalmSleeper size={390} /></div>
    </div>
  );
};

/** Hook: couple hugging beside a stopwatch that sweeps from `from` to `to` minutes. */
const StopwatchScene: React.FC<{ctx: VisualCtx; from: number; to: number; word: string; color: string}> = ({ctx, from, to, word, color}) => {
  const {ms} = useT();
  const at = wordAt(ctx, word, 0.2);
  const p = interpolate(ms, [at - 150, at + 700], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 0, filter: SHADOW}}>
      <CoupleHug size={380} hearts={to >= 30 ? 1.3 : 1} />
      <Stopwatch size={380} from={from} to={to} progress={p} color={color} />
    </div>
  );
};

/** Tired body, then mood swing, then weak lift: one at a time, each filling the box, switching on its word. */
const TiredMoodLiftScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps, ms} = useT();
  const tMood = wordAt(ctx, 'MOOD', 0.4);
  const tOtot = wordAt(ctx, 'OTOT', 0.7);
  const idx = ms < tMood - 80 ? 0 : ms < tOtot - 80 ? 1 : 2;
  const start = [0, tMood - 80, tOtot - 80][idx];
  const pop = idx === 0 ? 1 : popAt(frame, fps, start);
  return (
    <div style={{width: 760, height: 760, display: 'flex', alignItems: 'center', justifyContent: 'center', filter: SHADOW}}>
      <div style={{transform: `scale(${pop})`}}>
        {idx === 0 ? <TiredMan size={740} energy={0.12} /> : idx === 1 ? <MoodSwing size={700} /> : <WeakLift size={760} />}
      </div>
    </div>
  );
};

/** One full-box picture at a time, switching (with a pop) when each word is spoken. */
const SeqScene: React.FC<{ctx: VisualCtx; items: {word?: string; frac: number; node: React.ReactNode}[]}> = ({ctx, items}) => {
  const {frame, fps, ms} = useT();
  const starts = items.map((it, i) => (i === 0 ? -1e9 : (it.word ? wordAt(ctx, it.word, it.frac) : ctx.spokenStartMs + (ctx.spokenEndMs - ctx.spokenStartMs) * it.frac) - 80));
  let idx = 0;
  starts.forEach((st, i) => {
    if (ms >= st) idx = i;
  });
  const pop = idx === 0 ? 1 : popAt(frame, fps, starts[idx]);
  return (
    <div style={{width: 760, height: 760, display: 'flex', alignItems: 'center', justifyContent: 'center', filter: SHADOW}}>
      <div style={{transform: `scale(${pop})`}}>{items[idx].node}</div>
    </div>
  );
};

/** Value 0..1 that ramps in around a spoken word. */
const useRamp = (ctx: VisualCtx, word: string, frac: number, len = 700) => {
  const {ms} = useT();
  const at = wordAt(ctx, word, frac);
  return interpolate(ms, [at - 150, at + len], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
};

const ThickGlassesScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const t = useRamp(ctx, 'TEBAL', 0.4, 1200);
  return <div style={{filter: SHADOW}}><ThickGlasses size={720} thick={t} /></div>;
};
const MaculaScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const g = useRamp(ctx, 'MAKULA', 0.6);
  return <div style={{filter: SHADOW}}><MaculaEye size={720} glow={g} /></div>;
};
const BlueShieldScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const g = useRamp(ctx, 'LINDUNGI', 0.4, 400);
  return <div style={{filter: SHADOW}}><BlueLightShield size={720} shield={g} /></div>;
};
const LuteinFoodScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const g = useRamp(ctx, 'MAKANAN', 0.8, 400);
  return <div style={{filter: SHADOW}}><LuteinFromFood size={720} food={g} /></div>;
};
const PromoScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const g = useRamp(ctx, 'FREE', 0.7, 400);
  return <div style={{filter: SHADOW}}><PromoBottles size={720} gift={g} /></div>;
};

const CortisolScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const g = useRamp(ctx, 'KORTISOL', 0.2, 900);
  return <div style={{filter: SHADOW}}><CortisolGauge size={740} level={0.15 + 0.85 * g} /></div>;
};
const SeesawScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const g = useRamp(ctx, 'JATUH', 0.1, 900);
  return <div style={{filter: SHADOW}}><HormoneSeesaw size={740} tilt={g} /></div>;
};
const MgEmptyScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {ms} = useT();
  const at = wordAt(ctx, 'KOSONG', 0.5);
  return (
    <Jiggly>
      <div style={{filter: SHADOW}}>
        <ZincTank size={720} symbol="Mg" label="MAGNESIUM" level={interpolate(ms, [ctx.spokenStartMs, at], [0.85, 0], clamp)} />
      </div>
    </Jiggly>
  );
};

const VitDLowScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const g = useRamp(ctx, 'KURANG', 0.2, 900);
  return <div style={{filter: SHADOW}}><VitDLow size={740} level={0.8 - 0.65 * g} /></div>;
};
const StudyScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const g = useRamp(ctx, 'RENDAH', 0.1, 900);
  return <div style={{filter: SHADOW}}><StudyBars size={740} drop={g} /></div>;
};
const CalciumScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const p1 = useRamp(ctx, 'SERAP', 0.2, 900);
  const p2 = useRamp(ctx, 'HANTAR', 0.2, 1100);
  return <div style={{filter: SHADOW}}><CalciumRoute size={740} p1={p1} p2={p2} /></div>;
};
const D3K2TeamScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const g = useRamp(ctx, 'SEKALI', 0.1, 500);
  return <Jiggly><div style={{filter: SHADOW}}><D3K2Team size={740} link={g} /></div></Jiggly>;
};

const SweatBactScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const g = useRamp(ctx, 'BAKTERIA', 0.1, 600);
  return <Jiggly><div style={{filter: SHADOW}}><SweatBacteria size={740} bact={g} /></div></Jiggly>;
};

const GsPromoScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const g = useRamp(ctx, 'SATU', 0, 300);
  return <Jiggly><div style={{filter: SHADOW}}><GsPromo size={760} free={g} /></div></Jiggly>;
};

const BalloonScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const g = useRamp(ctx, 'CAMNI', 0, 500);
  return <Jiggly><div style={{filter: SHADOW}}><Balloon size={760} inflate={g} /></div></Jiggly>;
};

const GaugeScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const g = useRamp(ctx, 'BANYAK', 0, 400);
  return <div style={{filter: SHADOW}}><EnergyGauge size={720} level={g} /></div>;
};

const DayScene: React.FC<{day: string; children: React.ReactNode}> = ({day, children}) => (
  <div style={{position: 'relative', width: 760, height: 760, display: 'flex', alignItems: 'center', justifyContent: 'center', filter: SHADOW}}>
    {children}
    <div style={{position: 'absolute', left: -10, top: -6}}><DayTag day={day} size={210} /></div>
  </div>
);
const AcneFadeScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const g = useRamp(ctx, 'KURANG', 0.4, 1400);
  return <DayScene day="5"><AcneFace size={700} p={1 - 0.85 * g} /></DayScene>;
};
/** Photoreal picture with a slow push-in, filling the frame box. */
const PhotoScene: React.FC<{src: string; sag?: boolean}> = ({src, sag}) => {
  const {frame} = useT();
  const z = 1 + Math.min(frame, 150) * 0.0009;
  const a = Math.min(1, frame / 12);
  return (
    <div style={{position: 'relative', width: 700, height: 700, borderRadius: 22, overflow: 'hidden', border: `8px solid ${INK}`, filter: SHADOW}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`}} />
      {sag ? (
        <svg width={700} height={700} viewBox="0 0 1024 1024" style={{position: 'absolute', left: 0, top: 0}}>
          <path d="M540 140 Q720 200 730 300 Q720 360 650 380" stroke="#7A2E4A" strokeWidth={9} strokeDasharray="22 16" fill="none" strokeLinecap="round" opacity={a} />
          <g transform={`translate(0 ${(1 - a) * -40})`} opacity={a}>
            <path d="M850 300 Q910 420 870 560" stroke="#E5362F" strokeWidth={22} fill="none" strokeLinecap="round" />
            <path d="M822 515 L868 580 L915 522" stroke="#E5362F" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      ) : null}
    </div>
  );
};
/* ───── Pentavite Women's Multi ───── */
const PwPillMagic: React.FC<{ctx: VisualCtx}> = ({ctx}) => <PillMagic size={720} x={useRamp(ctx, 'SILAP', 0, 300)} />;
const PwNutrients: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {ms} = useT();
  const n = ['BESI', 'ENAM', 'BELAS', 'FOLIK'].filter((w) => ms >= wordAt(ctx, w, 0.6) - 100).length;
  return <NutrientTiles size={720} n={n} />;
};
const PwKak: React.FC<{ctx: VisualCtx}> = ({ctx}) => <CalledKak size={720} happy={useRamp(ctx, 'HAPPY', 0.9, 400)} />;

const PvNutrientsPop: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  const pop = ['BESI', 'ENAM', 'BELAS#2', 'FOLIK'].map((w) => popAt(frame, fps, wordAt(ctx, w, 0.2) - 120));
  return <NutrientTiles size={720} full pop={pop} />;
};
const PvVegPop: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  const pop = [['SEMBILAN', 0.3], ['BUAH', 0.2], ['SAYUR', 0.2]].map(([w, f]) => popAt(frame, fps, wordAt(ctx, w as string, f as number) - 120));
  return <VeggieNine size={720} pop={pop} />;
};

const PmBalloon: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {ms} = useT();
  const t = interpolate(ms, [wordAt(ctx, 'BANGUN', 0.3), wordAt(ctx, 'TABIK', 0.4)], [0, 1], clamp);
  const up = t < 1 ? t * t * (3 - 2 * t) : 1;
  return <Jiggly><div style={{filter: SHADOW}}><LongBalloon size={740} up={up} /></div></Jiggly>;
};

const PmPerks: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  const pop = [['HALAL', 0.1], ['BUAH#1', 0.1], ['SEBELAS', 0.2], ['SEMBILAN', 0.2]].map(([w, f]) => popAt(frame, fps, wordAt(ctx, w as string, f as number) - 120));
  return <MenPerks size={720} pop={pop} />;
};
const PmTiles: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  const pop = [['ZINK', 0.1], ['B', 0.6], ['TAURINE', 0.8]].map(([w, f]) => popAt(frame, fps, wordAt(ctx, w as string, f as number) - 120));
  return <MenTiles size={720} pop={pop} />;
};
const PmSignal: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {ms} = useT();
  const drop = interpolate(ms, [wordAt(ctx, 'SIGNAL', 0.2), wordAt(ctx, 'HILANG', 0.5)], [0.75, 0.25], clamp);
  const fill = interpolate(ms, [wordAt(ctx, 'ISI', 0.6), wordAt(ctx, 'BAHAN', 0.8)], [0, 1], clamp);
  return <SignalBars size={720} level={fill > 0 ? 0.25 + 0.75 * fill : drop} />;
};

const FlThreads: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {ms} = useT();
  const threads = interpolate(ms, [wordAt(ctx, 'BERJUTA', 0), wordAt(ctx, 'HALUS', 0.5)], [0, 1], clamp);
  const knot = interpolate(ms, [wordAt(ctx, 'BERGUMPAL', 0), wordAt(ctx, 'SIMPULAN', 0.5)], [0, 1], clamp);
  return <EyeSection size={740} threads={threads} knot={knot} />;
};
const FlShadow: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {ms} = useT();
  const light = interpolate(ms, [wordAt(ctx, 'CAHAYA', 0), wordAt(ctx, 'SIMPULAN', 0.5)], [0, 1], clamp);
  const shadow = interpolate(ms, [wordAt(ctx, 'BAYANG', 0), wordAt(ctx, 'BAYANG', 0) + 350], [0, 1], clamp);
  return <EyeSection size={740} threads={1} knot={1} light={light} shadow={shadow} />;
};
const FlAge: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {ms} = useT();
  const a = interpolate(ms, [wordAt(ctx, 'CAIR', 0), wordAt(ctx, 'BANYAK', 0.5)], [0, 0.6], clamp);
  const b = interpolate(ms, [wordAt(ctx, 'EMPAT', 0), wordAt(ctx, 'PULUH', 0.4)], [0, 0.4], clamp);
  return <EyeSection size={740} threads={1} knot={1} age={a + b} />;
};

const Nyam: React.FC<{p: number}> = ({p}) => (
  <svg width={700} height={700} viewBox="0 0 400 400" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <g transform={`translate(110 70) rotate(-8) scale(${p})`}>
      <path d="M-72 -28 L72 -28 Q88 -28 88 -12 L88 16 Q88 32 72 32 L40 32 L52 58 L14 32 L-72 32 Q-88 32 -88 16 L-88 -12 Q-88 -28 -72 -28 Z" fill="white" stroke="#1A1A1A" strokeWidth={6} strokeLinejoin="round" />
      <text y={14} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={38} fill="#E5362F">NYAM!</text>
    </g>
  </svg>
);
const PgBitePhoto: React.FC<{ctx: VisualCtx; src: string; nyamWord?: string}> = ({ctx, src, nyamWord}) => {
  const {frame, fps} = useT();
  const p = nyamWord ? popAt(frame, fps, wordAt(ctx, nyamWord, 0) - 60) : 1;
  return (
    <div style={{position: 'relative', width: 700, height: 700}}>
      <PhotoScene src={src} />
      <Nyam p={p} />
    </div>
  );
};

const PgCrazy: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  return <NotCrazy size={720} badge={popAt(frame, fps, wordAt(ctx, 'SAINS', 0) - 80)} />;
};
const PgDopamine: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {ms, frame} = useT();
  const d = interpolate(ms, [wordAt(ctx, 'DOPAMIN', 0), wordAt(ctx, 'SANGAT', 0.6)], [0, 1], clamp);
  const panic = ms >= wordAt(ctx, 'PANIK', 0);
  return (
    <div style={{position: 'relative', transform: panic ? `translateX(${Math.sin(frame * 2.2) * 8}px)` : undefined}}>
      <Brain size={700} dopamine={d} />
      <svg width={700} height={700} viewBox="0 0 400 400" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {Array.from({length: Math.round(d * 10)}).map((_, i) => {
          const t = ((frame + i * 9) % 60) / 60;
          const x = 60 + ((i * 53) % 280);
          return (
            <g key={i} transform={`translate(${x} ${300 - t * 260})`} opacity={1 - t}>
              <circle r={16} fill="#9B6BD6" stroke="#1A1A1A" strokeWidth={4} />
              <text y={7} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={18} fill="white">D</text>
            </g>
          );
        })}
        {panic ? (
          <g transform={`translate(300 70) rotate(8) scale(${1 + Math.sin(frame) * 0.06})`}>
            <rect x={-70} y={-26} width={140} height={48} rx={12} fill="#E5362F" stroke="#1A1A1A" strokeWidth={6} />
            <text y={10} textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize={30} fill="white">PANIK!</text>
          </g>
        ) : null}
      </svg>
    </div>
  );
};
const PgBalance: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {ms} = useT();
  return <LoveBalance size={720} balance={interpolate(ms, [wordAt(ctx, 'IMBANGKAN', 0), wordAt(ctx, 'BALIK', 0.8)], [0, 1], clamp)} />;
};
const PgNutrients: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  const pop = ['BESI', 'ENAM', 'BELAS'].map((w) => popAt(frame, fps, wordAt(ctx, w, 0) - 120));
  return <NutrientTiles size={720} n={3} pop={[...pop, 0]} />;
};
const PgVegPop: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  const pop = ([['SEMBILAN', 0.3], ['BUAH', 0.2], ['SAYUR', 0.2]] as const).map(([w, f]) => popAt(frame, fps, wordAt(ctx, w, f) - 120));
  return <VeggieNine size={720} pop={pop} />;
};

const BsWire: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  return <NerveWire size={720} pArus={popAt(frame, fps, wordAt(ctx, 'ARUS', 0.5) - 100)} pBalut={popAt(frame, fps, wordAt(ctx, 'PEMBALUT', 0.8) - 100)} />;
};
const BsTiles: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  const pop = ['SATU', 'ENAM', 'DUA'].map((w) => popAt(frame, fps, wordAt(ctx, w, 0) - 120));
  return <BTiles size={720} pop={pop} />;
};
const BsLemon: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {frame, fps} = useT();
  const pop = ['LEMON', 'SUKROSA', 'BERDAFTAR'].map((w) => popAt(frame, fps, wordAt(ctx, w, 0) - 120));
  return <LemonKkm size={720} pop={pop} />;
};

const HfPop: React.FC<{ctx: VisualCtx; words: string[]; render: (pop: number[]) => React.ReactNode}> = ({ctx, words, render}) => {
  const {frame, fps} = useT();
  return <>{render(words.map((w) => popAt(frame, fps, wordAt(ctx, w, 0) - 120)))}</>;
};

const HfPhoto: React.FC<{src: string; tag: string; color?: string}> = ({src, tag, color = '#E5362F'}) => {
  const {frame, fps} = useT();
  const p = popAt(frame, fps, 250);
  return (
    <div style={{position: 'relative', width: 700, height: 700}}>
      <PhotoScene src={src} />
      <div style={{position: 'absolute', left: '50%', bottom: 26, transform: `translateX(-50%) rotate(-3deg) scale(${p})`, background: color, color: 'white', border: `6px solid ${INK}`, borderRadius: 40, padding: '10px 34px', fontFamily, fontWeight: 900, fontSize: 46, whiteSpace: 'nowrap'}}>{tag}</div>
    </div>
  );
};

const DrinkWaterScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {ms} = useT();
  const hilang = wordAt(ctx, 'HILANG', 0.7);
  const drain = interpolate(ms, [ctx.spokenStartMs, hilang], [0, 1], clamp);
  const stink = interpolate(ms, [hilang - 300, hilang + 200], [0, 1], clamp);
  return (
    <Jiggly>
      <DrinkingMan size={760} drain={drain} stink={stink} />
    </Jiggly>
  );
};

const ConeRodScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {ms} = useT();
  const at = wordAt(ctx, 'HANCUR', 0.55);
  return (
    <Jiggly>
      <ConeRod size={740} damage={interpolate(ms, [at - 300, at + 900], [0, 1], clamp)} />
    </Jiggly>
  );
};

const StomachAcidScene: React.FC<{ctx: VisualCtx}> = ({ctx}) => {
  const {ms} = useT();
  const at = wordAt(ctx, 'TURUN', 0.8);
  return (
    <Jiggly>
      <StomachAcid size={760} level={interpolate(ms, [at - 1200, at + 300], [1, 0.25], clamp)} />
    </Jiggly>
  );
};

export type IllustrationName = 'comb-shock' | 'thinning-head' | 'brittle-hair' | 'week-1' | 'week-2' | 'week-3' | 'week-4' | 'creaky-knee'
  | 'elders-collagen'
  | 'week-1-moist'
  | 'week-4-floor'
  | 'creaky-knee-skin'
  | 'ingredients'
  | 'month-tear'
  | 'solat-walk'
  | 'smile-lines'
  | 'sagging-face'
  | 'peptide-chain'
  | 'three-ingredients'
  | 'oily-hair'
  | 'scalp-sebum'
  | 'tudung-tired'
  | 'phone-invite'
  | 'shy-face'
  | 'spray-30cm'
  | 'fingertip-massage'
  | 'no-residue'
  | 'eye-floaters'
  | 'eye-screen'
  | 'eye-glare'
  | 'blur-center'
  | 'man-boobs'
  | 'belly-fat'
  | 'saggy-arm'
  | 'tight-shirt'
  | 'bloated-belly'
  | 'slow-gut'
  | 'gut-bacteria'
  | 'low-probiotic'
  | 'take-biotin'
  | 'take-zinc'
  | 'take-folic'
  | 'long-hair'
  | 'drink-water'
  | 'cone-rod'
  | 'no-glasses'
  | 'red-eye'
  | 'tired-man'
  | 'lemau-man'
  | 'couch-man'
  | 'zinc-empty'
  | 'energy-man'
  | 'brain-focus'
  | 'jawline'
  | 'hf-cactus'
  | 'hf-karipap'
  | 'hf-karipap-licin'
  | 'hf-bird-licin'
  | 'hf-calf'
  | 'hf-bird'
  | 'hf-symptom'
  | 'hf-howto'
  | 'hf-ouch2'
  | 'hf-surface'
  | 'hf-irritate'
  | 'hf-tube'
  | 'hf-steps'
  | 'hf-slow'
  | 'hf-ingredients'
  | 'hf-rose'
  | 'hf-ouch'
  | 'hf-price'
  | 'hf-smooth'
  | 'hf-cta'
  | 'bs-jemaah'
  | 'bs-tvsemut'
  | 'bs-wire'
  | 'bs-btiles'
  | 'bs-drain'
  | 'bs-dry'
  | 'bs-pill'
  | 'bs-lemon'
  | 'bs-bangun'
  | 'bs-salam'
  | 'lq-blur'
  | 'lq-close'
  | 'lq-sore'
  | 'lq-juz'
  | 'lq-glasses'
  | 'lq-glasses-ok'
  | 'lq-nolutein'
  | 'lq-feed'
  | 'lq-subuh'
  | 'lq-tadarus'
  | 'pg-bite'
  | 'pg-crazy'
  | 'pg-dopamine'
  | 'pg-balance'
  | 'pg-lovebrain'
  | 'pg-sofa'
  | 'pg-tired'
  | 'pg-nutrients'
  | 'pg-14-veg'
  | 'pg-hug'
  | 'fl-sky'
  | 'fl-balloon'
  | 'fl-threads'
  | 'fl-shadow'
  | 'fl-bright'
  | 'fl-age'
  | 'fl-nutri'
  | 'fl-doctor'
  | 'pm-young'
  | 'pm-quiet'
  | 'pm-peak'
  | 'pm-zinc-leak'
  | 'pm-steak'
  | 'pm-perks'
  | 'pm-tiles'
  | 'pm-signal'
  | 'pw-bumper-gunung'
  | 'pw-popia-hormon'
  | 'pw-tired'
  | 'pw-nenek'
  | 'pw-pill-magic'
  | 'pw-pill-nolift'
  | 'pw-nutrients'
  | 'pw-blood-period'
  | 'pw-veg'
  | 'pw-kak'
  | 'pv-fe'
  | 'pv-folik'
  | 'pv-b6'
  | 'pv-b12'
  | 'pv-pills'
  | 'pv-14-veg'
  | 'pk-s1'
  | 'pk-s2'
  | 'pk-s3'
  | 'pk-s4'
  | 'pk-collagen-drop'
  | 'pk-soup-fish'
  | 'dg-month'
  | 'dg-bacteria'
  | 'dg-day3'
  | 'dg-day5'
  | 'dg-day15'
  | 'dg-day25'
  | 'dg-happy-gut'
  | 'dg-yogurt'
  | 'dg-comfy'
  | 'kt-scientist'
  | 'kt-insulin-broken'
  | 'kt-sugar-scale'
  | 'kt-sleep-stress'
  | 'kt-fat-three'
  | 'kt-pancreas'
  | 'kt-sleepy-sweet'
  | 'kt-insulin-lock'
  | 'kt-stress-sugar'
  | 'kt-tips'
  | 'kt-nosleep-mg'
  | 'kt-calm-cortisol'
  | 'lowt-couple'
  | 'lowt-morning'
  | 'lowt-aircond'
  | 'lowt-beard'
  | 'grandpa-goat-resin'
  | 'balloon-shilajit'
  | 'hamster-ashwa'
  | 'tired-sick-habba'
  | 'hunt-pricy'
  | 'resin-yuck'
  | 'yummy-gummy'
  | 'sleep-wake'
  | 'gauge-focus'
  | 'sale-timer'
  | 'rollon-dark-stink'
  | 'stink-tawas'
  | 'dark-tawas'
  | 'sweat-tawas'
  | 'old-rock-hard'
  | 'gs-promo'
  | 'stink-to-rock'
  | 'rock-armpit'
  | 'alum-crystal'
  | 'wet-rub-settle'
  | 'sweat-bacteria'
  | 'fresh-to-stink'
  | 'office-rock'
  | 'spray-zones'
  | 'dry-then-tee'
  | 'vitd-low'
  | 'office-no-sun'
  | 'study-bars'
  | 'tired-mood-joint'
  | 'vitd-food'
  | 'sunbathe'
  | 'd3k2-bottle'
  | 'calcium-route'
  | 'd3k2-team'
  | 'd3k2-daily'
  | 'date-brag'
  | 'd3k2-cta'
  | 'double-chin'
  | 'cortisol-up'
  | 'hormone-seesaw'
  | 'tired-sleep-mood'
  | 'mg-empty'
  | 'nuts-plates'
  | 'rest-energy'
  | 'calm-husband'
  | 'thick-glasses'
  | 'screen-time'
  | 'tired-dry-blur'
  | 'macula'
  | 'blue-shield'
  | 'lutein-food'
  | 'veg-bowl'
  | 'lutein-ingredients'
  | 'vitamin-c'
  | 'happy-eye'
  | 'promo-bottles'
  | 'tired-mood-lift'
  | 'weak-lift'
  | 'stopwatch-5'
  | 'stopwatch-10'
  | 'stopwatch-30'
  | 'stress-life'
  | 'shilajit-rock'
  | 'ashwa-sleep'
  | 'numb-leg'
  | 'cant-sleep'
  | 'eye-twitch'
  | 'waist-thigh'
  | 'brain-oxygen'
  | 'brain-fog'
  | 'muscle-repair'
  | 'muscle-grow'
  | 'muscle-defined'
  | 'liver-work'
  | 'liver-tired'
  | 'liver-happy'
  | 'gut-good'
  | 'acne-face'
  | 'stomach-acid';

export const Illustration: React.FC<{name: IllustrationName; ctx: VisualCtx}> = ({name, ctx}) => {
  switch (name) {
    case 'comb-shock':
      return <CombShock ctx={ctx} />;
    case 'thinning-head':
      return <ThinningHead ctx={ctx} />;
    case 'brittle-hair':
      return <BrittleHair ctx={ctx} />;
    case 'creaky-knee':
      return <CreakyKnee ctx={ctx} />;
    case 'elders-collagen':
      return <EldersCollagen ctx={ctx} />;
    case 'week-1-moist':
      return <WeekWith week={1} ctx={ctx} sideAtMs={wordAt(ctx, 'KULIT', 0.55) - 120} side={() => <MoistFace size={270} />} />;
    case 'week-4-floor': {
      const at = wordAt(ctx, 'RAMBUT', 0.3);
      const lantai = wordAt(ctx, 'LANTAI', 0.9);
      return (
        <WeekWith
          week={4}
          ctx={ctx}
          sideAtMs={at - 120}
          side={(ms, frame, fps) => (
            <CleanFloor size={320} p={interpolate(ms, [at + 200, lantai], [0, 1], clamp)} tickP={popAt(frame, fps, lantai)} />
          )}
        />
      );
    }
    case 'creaky-knee-skin':
      return <CreakyKneeSkin ctx={ctx} />;
    case 'ingredients':
      return <Ingredients ctx={ctx} />;
    case 'month-tear':
      return <MonthTear ctx={ctx} />;
    case 'solat-walk':
      return <SolatWalk ctx={ctx} />;
    case 'smile-lines':
      return <SmileLines ctx={ctx} />;
    case 'sagging-face':
      return <SaggingFace ctx={ctx} />;
    case 'peptide-chain':
      return <Peptides ctx={ctx} />;
    case 'three-ingredients':
      return <ThreeIngredients ctx={ctx} />;
    case 'oily-hair':
      return <OilyHairScene ctx={ctx} />;
    case 'scalp-sebum':
      return <SebumScene ctx={ctx} />;
    case 'tudung-tired':
      return <TudungTired ctx={ctx} />;
    case 'phone-invite':
      return <PhoneInvite ctx={ctx} />;
    case 'shy-face':
      return <ShyFace ctx={ctx} />;
    case 'spray-30cm':
      return <SprayScene ctx={ctx} />;
    case 'fingertip-massage':
      return <MassageScene ctx={ctx} />;
    case 'no-residue':
      return <NoResidueScene ctx={ctx} />;
    case 'tight-shirt':
      return <Jiggly><TightShirt size={760} /></Jiggly>;
    case 'bloated-belly':
      return <Jiggly><BloatedBelly size={720} /></Jiggly>;
    case 'slow-gut':
      return <Jiggly><SlowGut size={760} /></Jiggly>;
    case 'gut-bacteria':
      return <GutBacteriaScene ctx={ctx} />;
    case 'take-biotin':
      return <TakeSupplement ctx={ctx} kind="biotin" />;
    case 'take-zinc':
      return <TakeSupplement ctx={ctx} kind="zinc" />;
    case 'take-folic':
      return <TakeSupplement ctx={ctx} kind="folic" />;
    case 'tired-man':
      return <TiredManScene ctx={ctx} from={0.45} to={0.2} word="PENAT" />;
    case 'lemau-man':
      return <TiredManScene ctx={ctx} from={0.3} to={0} word="LEMAU" />;
    case 'couch-man':
      return <CouchScene />;
    case 'zinc-empty':
      return <ZincEmptyScene ctx={ctx} />;
    case 'waist-thigh':
      return <WaistThighScene ctx={ctx} />;
    case 'eye-twitch':
      return <Jiggly><div style={{filter: SHADOW}}><EyeTwitch size={720} /></div></Jiggly>;
    case 'numb-leg':
      return <Jiggly><div style={{filter: SHADOW}}><NumbLeg size={820} /></div></Jiggly>;
    case 'cant-sleep':
      return <Jiggly><div style={{filter: SHADOW}}><CantSleep size={760} /></div></Jiggly>;
    case 'stress-life':
      return <StressLifeScene ctx={ctx} />;
    case 'shilajit-rock':
      return <Jiggly><div style={{filter: SHADOW}}><ShilajitRock size={760} /></div></Jiggly>;
    case 'ashwa-sleep':
      return <AshwaSleepScene ctx={ctx} />;
    case 'stopwatch-5':
      return <StopwatchScene ctx={ctx} from={0} to={5} word="LIMA" color="#3DAE4F" />;
    case 'stopwatch-10':
      return <StopwatchScene ctx={ctx} from={5} to={10} word="SEPULUH" color="#F2902B" />;
    case 'stopwatch-30':
      return <StopwatchScene ctx={ctx} from={10} to={30} word="SETENGAH" color="#E5362F" />;
    case 'weak-lift':
      return <Jiggly><div style={{filter: SHADOW}}><WeakLift size={760} /></div></Jiggly>;
    case 'tired-mood-lift':
      return <TiredMoodLiftScene ctx={ctx} />;
    case 'thick-glasses':
      return <ThickGlassesScene ctx={ctx} />;
    case 'screen-time':
      return <Jiggly><div style={{filter: SHADOW}}><ScreenTime size={720} /></div></Jiggly>;
    case 'tired-dry-blur':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <Eye size={680} squint={0.45} bloodshot={0.7} />},
            {word: 'KERING', frac: 0.35, node: <Eye size={680} dry red={0.4} />},
            {word: 'TULISAN', frac: 0.6, node: <BlurChart size={800} />},
          ]}
        />
      );
    case 'macula':
      return <MaculaScene ctx={ctx} />;
    case 'blue-shield':
      return <BlueShieldScene ctx={ctx} />;
    case 'lutein-food':
      return <LuteinFoodScene ctx={ctx} />;
    case 'veg-bowl':
      return <Jiggly><div style={{filter: SHADOW}}><VegBowl size={720} /></div></Jiggly>;
    case 'lutein-ingredients':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <Marigold size={680} />},
            {word: 'BLUEBERRY', frac: 0.5, node: <Blueberries size={680} />},
            {word: 'GOJI', frac: 0.85, node: <Goji size={680} />},
          ]}
        />
      );
    case 'vitamin-c':
      return <Jiggly><div style={{filter: SHADOW}}><VitaminC size={720} /></div></Jiggly>;
    case 'happy-eye':
      return <Jiggly><div style={{filter: SHADOW}}><HappyEye size={720} /></div></Jiggly>;
    case 'promo-bottles':
      return <PromoScene ctx={ctx} />;
    case 'cortisol-up':
      return <CortisolScene ctx={ctx} />;
    case 'hormone-seesaw':
      return <SeesawScene ctx={ctx} />;
    case 'tired-sleep-mood':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <TiredMan size={740} energy={0.12} />},
            {word: 'TIDUR', frac: 0.3, node: <CantSleep size={760} />},
            {word: 'MOOD', frac: 0.3, node: <MoodSwing size={700} />},
          ]}
        />
      );
    case 'mg-empty':
      return <MgEmptyScene ctx={ctx} />;
    case 'nuts-plates':
      return <Jiggly><div style={{filter: SHADOW}}><NutsGreensPlates size={740} /></div></Jiggly>;
    case 'rest-energy':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <CalmSleeper size={720} />},
            {word: 'BANGUN', frac: 0.3, node: <TiredMan size={740} energy={1} />},
          ]}
        />
      );
    case 'calm-husband':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <CalmHusband size={740} />},
            {word: 'HORMAT', frac: 0.2, node: <CoupleHug size={720} />},
          ]}
        />
      );
    case 'double-chin':
      return <Jiggly><div style={{filter: SHADOW}}><DoubleChin size={740} /></div></Jiggly>;
    case 'vitd-low':
      return <VitDLowScene ctx={ctx} />;
    case 'office-no-sun':
      return <Jiggly><div style={{filter: SHADOW}}><OfficeNoSun size={740} /></div></Jiggly>;
    case 'study-bars':
      return <StudyScene ctx={ctx} />;
    case 'tired-mood-joint':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <TiredMan size={740} energy={0.12} />},
            {word: 'MOOD', frac: 0.3, node: <MoodSwing size={700} />},
            {word: 'SENDI', frac: 0.2, node: <CreakyKnee ctx={ctx} />},
          ]}
        />
      );
    case 'vitd-food':
      return <Jiggly><div style={{filter: SHADOW}}><VitDFood size={740} /></div></Jiggly>;
    case 'sunbathe':
      return <Jiggly><div style={{filter: SHADOW}}><Sunbathe size={740} /></div></Jiggly>;
    case 'd3k2-bottle':
      return <div style={{filter: SHADOW}}><D3K2Bottle size={740} /></div>;
    case 'calcium-route':
      return <CalciumScene ctx={ctx} />;
    case 'd3k2-team':
      return <D3K2TeamScene ctx={ctx} />;
    case 'd3k2-daily':
      return <div style={{filter: SHADOW}}><D3K2Bottle size={740} tag="1x" /></div>;
    case 'date-brag':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <DateNight size={740} />},
            {word: 'PUJI', frac: 0.1, node: <WifeBrag size={740} />},
          ]}
        />
      );
    case 'd3k2-cta':
      return <div style={{filter: SHADOW}}><D3K2Bottle size={740} tag="BELI" /></div>;
    case 'rock-armpit':
      return <Jiggly><div style={{filter: SHADOW}}><RockArmpit size={740} /></div></Jiggly>;
    case 'alum-crystal':
      return <Jiggly><div style={{filter: SHADOW}}><AlumCrystal size={720} /></div></Jiggly>;
    case 'wet-rub-settle':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <AlumCrystal size={700} wet />},
            {word: 'GOSOK', frac: 0.1, node: <RockArmpit size={740} />},
            {word: 'SETTLE', frac: 0.1, node: <SettleTick size={680} />},
          ]}
        />
      );
    case 'sweat-bacteria':
      return <SweatBactScene ctx={ctx} />;
    case 'fresh-to-stink':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <ShirtMan size={740} />},
            {word: 'TENGAH', frac: 0.1, node: <ShirtMan size={740} stink />},
          ]}
        />
      );
    case 'office-rock':
      return <Jiggly><div style={{filter: SHADOW}}><OfficeRock size={740} /></div></Jiggly>;
    case 'spray-zones':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <SprayZone size={740} zone="ketiak" />},
            {word: 'BADAN', frac: 0.1, node: <SprayZone size={740} zone="badan" />},
            {word: 'KAKI', frac: 0.1, node: <SprayZone size={740} zone="kaki" />},
          ]}
        />
      );
    case 'dry-then-tee':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <DryTimer size={700} />},
            {word: 'SARUNG', frac: 0.1, node: <TeeOn size={700} />},
          ]}
        />
      );
    case 'stink-to-rock':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <CrowdStink size={820} />},
            {word: 'KETIAK', frac: 0.1, node: <StinkyArmpit size={740} />},
            {word: 'BATU', frac: 0.1, node: <RockArmpit size={740} />},
          ]}
        />
      );
    case 'rollon-dark-stink':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <RollOnNo size={720} />},
            {word: 'MACAM', frac: 0.1, node: <RollOnArmpit size={740} />},
            {word: 'HITAM', frac: 0.1, node: <DarkArmpit size={740} />},
            {word: 'BAU', frac: 0.1, node: <StinkyArmpit size={740} />},
          ]}
        />
      );
    case 'stink-tawas':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <StinkyArmpit size={740} />},
            {word: 'PAKAI', frac: 0.1, node: <AlumCrystal size={720} tag="PAKAI TAWAS" />},
          ]}
        />
      );
    case 'dark-tawas':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <DarkArmpit size={740} />},
            {word: 'PAKAI', frac: 0.1, node: <AlumCrystal size={720} tag="PAKAI TAWAS" />},
          ]}
        />
      );
    case 'sweat-tawas':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <SweatyMan size={740} />},
            {word: 'PAKAI', frac: 0.1, node: <AlumCrystal size={720} tag="PAKAI TAWAS" />},
          ]}
        />
      );
    case 'old-rock-hard':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <RockArmpit size={740} />},
            {word: 'TU', frac: 0.7, node: <HardToFind size={740} />},
          ]}
        />
      );
    case 'gs-promo':
      return <GsPromoScene ctx={ctx} />;
    case 'balloon-shilajit':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <BalloonScene ctx={ctx} />},
            {word: 'AMBIL', frac: 0.1, node: <ShilajitRock size={740} />},
          ]}
        />
      );
    case 'hamster-ashwa':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <HamsterPhone size={800} />},
            {word: 'AMBIL', frac: 0.1, node: <AshwagandhaPlant size={900} />},
          ]}
        />
      );
    case 'tired-sick-habba':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <TiredMan size={700} energy={0} />},
            {word: 'SAKIT', frac: 0.1, node: <SickMan size={720} />},
            {word: 'AMBIL', frac: 0.1, node: <BlackSeeds size={740} />},
          ]}
        />
      );
    case 'hunt-pricy':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <IngredientsHunt size={840} />},
            {word: 'MAHAL', frac: 0.1, node: <PricyTag size={720} />},
          ]}
        />
      );
    case 'resin-yuck':
      return <Jiggly><div style={{filter: SHADOW}}><ResinYuck size={740} /></div></Jiggly>;
    case 'yummy-gummy':
      return <Jiggly><div style={{filter: SHADOW}}><YummyGummy size={740} /></div></Jiggly>;
    case 'sleep-wake':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <SleepWake size={800} />},
            {word: 'BANGUN', frac: 0.1, node: <SleepWake size={740} awake />},
          ]}
        />
      );
    case 'gauge-focus':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <GaugeScene ctx={ctx} />},
            {word: 'FOKUS', frac: 0.1, node: <ClearFocus size={720} />},
          ]}
        />
      );
    case 'sale-timer':
      return <Jiggly><div style={{filter: SHADOW}}><SaleTimer size={740} /></div></Jiggly>;
    case 'lowt-couple':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <CoupleBored size={780} />},
            {word: 'LOW', frac: 0.1, node: <TestoLow size={740} />},
          ]}
        />
      );
    case 'lowt-morning':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <MorningSad size={760} />},
            {word: 'LOW', frac: 0.1, node: <TestoLow size={740} />},
          ]}
        />
      );
    case 'lowt-aircond':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <AircondSweat size={780} />},
            {word: 'LOW', frac: 0.1, node: <TestoLow size={740} />},
          ]}
        />
      );
    case 'lowt-beard':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <ThinBeard size={740} />},
            {word: 'LOW', frac: 0.1, node: <TestoLow size={740} />},
          ]}
        />
      );
    case 'grandpa-goat-resin':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <GrandpaResin size={760} />},
            {word: 'KAMBING', frac: 0.1, node: <StinkGoat size={760} />},
            {word: 'PAHIT', frac: 0.1, node: <ResinYuck size={740} />},
          ]}
        />
      );
    case 'kt-scientist':
      return <Jiggly><div style={{filter: SHADOW}}><Scientist size={760} /></div></Jiggly>;
    case 'kt-insulin-broken':
      return <Jiggly><div style={{filter: SHADOW}}><BrokenInsulin size={740} /></div></Jiggly>;
    case 'kt-sugar-scale':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <NoSugar size={740} />},
            {word: 'BERAT', frac: 0.5, node: <StuckScale size={760} />},
          ]}
        />
      );
    case 'kt-sleep-stress':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <SleeplessClock size={720} />},
            {word: 'STRESS', frac: 0.5, node: <StressHead size={720} />},
          ]}
        />
      );
    case 'kt-fat-three':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <CortisolGauge size={740} level={1} />},
            {word: 'MACAM#1', frac: 0.4, node: <DoubleChin size={740} />},
            {word: 'MACAM#2', frac: 0.6, node: <BellyFat size={760} />},
            {word: 'MACAM#3', frac: 0.8, node: <ThighFat size={760} />},
          ]}
        />
      );
    case 'kt-pancreas':
      return <Jiggly><div style={{filter: SHADOW}}><TiredPancreas size={760} /></div></Jiggly>;
    case 'kt-sleepy-sweet':
      return <Jiggly><div style={{filter: SHADOW}}><SleepyCraving size={760} /></div></Jiggly>;
    case 'kt-insulin-lock':
      return <Jiggly><div style={{filter: SHADOW}}><InsulinLock size={760} /></div></Jiggly>;
    case 'kt-stress-sugar':
      return <Jiggly><div style={{filter: SHADOW}}><StressVsSugar size={760} /></div></Jiggly>;
    case 'kt-tips':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <RelaxHead size={740} />},
            {word: 'TIDUR', frac: 0.3, node: <CalmSleeper size={720} />},
            {word: 'JALAN', frac: 0.6, node: <Walker size={740} />},
            {word: 'BAGI', frac: 0.85, node: <RelaxHead size={740} />},
          ]}
        />
      );
    case 'kt-nosleep-mg':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <CantSleep size={760} />},
            {word: 'PERLUKAN', frac: 0.7, node: <MgTile size={740} />},
          ]}
        />
      );
    case 'kt-calm-cortisol':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <CalmSleeper size={720} />},
            {word: 'BARULAH', frac: 0.6, node: <CortisolGauge size={740} level={0.12} />},
          ]}
        />
      );
    case 'dg-month':
      return <Jiggly><div style={{filter: SHADOW}}><MonthCalendar size={760} /></div></Jiggly>;
    case 'dg-bacteria':
      return <Jiggly><GutBacteria size={780} /></Jiggly>;
    case 'dg-day3':
      return <DayScene day="3"><FreshBreath size={700} /></DayScene>;
    case 'dg-day5':
      return <AcneFadeScene ctx={ctx} />;
    case 'dg-day15':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <DayScene day="15"><BloatedBelly size={700} /></DayScene>},
            {word: 'RINGAN', frac: 0.3, node: <DayScene day="15"><LightBelly size={700} /></DayScene>},
          ]}
        />
      );
    case 'dg-day25':
      return <DayScene day="25"><EnergyGauge size={700} level={1} /></DayScene>;
    case 'dg-happy-gut':
      return <Jiggly><div style={{filter: SHADOW}}><HappyGut size={760} /></div></Jiggly>;
    case 'dg-yogurt':
      return <Jiggly><div style={{filter: SHADOW}}><YogurtTempe size={760} /></div></Jiggly>;
    case 'dg-comfy':
      return <Jiggly><div style={{filter: SHADOW}}><ComfyWalk size={760} /></div></Jiggly>;
    case 'pk-s1':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <PhotoScene src="explainer/pentavite-kendur/simptom1a.jpg" />},
            {word: 'BUAH', frac: 0.3, node: <PhotoScene src="explainer/pentavite-kendur/simptom1b.jpg" sag />},
            {word: 'PERLUKAN', frac: 0.8, node: <Jiggly><CollagenHelix size={580} /></Jiggly>},
          ]}
        />
      );
    case 'pk-s2':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <PhotoScene src="explainer/pentavite-kendur/simptom2.jpg" />},
            {word: 'PERLUKAN', frac: 0.8, node: <Jiggly><CollagenHelix size={580} /></Jiggly>},
          ]}
        />
      );
    case 'pk-s3':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <PhotoScene src="explainer/pentavite-kendur/simptom3.jpg" />},
            {word: 'PERLUKAN', frac: 0.8, node: <Jiggly><CollagenHelix size={580} /></Jiggly>},
          ]}
        />
      );
    case 'pk-s4':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <PhotoScene src="explainer/pentavite-kendur/simptom4.jpg" />},
            {word: 'PERLUKAN', frac: 0.8, node: <Jiggly><CollagenHelix size={580} /></Jiggly>},
          ]}
        />
      );
    case 'pk-collagen-drop':
      return <Jiggly><div style={{filter: SHADOW}}><CollagenDrop size={760} /></div></Jiggly>;
    case 'pk-soup-fish':
      return <Jiggly><div style={{filter: SHADOW}}><SoupFishSkin size={760} /></div></Jiggly>;
    case 'pw-bumper-gunung':
      return <SeqScene ctx={ctx} items={[{frac: 0, node: <BumperDrop size={720} />}, {word: 'GUNUNG', frac: 0, node: <BustDrop size={720} />}]} />;
    case 'pw-popia-hormon':
      return <SeqScene ctx={ctx} items={[{frac: 0, node: <PopiaSkin size={720} />}, {word: 'HORMON', frac: 0, node: <HormoneStorm size={720} />}]} />;
    case 'pw-tired':
      return <Jiggly><div style={{filter: SHADOW}}><TiredDay size={720} /></div></Jiggly>;
    case 'pw-nenek':
      return <Jiggly><div style={{filter: SHADOW}}><NenekFeel size={720} /></div></Jiggly>;
    case 'pw-pill-magic':
      return <div style={{filter: SHADOW}}><PwPillMagic ctx={ctx} /></div>;
    case 'pw-pill-nolift':
      return <div style={{filter: SHADOW}}><PillNoLift size={720} /></div>;
    case 'pw-nutrients':
      return <div style={{filter: SHADOW}}><PwNutrients ctx={ctx} /></div>;
    case 'pw-blood-period':
      return <SeqScene ctx={ctx} items={[{frac: 0, node: <BloodCells size={720} />}, {word: 'PERIOD', frac: 0, node: <PeriodIron size={720} />}]} />;
    case 'pw-veg':
      return <Jiggly><div style={{filter: SHADOW}}><VeggieNine size={720} /></div></Jiggly>;
    case 'pw-kak':
      return <div style={{filter: SHADOW}}><PwKak ctx={ctx} /></div>;
    case 'pv-fe':
      return <SeqScene ctx={ctx} items={[{frac: 0, node: <TiredDay size={720} />}, {word: 'KURANG', frac: 0, node: <VitBottle t="Fe" c="#E5362F" sub="ZAT BESI" />}]} />;
    case 'pv-folik':
      return <SeqScene ctx={ctx} items={[{frac: 0, node: <PalePeriod size={720} />}, {word: 'KURANG', frac: 0, node: <VitBottle t="B9" c="#2E9E5B" sub="ASID FOLIK" />}]} />;
    case 'pv-b6':
      return <SeqScene ctx={ctx} items={[{frac: 0, node: <MoodUpDown size={720} />}, {word: 'KURANG', frac: 0, node: <VitBottle t="B6" c="#FF8A3D" sub="VITAMIN B6" />}]} />;
    case 'pv-b12':
      return <SeqScene ctx={ctx} items={[{frac: 0, node: <SleptStillTired size={720} />}, {word: 'KURANG', frac: 0, node: <VitBottle t="B12" c="#F07EB0" sub="VITAMIN B12" />}]} />;
    case 'pv-pills':
      return <Jiggly><div style={{filter: SHADOW}}><PillBottles size={720} /></div></Jiggly>;
    case 'pv-14-veg':
      return <SeqScene ctx={ctx} items={[{frac: 0, node: <Nutrien14 size={720} />}, {word: 'BESI', frac: 0, node: <PvNutrientsPop ctx={ctx} />}, {word: 'SEMBILAN', frac: 0, node: <PvVegPop ctx={ctx} />}]} />;
    case 'pm-young':
      return <SeqScene ctx={ctx} items={[{frac: 0, node: <YoungSalute size={720} />}, {word: 'ADIK', frac: 0, node: <PmBalloon ctx={ctx} />}]} />;
    case 'pm-quiet':
      return <div style={{filter: SHADOW}}><MorningSad size={740} /></div>;
    case 'pm-peak':
      return <div style={{filter: SHADOW}}><MorningPeak size={720} /></div>;
    case 'pm-zinc-leak':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <StressHead size={700} />},
            {word: 'TIDUR', frac: 0, node: <SleeplessClock size={700} />},
            {word: 'MAKAN', frac: 0, node: <JunkFood size={700} />},
            {word: 'ZINK', frac: 0, node: <ZincTank size={700} level={0.12} />},
          ]}
        />
      );
    case 'pm-steak':
      return <Jiggly><div style={{filter: SHADOW}}><SteakOyster size={720} /></div></Jiggly>;
    case 'pm-perks':
      return <div style={{filter: SHADOW}}><PmPerks ctx={ctx} /></div>;
    case 'pm-tiles':
      return <div style={{filter: SHADOW}}><PmTiles ctx={ctx} /></div>;
    case 'pm-signal':
      return <div style={{filter: SHADOW}}><PmSignal ctx={ctx} /></div>;
    case 'fl-sky':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <FloaterSky size={720} />},
            {word: 'DALAM', frac: 0, node: <EyeSection size={740} worms />},
          ]}
        />
      );
    case 'fl-balloon':
      return <div style={{filter: SHADOW}}><JellyEyeBalloon size={700} /></div>;
    case 'fl-threads':
      return <div style={{filter: SHADOW}}><FlThreads ctx={ctx} /></div>;
    case 'fl-shadow':
      return <div style={{filter: SHADOW}}><FlShadow ctx={ctx} /></div>;
    case 'fl-bright':
      return <div style={{filter: SHADOW}}><FloaterSky size={720} dark={0.75} /></div>;
    case 'fl-age':
      return <div style={{filter: SHADOW}}><FlAge ctx={ctx} /></div>;
    case 'fl-doctor':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <NutriNotCure size={720} />},
            {word: 'KALAU', frac: 0, node: <EyeDoctor size={720} />},
          ]}
        />
      );
    case 'fl-nutri':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <Hourglass size={720} />},
            {word: 'NUTRISI', frac: 0, node: <Jiggly><HappyEye size={720} /></Jiggly>},
          ]}
        />
      );
    case 'pg-bite':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <PgBitePhoto ctx={ctx} src="explainer/pentavite-geram/gigit.jpg" nyamWord="TENGOK" />},
            {word: 'RASA', frac: 0, node: <PgBitePhoto ctx={ctx} src="explainer/pentavite-geram/gigit-lengan.jpg" nyamWord="GIGIT" />},
          ]}
        />
      );
    case 'pg-crazy':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <PgBitePhoto ctx={ctx} src="explainer/pentavite-geram/gigit-lengan.jpg" />},
            {word: 'GILA', frac: 0, node: <div style={{filter: SHADOW}}><PgCrazy ctx={ctx} /></div>},
          ]}
        />
      );
    case 'pg-dopamine':
      return <div style={{filter: SHADOW}}><PgDopamine ctx={ctx} /></div>;
    case 'pg-balance':
      return <div style={{filter: SHADOW}}><PgBalance ctx={ctx} /></div>;
    case 'pg-lovebrain':
      return <div style={{filter: SHADOW}}><LoveBrain size={720} /></div>;
    case 'pg-sofa':
      return <div style={{filter: SHADOW}}><SofaTired size={720} /></div>;
    case 'pg-tired':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <HeartStill size={720} />},
            {word: 'PENAT', frac: 0, node: <TiredDay size={720} />},
            {word: 'MOOD', frac: 0, node: <MoodUpDown size={720} />},
          ]}
        />
      );
    case 'pg-nutrients':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <NutriLow size={720} />},
            {word: 'BESI', frac: 0, node: <div style={{filter: SHADOW}}><PgNutrients ctx={ctx} /></div>},
          ]}
        />
      );
    case 'pg-14-veg':
      return <SeqScene ctx={ctx} items={[{frac: 0, node: <Nutrien14 size={720} />}, {word: 'SEMBILAN', frac: 0, node: <PgVegPop ctx={ctx} />}]} />;
    case 'pg-hug':
      return <Jiggly><div style={{filter: SHADOW}}><CoupleHug size={720} /></div></Jiggly>;
    case 'lq-blur':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <div style={{filter: SHADOW}}><Mushaf size={720} /></div>},
            {word: 'BERBAYANG', frac: 0, node: <Jiggly><div style={{filter: SHADOW}}><Mushaf size={720} blur={1} /></div></Jiggly>},
          ]}
        />
      );
    case 'lq-close':
      return <Jiggly><div style={{filter: SHADOW}}><MushafClose size={720} /></div></Jiggly>;
    case 'lq-sore':
      return <Jiggly><div style={{filter: SHADOW}}><SoreEye size={720} /></div></Jiggly>;
    case 'lq-juz':
      return <Jiggly><div style={{filter: SHADOW}}><JuzukHeavy size={720} /></div></Jiggly>;
    case 'lq-glasses':
      return <Jiggly><div style={{filter: SHADOW}}><GlassesNutri size={720} stage={0} /></div></Jiggly>;
    case 'lq-glasses-ok':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <Jiggly><div style={{filter: SHADOW}}><GlassesNutri size={720} stage={0} /></div></Jiggly>},
            {word: 'TAPI', frac: 0, node: <Jiggly><div style={{filter: SHADOW}}><GlassesNutri size={720} stage={1} /></div></Jiggly>},
          ]}
        />
      );
    case 'lq-nolutein':
      return <Jiggly><div style={{filter: SHADOW}}><NoLuteinBody size={720} /></div></Jiggly>;
    case 'lq-feed':
      return <Jiggly><div style={{filter: SHADOW}}><EyeFeed size={720} /></div></Jiggly>;
    case 'lq-subuh':
      return <Jiggly><div style={{filter: SHADOW}}><SubuhRead size={720} /></div></Jiggly>;
    case 'lq-tadarus':
      return <Jiggly><div style={{filter: SHADOW}}><Tadarus size={720} /></div></Jiggly>;
    case 'bs-jemaah':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <Jiggly><div style={{filter: SHADOW}}><JemaahSemut size={720} /></div></Jiggly>},
            {word: 'TUNGGU', frac: 0, node: <Jiggly><div style={{filter: SHADOW}}><KakiTunggu size={720} /></div></Jiggly>},
          ]}
        />
      );
    case 'bs-tvsemut':
      return <Jiggly><div style={{filter: SHADOW}}><TvSemutStool size={720} /></div></Jiggly>;
    case 'bs-wire':
      return <div style={{filter: SHADOW}}><BsWire ctx={ctx} /></div>;
    case 'bs-btiles':
      return <div style={{filter: SHADOW}}><BsTiles ctx={ctx} /></div>;
    case 'bs-drain':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <Jiggly><div style={{filter: SHADOW}}><BDissolve size={720} /></div></Jiggly>},
            {word: 'BERPELUH', frac: 0, node: <Jiggly><div style={{filter: SHADOW}}><BDrain size={720} /></div></Jiggly>},
          ]}
        />
      );
    case 'bs-dry':
      return <Jiggly><div style={{filter: SHADOW}}><StokKering size={720} /></div></Jiggly>;
    case 'bs-pill':
      return <Jiggly><div style={{filter: SHADOW}}><BigPill size={720} /></div></Jiggly>;
    case 'bs-lemon':
      return <div style={{filter: SHADOW}}><BsLemon ctx={ctx} /></div>;
    case 'bs-bangun':
      return <Jiggly><div style={{filter: SHADOW}}><TerusBangun size={720} /></div></Jiggly>;
    case 'bs-salam':
      return <Jiggly><div style={{filter: SHADOW}}><Bersalam size={720} /></div></Jiggly>;
    case 'hf-karipap-licin':
      return <Jiggly><div style={{filter: SHADOW}}><HairyKaripap size={720} smooth /></div></Jiggly>;
    case 'hf-bird-licin':
      return <Jiggly><div style={{filter: SHADOW}}><BeardBird size={720} smooth /></div></Jiggly>;
    case 'hf-calf':
      return <Jiggly><div style={{filter: SHADOW}}><SmoothCalf size={720} /></div></Jiggly>;
    case 'hf-karipap':
      return <Jiggly><div style={{filter: SHADOW}}><HairyKaripap size={720} /></div></Jiggly>;
    case 'hf-bird':
      return <Jiggly><div style={{filter: SHADOW}}><BeardBird size={720} /></div></Jiggly>;
    case 'hf-symptom':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <HfPhoto src="explainer/hana-femme/pedih.jpg" tag="PEDIH & MERAH" />},
            {word: 'DAN', frac: 0.9, node: <HfPhoto src="explainer/hana-femme/gelap.jpg" tag="NAMPAK GELAP" color="#5B4636" />},
          ]}
        />
      );
    case 'hf-howto':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <HfPhoto src="explainer/hana-femme/sapu.jpg" tag="1. SAPU" color="#2F8FD0" />},
            {word: 'TUNGGU', frac: 0, node: <HfPhoto src="explainer/hana-femme/tunggu.jpg" tag="2. TUNGGU 5 MINIT" color="#E9A23B" />},
            {word: 'LAP', frac: 0, node: <HfPhoto src="explainer/hana-femme/lap.jpg" tag="3. LAP, TANGGAL!" color="#2E9E5B" />},
          ]}
        />
      );
    case 'hf-ouch2':
      return (
        <SeqScene
          ctx={ctx}
          items={[
            {frac: 0, node: <HfPhoto src="explainer/hana-femme/luka.jpg" tag="TERLUKA!" />},
            {word: 'KULIT', frac: 0, node: <Jiggly><ShaverOuch size={720} /></Jiggly>},
          ]}
        />
      );
    case 'hf-cactus':
      return <Jiggly><div style={{filter: SHADOW}}><KaktusPair size={720} /></div></Jiggly>;
    case 'hf-surface':
      return <div style={{filter: SHADOW}}><SurfaceCut size={720} /></div>;
    case 'hf-irritate':
      return <div style={{filter: SHADOW}}><HfPop ctx={ctx} words={['PEDIH', 'MERAH', 'GELAP']} render={(p) => <ShaveIrritation size={720} pop={p} />} /></div>;
    case 'hf-tube':
      return <Jiggly><div style={{filter: SHADOW}}><HanaTube size={720} /></div></Jiggly>;
    case 'hf-steps':
      return <div style={{filter: SHADOW}}><HfPop ctx={ctx} words={['SAPU', 'TUNGGU', 'LAP']} render={(p) => <ThreeSteps size={720} pop={p} />} /></div>;
    case 'hf-slow':
      return <Jiggly><div style={{filter: SHADOW}}><SlowGrow size={720} /></div></Jiggly>;
    case 'hf-ingredients':
      return <div style={{filter: SHADOW}}><HfPop ctx={ctx} words={['CENTELLA', 'NIACINAMIDE', 'GLYCERIN']} render={(p) => <IngredientBadges size={720} pop={p} />} /></div>;
    case 'hf-rose':
      return <Jiggly><div style={{filter: SHADOW}}><RoseScent size={720} /></div></Jiggly>;
    case 'hf-ouch':
      return <Jiggly><div style={{filter: SHADOW}}><ShaverOuch size={720} /></div></Jiggly>;
    case 'hf-price':
      return <div style={{filter: SHADOW}}><HfPop ctx={ctx} words={['DUA']} render={(p) => <BuyThree size={720} p={p[0]} />} /></div>;
    case 'hf-smooth':
      return <Jiggly><div style={{filter: SHADOW}}><SmoothPair size={720} /></div></Jiggly>;
    case 'hf-cta':
      return <Jiggly><div style={{filter: SHADOW}}><HanaCta size={720} /></div></Jiggly>;
    case 'jawline':
      return <JawlineScene ctx={ctx} />;
    case 'brain-focus':
      return <BrainScene ctx={ctx} mode="focus" />;
    case 'brain-oxygen':
      return <BrainScene ctx={ctx} mode="oxygen" />;
    case 'brain-fog':
      return <BrainScene ctx={ctx} mode="fog" />;
    case 'muscle-repair':
      return <ArmScene ctx={ctx} mode="repair" />;
    case 'muscle-grow':
      return <ArmScene ctx={ctx} mode="grow" />;
    case 'muscle-defined':
      return <ArmScene ctx={ctx} mode="defined" />;
    case 'energy-man':
      return <TiredManScene ctx={ctx} from={0.15} to={1} word="NAIK" />;
    case 'red-eye':
      return <RedEyeScene ctx={ctx} />;
    case 'no-glasses':
      return <NoGlassesScene ctx={ctx} />;
    case 'cone-rod':
      return <ConeRodScene ctx={ctx} />;
    case 'drink-water':
      return <DrinkWaterScene ctx={ctx} />;
    case 'liver-work':
      return <Jiggly><Liver size={760} mood="work" /></Jiggly>;
    case 'liver-tired':
      return <Jiggly><Liver size={760} mood="tired" /></Jiggly>;
    case 'liver-happy':
      return <Jiggly><Liver size={760} mood="happy" /></Jiggly>;
    case 'long-hair':
      return <LongHair ctx={ctx} />;
    case 'low-probiotic':
      return <LowProbioticScene ctx={ctx} />;
    case 'gut-good':
      return <Jiggly><GutBacteria size={780} goodOnly /></Jiggly>;
    case 'acne-face':
      return <AcneScene ctx={ctx} />;
    case 'stomach-acid':
      return <StomachAcidScene ctx={ctx} />;
    case 'man-boobs':
      return <Jiggly><ManBoobs size={800} /></Jiggly>;
    case 'belly-fat':
      return <Jiggly><BellyFat size={800} /></Jiggly>;
    case 'saggy-arm':
      return <Jiggly rot={-3}><SaggyArm size={780} /></Jiggly>;
    case 'eye-floaters':
      return <EyeFloaters ctx={ctx} />;
    case 'eye-screen':
      return <EyeScreen ctx={ctx} />;
    case 'eye-glare':
      return <EyeGlare ctx={ctx} />;
    case 'blur-center':
      return <BlurScene ctx={ctx} />;
    case 'week-1':
    case 'week-2':
    case 'week-3':
    case 'week-4':
      return <WeekCalendar week={Number(name.slice(5))} ctx={ctx} />;
  }
};
