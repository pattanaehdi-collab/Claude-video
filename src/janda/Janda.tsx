// Hiruscar acne pen skit ("janda"): 8 AI clips (silences cut, 1.2x), smooth zoom on the speaker
// in scenes 1-6, acne pen b-roll in scene 7, clean captions, watermark, disclaimer.
import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, Easing, interpolate, staticFile, useVideoConfig} from 'remotion';
import {Captions, Word, useMs} from '../ads/kit';
import {fontFamily} from '../fonts';
import {HEIGHT, WIDTH} from '../safe-zone';
import edit from '../../public/janda/edit.json';
import project from '../../public/janda/project.json';

export type JandaProps = {watermark: string; disclaimer: string};

const WORDS = edit.words as Word[];
export const JANDA_DURATION_MS = edit.durationMs;
const SPEED = project.speed;
const BROLL_MS = 8042;
// scene changes land on a video frame: snap to it so the camera switches on the same frame as the picture
const clipStart = (c: number) => (Math.round((edit.clips[c].startMs * 30) / 1000) * 1000) / 30 - 1;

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
    {text: 'Perhatian! Sapa nak kahwin dengan bekas bini aku!', fx: 0.45, fy: 0.34, s: 2},
    {text: 'Sedihnya jadi janda ni!', fx: 0.72, fy: 0.39, s: 2},
  ],
  [
    {text: 'Kalau camtu abang ambil bekas bini saya. Kita tukar!', fx: 0.6, fy: 0.25, s: 1.5},
    {text: 'Ok deal!', fx: 0.19, fy: 0.29, s: 1.5},
  ],
  [
    {text: 'Sayang, tolonglah masak, abang lapar ni!', fx: 0.3, fy: 0.18, s: 1.5},
    {text: 'Nak makan order lah, malas lah nak masak!', fx: 0.86, fy: 0.29, s: 1.5},
    {text: 'Muka je cantik, tapi pemalas!', fx: 0.3, fy: 0.18, s: 1.5},
  ],
  [
    {text: 'Wow, banyaknya lauk! Rajin sayang masak!', fx: 0.75, fy: 0.33, s: 1.5},
    {text: 'Dah jadi tugas saya masak untuk abang.', fx: 0.32, fy: 0.2, s: 1.5},
    {text: 'Walaupun muka berjerawat, tapi rajin masak. Ni yang aku suka ni!', fx: 0.75, fy: 0.33, s: 1.5},
  ],
  [
    {text: 'Nah sayang, ambil RM4000 ni. Belilah skincare, bagi muka cantik tau.', fx: 0.73, fy: 0.2, s: 1.5},
    {text: 'Terima kasih, bang!', fx: 0.29, fy: 0.32, s: 1.5},
  ],
  [
    {text: 'Farhana, ajarlah aku, aku nak cantik untuk suami baru aku. Dia bagi aku duit RM4000 ni.', fx: 0.32, fy: 0.26, s: 1.5},
    {text: 'Wah, untungnya kau!', fx: 0.72, fy: 0.22, s: 1.5},
  ],
  // scenes 7-8: only Farhana talks, no zoom so the product stays in shot
  [{text: project.clips[6].line, fx: 0.5, fy: 0.5, s: 1}],
  [{text: project.clips[7].line, fx: 0.5, fy: 0.5, s: 1}],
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

const GLIDE_MS = 700; // length of each camera move
const FACE_Y = 0.34; // where the speaker's face sits on screen
const cam = (sh: Shot) => {
  // translate so the face lands at (centre, FACE_Y), clamped so no edge shows
  const tx = Math.min(0, Math.max(WIDTH - WIDTH * sh.s, WIDTH / 2 - sh.fx * WIDTH * sh.s));
  const ty = Math.min(0, Math.max(HEIGHT - HEIGHT * sh.s, HEIGHT * FACE_Y - sh.fy * HEIGHT * sh.s));
  return {tx, ty, s: sh.s};
};

const SpeakerZoom: React.FC<{children: React.ReactNode}> = ({children}) => {
  const ms = useMs();
  let k = 0;
  while (k + 1 < SHOTS.length && SHOTS[k + 1].at <= ms) k++;
  const cur = cam(SHOTS[k]);
  const prevShot = SHOTS[k - 1];
  // smooth moves: within a clip, a slow eased glide to the new speaker; on a new clip, a gentle
  // push-in from slightly wider
  const from = prevShot && prevShot.clip === SHOTS[k].clip ? cam(prevShot) : cam({...SHOTS[k], s: 1 + (SHOTS[k].s - 1) * 0.75});
  const p = interpolate(ms - SHOTS[k].at, [0, GLIDE_MS], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const drift = SHOTS[k].s === 1 ? 1 : 1 + ((ms - SHOTS[k].at) / 1000) * 0.006;
  const s = interpolate(p, [0, 1], [from.s, cur.s]) * drift;
  const tx = interpolate(p, [0, 1], [from.tx, cur.tx]) - (WIDTH * (drift - 1)) / 2;
  const ty = interpolate(p, [0, 1], [from.ty, cur.ty]) - (HEIGHT * FACE_Y * (drift - 1));
  return (
    <AbsoluteFill style={{transformOrigin: '0 0', transform: `translate(${Math.min(0, tx)}px, ${Math.min(0, ty)}px) scale(${s})`}}>
      {children}
    </AbsoluteFill>
  );
};

/* ---------- the edit ---------- */

export const Janda: React.FC<JandaProps> = ({watermark, disclaimer}) => {
  const {fps} = useVideoConfig();
  const f = (ms: number) => Math.round((ms / 1000) * fps);
  const brollIn = t('korang', 6) - 60;
  // the whole b-roll at 1.2x, or until the scene ends
  const brollOut = Math.min(brollIn + (BROLL_MS / SPEED), edit.clips[6].endMs - 60);
  
  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      <SpeakerZoom>
        <OffthreadVideo src={staticFile('janda/edited.mp4')} />
      </SpeakerZoom>

      {/* b-roll: dabbing the acne pen on her spots, from "korang guna pen ni" to the end of the line */}
      <Sequence from={f(brollIn)} durationInFrames={f(brollOut) - f(brollIn)}>
        <OffthreadVideo src={staticFile('janda/raw/broll.mp4')} muted playbackRate={SPEED}  style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </Sequence>

      <Captions words={WORDS} look="clean" clipEnds={edit.clips.map((c, i) => (i + 1 < edit.clips.length ? clipStart(i + 1) : c.endMs))} />

      {/* watermark under the captions + disclaimer */}
      <div style={{position: 'absolute', top: 1318, left: 120, right: 120, textAlign: 'center', color: 'white', fontFamily, fontWeight: 800, fontSize: 19, letterSpacing: 0.5, textTransform: 'uppercase', WebkitTextStroke: '3px black', paintOrder: 'stroke fill', textShadow: '0 1px 4px rgba(0,0,0,0.7)'}}>
        {watermark}
      </div>
      <div style={{position: 'absolute', bottom: 70, width: '100%', textAlign: 'center', fontFamily, fontWeight: 600, fontSize: 22, color: 'white', textShadow: '0 1px 4px rgba(0,0,0,0.9)'}}>
        {disclaimer}
      </div>
    </AbsoluteFill>
  );
};
