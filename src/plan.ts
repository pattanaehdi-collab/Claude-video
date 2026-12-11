import type {Caption} from '@remotion/captions';
import type {EditPlan, SfxCue, Zoom} from './types';

/**
 * Hand-tuned edit for this video. Fill this in after reading the transcript
 * (public/captions.json). Anything set here replaces the automatic version.
 */
// Video: mamak-stall comedy skit (8s). Girl orders mee goreng, camera pans to the
// makcik, who roasts the husband's curly blonde hair: "rambut macam Maggi".
// Beats (ms): order 520-3480 | pan ~3300 | "Okey, baik" 3480-4880 |
// "Kenapa..." 4880 | "Maggi" 6240 | laugh 6900-8040.
// Graphics sit low (above captions) so they never cover the faces.
export const MANUAL_PLAN: Partial<EditPlan> = {
  wordFixes: {mie: 'mee', maggie: 'Maggi'},
  hook: {text: 'Bila makcik kedai terlalu jujur 😂', startMs: 0, endMs: 3000},
  callouts: [
    {text: 'Mee goreng x2', emoji: '🍜', startMs: 2000, endMs: 3500, position: 'lower', color: '#FF8A00'},
    {text: 'Rambut Maggi?!', emoji: '🍜', startMs: 6240, endMs: 8040, position: 'lower', color: '#FF2D55'},
  ],
  zooms: [
    {startMs: 4880, endMs: 6200, scale: 1.08, originX: 55, originY: 30},
    {startMs: 6240, endMs: 8100, scale: 1.2, originX: 55, originY: 30},
  ],
  keywords: ['mee', 'goreng', 'mamak', 'maggi', 'rambut'],
  cta: undefined,
  bursts: [{emoji: '😂', startMs: 6700, endMs: 8040, count: 12}],
  sfx: [
    {sfx: 'impact', atMs: 0, volume: 0.45},
    {sfx: 'pop', atMs: 2000, volume: 0.6},
    {sfx: 'pop', atMs: 2640, volume: 0.45},
    {sfx: 'whoosh', atMs: 3150, volume: 0.4},
    {sfx: 'click', atMs: 4190, volume: 0.5},
    {sfx: 'riser', atMs: 5050, volume: 0.25},
    {sfx: 'impact', atMs: 6240, volume: 0.6},
    {sfx: 'boing', atMs: 6300, volume: 0.55},
    {sfx: 'sparkle', atMs: 6900, volume: 0.3},
  ],
};

const clean = (w: string) => w.toLowerCase().replace(/[^\p{L}\p{N}%]/gu, '');

type Sentence = {text: string; startMs: number; endMs: number; words: Caption[]};

export const splitSentences = (captions: Caption[]): Sentence[] => {
  const out: Sentence[] = [];
  let cur: Caption[] = [];
  const flush = () => {
    if (!cur.length) return;
    out.push({
      text: cur.map((c) => c.text).join('').trim(),
      startMs: cur[0].startMs,
      endMs: cur[cur.length - 1].endMs,
      words: cur,
    });
    cur = [];
  };
  captions.forEach((c, i) => {
    const next = captions[i + 1];
    cur.push(c);
    const endsSentence = /[.!?]$/.test(c.text.trim());
    const longPause = next && next.startMs - c.endMs > 600;
    if (endsSentence || longPause || cur.length >= 14) flush();
  });
  flush();
  return out;
};

/** Automatic edit derived from the transcript: hook, zoom punches, SFX, CTA. */
export const buildAutoPlan = (captions: Caption[], durationMs: number): EditPlan => {
  const sentences = splitSentences(captions);
  const sfx: SfxCue[] = [];
  const zooms: Zoom[] = [];

  const first = sentences[0];
  const hook = first
    ? {
        text: first.words.slice(0, 8).map((w) => w.text).join('').trim().replace(/[.,!?]$/, ''),
        startMs: 0,
        endMs: Math.min(Math.max(first.endMs, 2500), 4000),
      }
    : undefined;
  if (hook) sfx.push({sfx: 'impact', atMs: 0, volume: 0.6});

  // Punch-in zoom on every other sentence + whoosh on the cut (min 3.5s apart)
  let lastWhoosh = -Infinity;
  sentences.forEach((s, i) => {
    if (i > 0 && i % 2 === 1) zooms.push({startMs: s.startMs, endMs: s.endMs, scale: 1.12});
    if (i > 0 && s.startMs - lastWhoosh > 3500) {
      sfx.push({sfx: 'whoosh', atMs: Math.max(0, s.startMs - 150), volume: 0.35});
      lastWhoosh = s.startMs;
    }
  });

  // Numbers / prices / percentages get highlighted + a sparkle
  const keywords = new Set<string>();
  captions.forEach((c) => {
    if (/\d/.test(c.text) || /^rm\d*/i.test(clean(c.text))) {
      keywords.add(clean(c.text));
      sfx.push({sfx: 'sparkle', atMs: c.startMs, volume: 0.3});
    }
  });

  const last = sentences[sentences.length - 1];
  const cta =
    last && durationMs > 8000
      ? {text: 'Follow untuk tips lagi!', startMs: Math.max(last.startMs, durationMs - 3500)}
      : undefined;
  if (cta) sfx.push({sfx: 'ding', atMs: cta.startMs, volume: 0.5});

  return {hook, callouts: [], zooms, keywords: [...keywords], cta, sfx};
};

export const resolvePlan = (captions: Caption[], durationMs: number): EditPlan => ({
  ...buildAutoPlan(captions, durationMs),
  ...MANUAL_PLAN,
});

export const cleanWord = clean;
