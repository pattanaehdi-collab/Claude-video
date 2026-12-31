// Hiruscar acne pen skit ("Abang Rizal"): 7 AI clips (silences cut, 1.3x), zoom on the
// speaker in scenes 1, 2 and 4, acne pen b-roll, clean captions, watermark, disclaimer.
import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, interpolate, spring, staticFile, useVideoConfig} from 'remotion';
import {Captions, Word, useMs} from '../ads/kit';
import {fontFamily} from '../fonts';
import {HEIGHT, WIDTH} from '../safe-zone';
import edit from '../../public/acne/edit.json';
import project from '../../public/acne/project.json';

export type AcneProps = {watermark: string; disclaimer: string};

const WORDS = edit.words as Word[];
export const ACNE_DURATION_MS = edit.durationMs;
const SPEED = project.speed;
const BROLL_MS = 8042;
const clipStart = (c: number) => edit.clips[c].startMs;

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
  // ATV: she drives while talking to him
  [
    {text: 'Abang Rizal, dulu kalau sayang bawak motor mesti abang peluk saya!', fx: 0.46, fy: 0.23, s: 1.6},
    {text: 'Abang takut jerawat batu!', fx: 0.73, fy: 0.17, s: 1.6},
  ],
  [
    {text: 'Abang Rizal, kenapa kena pakai mask datang mall ni? COVID kan dah habis?', fx: 0.32, fy: 0.22, s: 1.6},
    {text: 'Saja nak tutup muka, nanti orang lain takut tengok muka sayang.', fx: 0.69, fy: 0.15, s: 1.6},
  ],
  // sofa: no zoom asked for
  [{text: project.clips[2].line, fx: 0.5, fy: 0.5, s: 1}],
  [
    {text: 'Saya bukannya takut isteri, tapi saya nak tegur muka jerawat dia, tapi saya takut dia merajuk!', fx: 0.2, fy: 0.22, s: 1.6},
    {text: 'Tak payahlah tegur direct. Belikan hadiah, lepas tu bagi kat dia. Cakap hadiah anniversary.', fx: 0.8, fy: 0.17, s: 1.6},
  ],
  // scenes 5-7: no zoom, keep the product in shot
  [{text: project.clips[4].line, fx: 0.5, fy: 0.5, s: 1}],
  [{text: project.clips[5].line, fx: 0.5, fy: 0.5, s: 1}],
  [{text: project.clips[6].line, fx: 0.5, fy: 0.5, s: 1}],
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
  const drift = SHOTS[k].s === 1 ? 1 : 1 + ((ms - SHOTS[k].at) / 1000) * 0.012;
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

export const Acne: React.FC<AcneProps> = ({watermark, disclaimer}) => {
  const {fps} = useVideoConfig();
  const f = (ms: number) => Math.round((ms / 1000) * fps);
  const brollIn = t('korang', 5) - 60;
  // the whole b-roll at 1.2x, or until the scene ends
  const brollOut = Math.min(brollIn + (BROLL_MS / SPEED), edit.clips[5].endMs - 60);
  
  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      <SpeakerZoom>
        <OffthreadVideo src={staticFile('acne/edited.mp4')} />
      </SpeakerZoom>

      {/* b-roll: dabbing the acne pen on her spots, from "korang guna pen ni" to the end of the line */}
      <Sequence from={f(brollIn)} durationInFrames={f(brollOut) - f(brollIn)}>
        <OffthreadVideo src={staticFile('acne/raw/broll.mp4')} muted playbackRate={SPEED}  style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </Sequence>

      <Captions words={WORDS} look="clean" />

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
