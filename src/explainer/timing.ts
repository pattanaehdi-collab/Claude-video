import type {Caption} from '@remotion/captions';
import type {ExplainerConfig, Scene, TimedScene, TimedWord} from './types';

export const normWord = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\p{L}\p{N}]/gu, '');

const splitLines = (scene: Scene) =>
  scene.text
    .split('|')
    .map((l) => l.trim().split(/\s+/).filter(Boolean));

const LAST_SCENE_TAIL_MS = 1500;

/**
 * Turns the script into timed scenes.
 * - With captions (voiceover transcribed by whisper): each script word is matched, in order,
 *   to the spoken word, so the karaoke follows the voice. Small spelling differences are fine.
 * - Without: each scene gets a length from its word count (or `durationMs`).
 */
export const buildTimeline = (config: ExplainerConfig, captions: Caption[] | null): TimedScene[] => {
  const scenes = config.scenes;
  // absolute times for every word of every scene
  const abs: {at: number; end: number}[][][] = [];

  if (captions && captions.length) {
    const caps = captions
      .map((c) => ({n: normWord(c.text), s: c.startMs, e: c.endMs}))
      .filter((c) => c.n);
    let p = 0;
    let lastT = 0;
    for (const scene of scenes) {
      abs.push(
        splitLines(scene).map((line) =>
          line.map((w) => {
            const n = normWord(w);
            if (!n) return {at: lastT, end: lastT};
            let found = -1;
            for (let j = p; j < Math.min(caps.length, p + 5); j++) {
              const c = caps[j].n;
              if (c === n || (c.length >= 3 && (n.startsWith(c) || c.startsWith(n)))) {
                found = j;
                break;
              }
            }
            if (found < 0 && p < caps.length) found = p; // spelling differs: take the next spoken word
            if (found < 0) {
              lastT += 300; // script is longer than the voiceover
              return {at: lastT, end: lastT + 300};
            }
            p = found + 1;
            lastT = caps[found].s;
            return {at: caps[found].s, end: caps[found].e};
          }),
        ),
      );
    }
  } else {
    const wps = config.wordsPerSecond ?? 2.6;
    let t = 0;
    for (const scene of scenes) {
      const lines = splitLines(scene);
      const n = lines.flat().length || 1;
      const dur = scene.durationMs ?? Math.round(Math.max(1800, (n / wps) * 1000 + 900));
      const step = (dur - 900) / n;
      let k = 0;
      abs.push(
        lines.map((line) =>
          line.map(() => {
            const at = t + 150 + step * k++;
            return {at, end: at + step};
          }),
        ),
      );
      t += dur;
    }
  }

  const firstAt = (i: number) => abs[i].flat()[0]?.at ?? 0;
  const lastEnd = (i: number) => {
    const f = abs[i].flat();
    return f[f.length - 1]?.end ?? firstAt(i);
  };

  const starts = scenes.map((_, i) => (i === 0 ? 0 : Math.max(0, firstAt(i) - 120)));
  for (let i = 1; i < starts.length; i++) starts[i] = Math.max(starts[i], starts[i - 1] + 400);

  return scenes.map((scene, i) => {
    const startMs = starts[i];
    const endMs =
      i < scenes.length - 1
        ? starts[i + 1]
        : captions?.length
          ? lastEnd(i) + LAST_SCENE_TAIL_MS
          : startMs + (abs[i].flat().length ? lastEnd(i) - startMs + 600 : 2000);
    const lines: TimedWord[][] = splitLines(scene).map((line, li) =>
      line.map((text, wi) => ({text, atMs: abs[i][li][wi].at - startMs})),
    );
    return {
      index: i,
      scene,
      startMs,
      endMs,
      lines,
      spokenStartMs: firstAt(i) - startMs,
      spokenEndMs: lastEnd(i) - startMs,
    };
  });
};
