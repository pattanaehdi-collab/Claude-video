import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, interpolate, spring, staticFile, useVideoConfig} from 'remotion';
import {
  BagCta, Captions, Card, Check, Flash, GREEN, INK, Label, Pill, Pop, RED, Rays, Shake, Sfx, Stamp, Word, YELLOW, useMs,
} from '../ads/kit';
import {fontFamily} from '../fonts';
import {HEIGHT, WIDTH} from '../safe-zone';
import edit from '../../public/lumgenic/edit.json';
import project from '../../public/lumgenic/project.json';

// LUMGENIC 377 cleanser skit: 7 AI clips (silences cut, 1.3x), camera zooms in on whoever
// is talking, scene-matched stickers, yellow/white captions, watermark and disclaimer.

export type LumgenicProps = {watermark: string; disclaimer: string};

const WORDS = edit.words as Word[];
export const LUMGENIC_DURATION_MS = edit.durationMs;
const clipStart = (c: number) => edit.clips[c].startMs;
const clipEnd = (c: number) => edit.clips[c].endMs;

const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}-]/gu, '');
const t = (text: string, clip: number, nth = 0) => {
  const hits = WORDS.filter((w) => w.clip === clip && norm(w.text) === text);
  const w = hits[nth] ?? hits[0];
  if (!w) throw new Error(`word not found: ${text} (clip ${clip})`);
  return w.startMs;
};

/* ---------- speaker zoom ---------- */

// Who talks in each clip, in order. `text` must match the script line word for word, so the
// turn's first word can be found; fx/fy is the speaker's face (fraction of the frame).
type Turn = {text: string; fx: number; fy: number; s: number};
const TURNS: Turn[][] = [
  [
    {text: 'Zarina, tengok kakak tiri awak tu. Anak dah enam orang, sibuk kerja jadi CEO, balik rumah sempat jaga anak, muka pun cantik.', fx: 0.33, fy: 0.25, s: 1.55},
    {text: 'Tak reti bersyukur!', fx: 0.76, fy: 0.55, s: 1.7},
    {text: 'Awak buat kerja rumah pun malas!', fx: 0.33, fy: 0.26, s: 1.6},
  ],
  [
    {text: 'Fuhh, banyak kerja aku hari ni, tapi badan kena jaga!', fx: 0.72, fy: 0.3, s: 1.35},
    {text: 'Anak enam orang patutnya muka macam susu expired. Pelik betul!', fx: 0.27, fy: 0.46, s: 1.6},
  ],
  [
    {text: 'Bang, kenapa mengintai kakak tiri saya tu? Saya ni abang tak nak tengok ke?!', fx: 0.3, fy: 0.5, s: 1.3},
    {text: 'Buat apa tengok sayang, tengok kakak tiri sayang lagi bagus, hehe!', fx: 0.32, fy: 0.22, s: 1.3},
    {text: 'Kurang ajar!', fx: 0.3, fy: 0.5, s: 1.5},
  ],
  [
    {text: 'Rajinnya dia workout petang-petang!', fx: 0.5, fy: 0.3, s: 1.12},
    {text: 'Awak tu, makan tidur je. Bila nak workout?!', fx: 0.42, fy: 0.28, s: 1.2},
  ],
  [
    {text: 'Kak Yati, apa rahsia kak muka cantik walaupun anak ramai?', fx: 0.3, fy: 0.25, s: 1.6},
    {text: 'Kau kena kahwin dengan suami kaya, haha. Gurau, gurau!', fx: 0.72, fy: 0.22, s: 1.6},
  ],
  [{text: project.clips[5].line, fx: 0.62, fy: 0.36, s: 1.22}],
  [{text: project.clips[6].line, fx: 0.62, fy: 0.32, s: 1.25}],
];

type Shot = {at: number; fx: number; fy: number; s: number; clip: number};
const SHOTS: Shot[] = TURNS.flatMap((turns, clip) => {
  const words = WORDS.filter((w) => w.clip === clip);
  let i = 0;
  return turns.map((turn) => {
    const at = i === 0 ? clipStart(clip) : words[i].startMs - 120;
    i += turn.text.split(/\s+/).length;
    return {at, fx: turn.fx, fy: turn.fy, s: turn.s, clip};
  });
});

const FACE_Y = 0.34; // where the speaker's face sits on screen
const cam = (sh: Shot) => {
  // translate so the face lands at (centre, FACE_Y), clamped so no edge shows
  const tx = Math.min(0, Math.max(WIDTH - WIDTH * sh.s, WIDTH / 2 - sh.fx * WIDTH * sh.s));
  const ty = Math.min(0, Math.max(HEIGHT - HEIGHT * sh.s, HEIGHT * FACE_Y - sh.fy * HEIGHT * sh.s));
  return {tx, ty, s: sh.s};
};

