// Retinol Peptide Lifting Pad skit ("nenek"): 7 AI clips (silences cut, 1.3x), zoom on the
// speaker in scenes 1, 2 and 4, toner pad b-roll, clean captions, watermark, disclaimer.
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useVideoConfig} from 'remotion';
import {Captions, Word, useMs} from '../ads/kit';
import {fontFamily} from '../fonts';
import {HEIGHT, WIDTH} from '../safe-zone';
import edit from '../../public/nenek/edit.json';
import project from '../../public/nenek/project.json';

export type NenekProps = {watermark: string; disclaimer: string};

const WORDS = edit.words as Word[];
export const NENEK_DURATION_MS = edit.durationMs;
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
    {text: 'Rina, malam esok abang ada dinner company. Ingat nak ajak sayang pergi.', fx: 0.25, fy: 0.33, s: 1.6},
    {text: 'Wah, lama tak pergi dinner tempat mewah!', fx: 0.74, fy: 0.38, s: 1.5},
    {text: 'Bersiap cantik-cantik tau, lepas habis kita pergi terus.', fx: 0.25, fy: 0.33, s: 1.6},
    {text: 'Ok abang!', fx: 0.74, fy: 0.38, s: 1.5},
  ],
  [
    {text: 'Cepatlah bersiap, kita dah lambat ni!', fx: 0.18, fy: 0.33, s: 1.7},
    {text: 'Jomlah, saya dah siap ni.', fx: 0.55, fy: 0.2, s: 1.3},
    {text: 'Aik. Muka tak nak mekap ke?!', fx: 0.18, fy: 0.33, s: 1.7},
    {text: 'Dah mekap lah. Jomlah pergi.', fx: 0.55, fy: 0.2, s: 1.3},
  ],
  // only the wife talks, no zoom asked for
  [{text: project.clips[2].line, fx: 0.5, fy: 0.5, s: 1}],
  [
    {text: 'Bro, ni sapa? Nenek kau ke? Kenapa tak ajak bini kau datang?', fx: 0.88, fy: 0.18, s: 1.5},
    {text: 'Woi, aku bini dia lah! Aku tampar kang!', fx: 0.5, fy: 0.24, s: 1.5},
    {text: 'Sorry, ingatkan nenek tadi.', fx: 0.88, fy: 0.18, s: 1.5},
  ],
  // scenes 5-7: no zoom in the script, keep the whole frame (product stays in shot)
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

/* ---------- review screenshots ---------- */

// Two real customer reviews (from the user), stacked, while she says "boleh baca sendiri review kat sini".
const REVIEWS = [
  {src: 'nenek/img/review1.jpg', w: 604, h: 509},
  {src: 'nenek/img/review2.jpg', w: 753, h: 505},
];
const Reviews: React.FC<{len: number}> = ({len}) => {
  const {fps} = useVideoConfig();
  const ms = useMs();
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 90, gap: 26, flexDirection: 'column', backgroundColor: 'rgba(0,0,0,0.35)'}}>
      {REVIEWS.map((r, i) => {
        const frame = Math.round((ms / 1000) * fps); // frame inside the Sequence
        const p = spring({frame: frame - i * 6, fps, config: {damping: 14, stiffness: 140}});
        const out = interpolate(frame, [len - 6, len], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const width = 700;
        return (
          <Img key={r.src} src={staticFile(r.src)} style={{width, height: (width * r.h) / r.w, borderRadius: 24, boxShadow: '0 12px 40px rgba(0,0,0,0.6)', opacity: Math.min(p, out), transform: `scale(${interpolate(p, [0, 1], [0.85, 1])})`}} />
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------- the edit ---------- */

export const Nenek: React.FC<NenekProps> = ({watermark, disclaimer}) => {
  const {fps} = useVideoConfig();
  const f = (ms: number) => Math.round((ms / 1000) * fps);
  const brollIn = t('selepas', 5) - 60;
  const brollOut = t('insyaallah', 5) - 120;
  const reviewIn = t('boleh', 6) - 60;
  const reviewOut = t('kalau', 6) - 100;

  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      <SpeakerZoom>
        <OffthreadVideo src={staticFile('nenek/edited.mp4')} />
      </SpeakerZoom>

      {/* b-roll: wiping the toner pad on her face, over "selepas cuci muka ... guna setiap hari" */}
      <Sequence from={f(brollIn)} durationInFrames={f(brollOut) - f(brollIn)}>
        <OffthreadVideo src={staticFile('nenek/raw/broll.mp4')} muted playbackRate={1.3}  style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </Sequence>

      {/* customer reviews over "boleh baca sendiri review kat sini", kept up through the price line */}
      <Sequence from={f(reviewIn)} durationInFrames={f(reviewOut) - f(reviewIn)}>
        <Reviews len={f(reviewOut) - f(reviewIn)} />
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
