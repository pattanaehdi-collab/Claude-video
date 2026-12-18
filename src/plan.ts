import type {Caption} from '@remotion/captions';
import type {EditPlan, SfxCue, Zoom} from './types';

/**
 * Hand-tuned edit for this video. Fill this in after reading the transcript
 * (public/captions.json). Anything set here replaces the automatic version.
 */
// Video: drama dialogue about marrying Ain (8s, 720x1280, 24fps).
// Shots: wide two-shot 0-1.4s, push-in to Mak Senah close-up 1.4-4.46s,
// hard cut to Farhan close-up 4.46-8.04s.
// Lines (ms): Mak 738-5026 "Farhan, kau bagi Mak masa 3 bulan, Mak tolong siapkan Ain cantik balik."
//             Farhan 5410-8023 "Baik Mak Senah, saya datang balik lepas 3 bulan."
// Close-ups fill the frame: 'lower' covers mouths and captions sit below the chin,
// so callouts use the 'header' slot above the heads (free once the hook ends).
// NOTE: "siapkan" is a guess: Whisper heard "suaian"/"So'a'in"; "Ain" is certain.
export const MANUAL_PLAN: Partial<EditPlan> = {
  wordFixes: {suaian: 'siapkan Ain'},
  hook: {text: 'Nak kahwin dengan Ain? 💍', startMs: 0, endMs: 2300},
  callouts: [
    {text: '3 bulan je!', emoji: '⏳', startMs: 2344, endMs: 4400, position: 'header', color: '#FF8A00'},
    {text: 'Janji 3 bulan', emoji: '🤝', startMs: 6900, endMs: 8040, position: 'header', color: '#2ECC71'},
  ],
  zooms: [
    {startMs: 2900, endMs: 4440, scale: 1.1, originX: 50, originY: 30},
    {startMs: 5410, endMs: 8100, scale: 1.08, originX: 50, originY: 30},
  ],
  keywords: ['3', 'bulan', 'ain', 'farhan', 'cantik'],
  cta: undefined,
  bursts: [{emoji: '💍', startMs: 7300, endMs: 8040, count: 8}],
  sfx: [
    {sfx: 'impact', atMs: 0, volume: 0.45},
    {sfx: 'pop', atMs: 2344, volume: 0.6},
    {sfx: 'riser', atMs: 3000, volume: 0.2},
    {sfx: 'whoosh', atMs: 4380, volume: 0.45},
    {sfx: 'pop', atMs: 6900, volume: 0.5},
    {sfx: 'ding', atMs: 7559, volume: 0.45},
    {sfx: 'sparkle', atMs: 7600, volume: 0.3},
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