const SpeakerZoom: React.FC<{children: React.ReactNode}> = ({children}) => {
  const ms = useMs();
  const {fps} = useVideoConfig();
  let k = 0;
  while (k + 1 < SHOTS.length && SHOTS[k + 1].at <= ms) k++;
  const cur = cam(SHOTS[k]);
  const prevShot = SHOTS[k - 1];
  // within a clip, glide from the last speaker; on a new clip, punch in from wide
  const from = prevShot && prevShot.clip === SHOTS[k].clip ? cam(prevShot) : {tx: 0, ty: 0, s: 1 + (cur.s - 1) * 0.6};
  const p = spring({frame: ((ms - SHOTS[k].at) / 1000) * fps, fps, config: {damping: 15, stiffness: 120}});
  const drift = 1 + ((ms - SHOTS[k].at) / 1000) * 0.012;
  const s = interpolate(p, [0, 1], [from.s, cur.s]) * drift;
  const tx = interpolate(p, [0, 1], [from.tx, cur.tx]) - (WIDTH * (drift - 1)) / 2;
  const ty = interpolate(p, [0, 1], [from.ty, cur.ty]) - (HEIGHT * FACE_Y * (drift - 1));
  return (
    <AbsoluteFill style={{transformOrigin: '0 0', transform: `translate(${Math.min(0, tx)}px, ${Math.min(0, ty)}px) scale(${s})`}}>
      {children}
    </AbsoluteFill>
  );
};

/* ---------- scene icons ---------- */

/** Springs its children in at `at` (keeps their space before that). */
const Show: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const ms = useMs();
  const p = spring({frame: ((ms - at) / 1000) * 30, fps: 30, config: {damping: 10, stiffness: 240}});
  return <div style={{transform: `scale(${ms < at ? 0 : p})`}}>{children}</div>;
};

const Emoji: React.FC<{children: string; size?: number}> = ({children, size = 110}) => (
  <div style={{fontSize: size, lineHeight: 1, filter: 'drop-shadow(4px 6px 0 rgba(0,0,0,0.85))'}}>{children}</div>
);

const Chip: React.FC<{at: number; icon: string; label: string}> = ({at, icon, label}) => {
  const ms = useMs();
  const p = spring({frame: ((ms - at) / 1000) * 30, fps: 30, config: {damping: 11, stiffness: 220}});
  if (ms < at) return <div style={{height: 64}} />;
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 12, transform: `translateX(${(1 - p) * 70}px) scale(${0.6 + p * 0.4})`, opacity: Math.min(1, p * 1.5)}}>
      <div style={{fontSize: 46}}>{icon}</div>
      <div style={{fontSize: 42, fontWeight: 900, textTransform: 'uppercase'}}>{label}</div>
    </div>
  );
};

/** Milk carton that gets an EXPIRED stamp. */
const MilkCarton: React.FC<{stampAt: number}> = ({stampAt}) => {
  const ms = useMs();
  const p = spring({frame: ((ms - stampAt) / 1000) * 30, fps: 30, config: {damping: 10, stiffness: 260}});
  return (
    <div style={{position: 'relative', width: 200, height: 250}}>
      <svg width={200} height={250} viewBox="0 0 200 250">
        <path d="M50 70 L100 20 L150 70 Z" fill="#E0F2FE" stroke={INK} strokeWidth="8" strokeLinejoin="round" />
        <rect x="80" y="8" width="40" height="22" rx="4" fill="#60A5FA" stroke={INK} strokeWidth="7" />
        <rect x="50" y="70" width="100" height="170" rx="8" fill="white" stroke={INK} strokeWidth="8" />
        <rect x="50" y="120" width="100" height="60" fill="#60A5FA" stroke={INK} strokeWidth="6" />
        <text x="100" y="161" textAnchor="middle" fontFamily={fontFamily} fontWeight={900} fontSize="30" fill="white">SUSU</text>
      </svg>
      {ms >= stampAt ? (
        <div
          style={{
            position: 'absolute', left: -30, top: 110, transform: `rotate(-18deg) scale(${interpolate(p, [0, 1], [2.2, 1])})`, opacity: Math.min(1, p * 2),
            border: `6px solid ${RED}`, color: RED, background: 'rgba(255,255,255,0.92)', borderRadius: 12, padding: '2px 14px',
            fontFamily, fontWeight: 900, fontSize: 40, letterSpacing: 2,
          }}
        >
          EXPIRED
        </div>
      ) : null}
    </div>
  );
};

