// JASEU Hair Relaxing skit (talking hairbrush, curly bee monster): 7 AI clips (silences cut, 1.3x), no zoom,
// a real customer review over the review line, clean captions, watermark, disclaimer.
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useVideoConfig} from 'remotion';
import {Captions, Word, useMs} from '../ads/kit';
import {fontFamily} from '../fonts';
import {HEIGHT, WIDTH} from '../safe-zone';
import edit from '../../public/jaseu/edit.json';
import project from '../../public/jaseu/project.json';

export type JaseuProps = {watermark: string; disclaimer: string};

const WORDS = edit.words as Word[];
export const JASEU_DURATION_MS = edit.durationMs;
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
// no zoom asked for in this script: every scene keeps the whole frame
const TURNS: Turn[][] = project.clips.map((c) => [{text: c.line, fx: 0.5, fy: 0.5, s: 1}]);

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

// A real customer review (from the user), while she says "dalam review ramai dah bagi komen positif".
const REVIEWS = [{src: 'jaseu/img/review1.jpg', w: 1076, h: 476}];
const Reviews: React.FC<{len: number}> = ({len}) => {
  const {fps} = useVideoConfig();
  const ms = useMs();
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 300, gap: 26, flexDirection: 'column', backgroundColor: 'rgba(0,0,0,0.35)'}}>
      {REVIEWS.map((r, i) => {
        const frame = Math.round((ms / 1000) * fps); // frame inside the Sequence
        const p = spring({frame: frame - i * 6, fps, config: {damping: 14, stiffness: 140}});
        const out = interpolate(frame, [len - 6, len], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const width = 960;
        return (
          <Img key={r.src} src={staticFile(r.src)} style={{width, height: (width * r.h) / r.w, borderRadius: 24, boxShadow: '0 12px 40px rgba(0,0,0,0.6)', opacity: Math.min(p, out), transform: `scale(${interpolate(p, [0, 1], [0.85, 1])})`}} />
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------- the edit ---------- */

export const Jaseu: React.FC<JaseuProps> = ({watermark, disclaimer}) => {
  const {fps} = useVideoConfig();
  const f = (ms: number) => Math.round((ms / 1000) * fps);
  const reviewIn = t('dalam', 5) - 60;
  const reviewOut = edit.clips[5].endMs - 60;

  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      <SpeakerZoom>
        <OffthreadVideo src={staticFile('jaseu/edited.mp4')} />
      </SpeakerZoom>

      {/* customer review over "dalam review ramai dah bagi komen positif" */}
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
