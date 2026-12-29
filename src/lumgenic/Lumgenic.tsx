import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, interpolate, spring, staticFile, useVideoConfig} from 'remotion';
import {Captions, Word, useMs} from '../ads/kit';
import {fontFamily} from '../fonts';
import {HEIGHT, WIDTH} from '../safe-zone';
import edit from '../../public/lumgenic/edit.json';
import project from '../../public/lumgenic/project.json';

// LUMGENIC 377 cleanser skit: 7 AI clips (silences cut, 1.3x), camera zooms in on whoever
// is talking, a face-washing b-roll, clean yellow/white captions, watermark and disclaimer.
// No stickers or sound effects (the user's call).

export type LumgenicProps = {watermark: string; disclaimer: string};

const WORDS = edit.words as Word[];
export const LUMGENIC_DURATION_MS = edit.durationMs;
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
    // no zoom here (user's call): the whole gym frame stays on screen
    {text: project.clips[2].line, fx: 0.5, fy: 0.5, s: 1},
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

export const Lumgenic: React.FC<LumgenicProps> = ({watermark, disclaimer}) => {
  const {fps} = useVideoConfig();
  const f = (ms: number) => Math.round((ms / 1000) * fps);
  const brollIn = t('guna', 5) - 60;
  const brollOut = t('insyaallah', 5) - 120;

  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      <SpeakerZoom>
        <OffthreadVideo src={staticFile('lumgenic/edited.mp4')} />
      </SpeakerZoom>

      {/* b-roll: washing her face with the cleanser, while she says "guna ni waktu cuci muka" */}
      <Sequence from={f(brollIn)} durationInFrames={f(brollOut) - f(brollIn)}>
        <OffthreadVideo src={staticFile('lumgenic/raw/c8.mp4')} muted playbackRate={1.3} startFrom={Math.round(0.3 * fps)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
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