/** Dark spots that fade while a sparkle passes. */
const SpotFade: React.FC<{at: number}> = ({at}) => {
  const ms = useMs();
  const f = interpolate(ms, [at, at + 900], [1, 0.25], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const spots = [[60, 70, 14], [100, 55, 10], [130, 95, 12], [80, 115, 9], [150, 60, 8], [115, 135, 10]];
  return (
    <svg width={210} height={190} viewBox="0 0 210 190">
      <ellipse cx="105" cy="95" rx="92" ry="84" fill="#F5D0B5" stroke={INK} strokeWidth="8" />
      {spots.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#8B5A3C" opacity={f} />)}
      <path d="M170 30 l6 16 16 6 -16 6 -6 16 -6 -16 -16 -6 16 -6z" fill={YELLOW} stroke={INK} strokeWidth="4" opacity={1 - f + 0.25} />
    </svg>
  );
};

const Bottle: React.FC = () => (
  <svg width={110} height={190} viewBox="0 0 110 190">
    <rect x="44" y="8" width="22" height="26" fill="white" stroke={INK} strokeWidth="6" />
    <path d="M66 14 h26" stroke={INK} strokeWidth="8" strokeLinecap="round" />
    <rect x="38" y="32" width="34" height="14" fill="#CBD5E1" stroke={INK} strokeWidth="6" />
    <rect x="14" y="46" width="82" height="136" rx="22" fill="white" stroke={INK} strokeWidth="7" />
    <text x="55" y="104" textAnchor="middle" fontFamily="Georgia, serif" fontSize="34" fill="#94A3B8">377</text>
    <rect x="30" y="118" width="50" height="6" rx="3" fill="#CBD5E1" />
    <rect x="34" y="132" width="42" height="6" rx="3" fill="#CBD5E1" />
  </svg>
);

/* ---------- the edit ---------- */

export const Lumgenic: React.FC<LumgenicProps> = ({watermark, disclaimer}) => {
  const {fps} = useVideoConfig();
  const f = (ms: number) => Math.round((ms / 1000) * fps);

  // beats (ms in the edited video)
  const bEnam = t('enam', 0);
  const bCeo = t('ceo', 0);
  const bJaga = t('jaga', 0);
  const bCantik = t('cantik', 0);
  const bSyukur = t('tak', 0);
  const bMalas = t('malas', 0);
  const bBadan = t('badan', 1);
  const bSusu = t('anak', 1);
  const bExpired = t('expired', 1);
  const bIntai = t('mengintai', 2);
  const bHehe = t('buat', 2);
  const bKurang = t('kurang', 2);
  const bWorkout = t('rajinnya', 3);
  const bMakan = t('makan', 3);
  const bTidur = t('tidur', 3);
  const bRahsia = t('rahsia', 4);
  const bKaya = t('suami', 4);
  const bGurau = t('gurau', 4);
  const bGuna = t('guna', 5);
  const bHari = t('setiap', 5);
  const bInsya = t('insyaallah', 5);
  const bCerah = t('cerah', 5);
  const bDark = t('dark', 5);
  const bHarga = t('harga', 6);
  const bTiga = t('beli', 6);
  const bGlow = t('glowing', 6);
  const bSuami = t('suami', 6);
  const bBoleh = t('boleh', 6);
  const bLink = t('link', 6);
  const brollIn = bGuna - 60;
  const brollOut = bInsya - 120;

  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      <SpeakerZoom>
        <OffthreadVideo src={staticFile('lumgenic/edited.mp4')} />
      </SpeakerZoom>

      {/* b-roll: washing her face with the cleanser, while she says "guna ni waktu cuci muka" */}
      <Sequence from={f(brollIn)} durationInFrames={f(brollOut) - f(brollIn)}>
        <OffthreadVideo src={staticFile('lumgenic/raw/c8.mp4')} muted playbackRate={1.3} startFrom={Math.round(0.3 * fps)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </Sequence>
      <Flash at={brollIn} />
      <Flash at={brollOut} />

      {/* 1 · suami banding dengan kakak tiri */}
      <Pop from={bEnam - 150} to={bSyukur - 150} x={650} y={960} rotate={3}>
        <Card pad={24}>
          <Pill bg={RED}>Kakak tiri</Pill>
          <div style={{display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-start', marginTop: 6}}>
            <Chip at={bEnam - 100} icon="👶" label="Anak 6" />
            <Chip at={bCeo - 100} icon="💼" label="CEO" />
            <Chip at={bJaga - 100} icon="🏠" label="Jaga anak" />
            <Chip at={bCantik - 100} icon="✨" label="Cantik" />
          </div>
        </Card>
      </Pop>
      <Pop from={bSyukur - 100} to={bMalas - 500} x={720} y={290} rotate={8} burst={RED}>
        <Emoji size={150}>🙄</Emoji>
      </Pop>
      <Pop from={bMalas - 150} to={clipEnd(0) - 40} x={560} y={900} rotate={-4} burst={false}>
        <div style={{position: 'relative', width: 380, height: 120}}>
          <Stamp at={bMalas - 150} text="Malas!" />
        </div>
      </Pop>

      {/* 2 · badan kena jaga / susu expired */}
      <Pop from={bBadan - 150} to={bSusu - 150} x={420} y={1070} rotate={-3}>
        <Card bg={YELLOW}>
          <Label size={52}>💪 Badan kena jaga</Label>
        </Card>
      </Pop>
      <Pop from={bSusu - 50} to={clipEnd(1) - 40} x={780} y={300} rotate={6} burst={RED}>
        <MilkCarton stampAt={bExpired - 100} />
      </Pop>

      {/* 3 · mengintai di gym */}
      <Pop from={bIntai - 150} to={bHehe - 150} x={640} y={330} rotate={6}>
        <Emoji size={150}>👀</Emoji>
      </Pop>
      <Pop from={bHehe - 100} to={bKurang - 150} x={680} y={330} rotate={-6}>
        <Emoji size={150}>😏</Emoji>
      </Pop>
      <Pop from={bKurang - 120} to={clipEnd(2) - 40} x={400} y={1080} rotate={-4} burst={RED}>
        <Shake at={bKurang}>
          <div style={{position: 'relative', width: 470, height: 120}}>
            <Stamp at={bKurang - 120} text="Kurang ajar!" />
          </div>
        </Shake>
      </Pop>

      {/* 4 · workout vs makan tidur */}
      <Pop from={bWorkout - 150} to={bMakan - 300} x={480} y={1000} rotate={3}>
        <Card>
          <Label size={48}>🏋️ Workout</Label>
          <Pill bg={GREEN}>Petang-petang</Pill>
        </Card>
      </Pop>
      <Pop from={bMakan - 120} to={clipEnd(3) - 40} x={60} y={980} rotate={-3} burst={RED}>
        <Card>
          <div style={{display: 'flex', gap: 18}}>
            <Emoji size={90}>🍗</Emoji>
            <Show at={bTidur - 100}><Emoji size={90}>😴</Emoji></Show>
          </div>
          <Label size={44}>Makan · Tidur</Label>
        </Card>
      </Pop>

      {/* 5 · apa rahsia? suami kaya, gurau */}
      <Pop from={bRahsia - 150} to={bKaya - 150} x={620} y={1060} rotate={4}>
        <Card bg={YELLOW}>
          <Label size={56}>🤫 Rahsia?</Label>
        </Card>
      </Pop>
      <Pop from={bKaya - 100} to={bGurau - 100} x={70} y={1060} rotate={-4}>
        <Card>
          <Label size={50}>💰 Suami kaya?</Label>
        </Card>
      </Pop>
      <Pop from={bGurau - 100} to={clipEnd(4) - 40} x={90} y={1060} rotate={3}>
        <Card bg={YELLOW}>
          <Label size={50}>Gurau je 😂</Label>
        </Card>
      </Pop>

      {/* 6 · cara guna + kesan */}
      <Pop from={brollIn + 100} to={brollOut - 60} x={60} y={330} rotate={-3}>
        <Card>
          <Label size={44}>Guna masa cuci muka</Label>
          <div style={{display: 'flex', gap: 10}}>
            <Pill bg={GREEN}>Pagi</Pill>
            <Pill bg={INK}>Malam</Pill>
          </div>
        </Card>
      </Pop>
      <Pop from={bHari - 100} to={brollOut - 60} x={600} y={820} rotate={4} burst={GREEN}>
        <Card bg={YELLOW} pad={18}>
          <Label size={44}>📅 Setiap hari</Label>
        </Card>
      </Pop>
      <Pop from={bInsya - 60} to={clipEnd(5) - 40} x={60} y={720} rotate={-3}>
        <Rays size={560} color="#FDE68A" />
        <Card pad={22}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <Bottle />
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 6}}>
              <div style={{fontSize: 30, letterSpacing: 4}}>LUMGENIC</div>
              <div style={{fontSize: 40, lineHeight: 1}}>377</div>
              <Pill bg={INK}>Facial cleanser</Pill>
            </div>
          </div>
          <div style={{display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start', marginTop: 6}}>
            <Check label="Kulit nampak cerah" at={bCerah - 120} />
            <Check label="Dark spot pudar" at={bDark - 120} />
          </div>
          <div style={{fontSize: 22, fontWeight: 700, color: '#555'}}>*Hasil berbeza ikut individu</div>
        </Card>
      </Pop>
      <Pop from={bDark - 100} to={clipEnd(5) - 40} x={760} y={330} rotate={6} burst={false}>
        <SpotFade at={bDark + 200} />
      </Pop>

      {/* 7 · harga, beli 3, glowing, beg kuning */}
      <Pop from={bHarga - 150} to={bGlow - 200} x={60} y={720} rotate={-3} burst={RED}>
        <Card>
          <Label size={40}>Harga</Label>
          <div style={{fontFamily, fontWeight: 900, fontSize: 110, lineHeight: 1, color: RED, WebkitTextStroke: `6px ${INK}`, paintOrder: 'stroke fill'}}>&lt;RM10</div>
        </Card>
        {/* "beli 3" badge lands on the price card */}
        <Pop from={bTiga - 100} to={bGlow - 200} x={300} y={-70} rotate={12} burst={GREEN}>
          <div style={{background: GREEN, color: 'white', border: `6px solid ${INK}`, borderRadius: 999, padding: '10px 26px', fontFamily, fontWeight: 900, fontSize: 44, boxShadow: `6px 8px 0 ${INK}`}}>
            BELI 3 ✓
          </div>
        </Pop>
      </Pop>
      <Pop from={bGlow - 120} to={bBoleh - 150} x={480} y={890} rotate={4} burst="white">
        <Card bg={YELLOW}>
          <Label size={54}>✨ Glowing</Label>
          <Show at={bSuami - 100}><Pill bg={RED}>Suami setia 😍</Pill></Show>
        </Card>
      </Pop>
      <Pop from={bLink - 250} to={LUMGENIC_DURATION_MS + 500} x={70} y={760} rotate={-3}>
        <Rays size={560} />
        <BagCta />
      </Pop>

      <Captions words={WORDS} />

      {/* watermark + disclaimer */}
      <div style={{position: 'absolute', top: 1392, left: 80, right: 170, textAlign: 'center', color: 'rgba(255,255,255,0.8)', fontFamily, fontWeight: 700, fontSize: 28, letterSpacing: 1, textShadow: '0 2px 6px rgba(0,0,0,0.8)'}}>
        {watermark}
      </div>
      <div style={{position: 'absolute', bottom: 70, width: '100%', textAlign: 'center', fontFamily, fontWeight: 600, fontSize: 22, color: 'white', textShadow: '0 1px 4px rgba(0,0,0,0.9)'}}>
        {disclaimer}
      </div>

      {/* sound effects */}
      <Sfx at={0} name="whoosh" volume={0.25} />
      {[bEnam, bCeo, bJaga, bCantik].map((at, i) => <Sfx key={`c${i}`} at={at - 100} name="click" volume={0.35} />)}
      <Sfx at={bSyukur - 100} name="boing" volume={0.25} />
      <Sfx at={bMalas - 150} name="impact" volume={0.3} />
      <Sfx at={bBadan - 150} name="pop" volume={0.4} />
      <Sfx at={bExpired - 100} name="impact" volume={0.3} />
      <Sfx at={bIntai - 150} name="pop" volume={0.35} />
      <Sfx at={bHehe - 100} name="boing" volume={0.25} />
      <Sfx at={bKurang - 120} name="impact" volume={0.35} />
      <Sfx at={bWorkout - 150} name="pop" volume={0.4} />
      <Sfx at={bMakan - 120} name="boing" volume={0.25} />
      <Sfx at={bRahsia - 150} name="pop" volume={0.4} />
      <Sfx at={bKaya - 100} name="ding" volume={0.3} />
      <Sfx at={bGurau - 100} name="pop" volume={0.35} />
      <Sfx at={brollIn} name="whoosh" volume={0.3} />
      <Sfx at={brollOut} name="whoosh" volume={0.25} />
      <Sfx at={bInsya - 60} name="sparkle" volume={0.3} />
      {[bCerah, bDark].map((at, i) => <Sfx key={`d${i}`} at={at - 120} name="ding" volume={0.3} />)}
      <Sfx at={bHarga - 150} name="impact" volume={0.3} />
      <Sfx at={bTiga - 100} name="pop" volume={0.4} />
      <Sfx at={bGlow - 120} name="sparkle" volume={0.35} />
      <Sfx at={bLink - 250} name="sparkle" volume={0.35} />
    </AbsoluteFill>
  );
};
