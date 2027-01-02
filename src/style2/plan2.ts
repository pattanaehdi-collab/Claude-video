import type {Caption} from '@remotion/captions';
import {cleanWord, splitSentences} from '../plan';
import type {SfxCue} from '../types';
import {THEME_CYCLE} from './theme';
import {VELTO_PLAN} from './plans/velto';
import {VTEAY_PLAN} from './plans/vteay';
import {K2D3_PLAN} from './plans/k2d3';
import {VELTO2_PLAN} from './plans/velto2';
import {SINOCARE_PLAN} from './plans/sinocare';
import {MAGNESIUM_PLAN} from './plans/magnesium';
import {SHILAJIT_PLAN} from './plans/shilajit';
import {MAGNESIUM_WANITA_PLAN} from './plans/magnesiumWanita';
import {MAGNESIUM_HAZIQ_PLAN} from './plans/magnesiumHaziq';
import {MAGNESIUM_SIMPTOM_PLAN} from './plans/magnesiumSimptom';
import {HILLSIDE_PLAN} from './plans/hillside';
import {OMEGA_RAMBUT_PLAN} from './plans/omegaRambut';
import {MAGNESIUM_PUNGGUNG_PLAN} from './plans/magnesiumPunggung';
import {OMEGA_SIMPTOM_PLAN} from './plans/omegaSimptom';
import {PENTAVITE_KENDUR_PLAN} from './plans/pentaviteKendur';
import {BELLOSS_FIBER_PLAN} from './plans/bellossFiber';
import {KRIM_PINGGAN_PLAN} from './plans/krimPinggan';
import {KRIM_GENTLE_PLAN} from './plans/krimGentle';
import type {S2Scene, Style2Plan} from './types';

/**
 * Hand-tuned STYLE 2 edit for the current video (public/input.mp4).
 * Anything set here replaces the automatic version.
 *
 * Current video: 8s mamak skit. The footage sits in a neon card for the order,
 * goes full screen for the pan, then the roast gets a red neon scene.
 */
// Velto product script (skrip/velto-style2.md): replace the object below with VELTO_PLAN
// from './plans/velto' to render it.
export const STYLE2_MANUAL: Partial<Style2Plan> = {
  wordFixes: {mie: 'mee', maggie: 'Maggi'},
  keywords: ['makcik', 'mee', 'goreng', 'bungkus', 'rambut', 'maggi'],
  scenes: [
    {
      startMs: 0,
      endMs: 3400,
      theme: 'blue',
      video: 'card',
      card: {y: 740, w: 780, h: 820},
      items: [
        {type: 'pill', text: 'Mee goreng mamak', x: 350, y: 1210, atMs: 2000},
        {type: 'pill', text: 'x2 bungkus', x: 770, y: 1210, atMs: 2700},
      ],
    },
    {startMs: 3400, endMs: 4880, theme: 'purple', video: 'full'},
    {
      startMs: 4880,
      endMs: 9000,
      theme: 'red',
      video: 'card',
      card: {x: 400, y: 730, w: 540, h: 720},
      items: [
        {type: 'icon', name: 'question', x: 830, y: 490, size: 170, atMs: 5100},
        {type: 'icon', name: 'cross', x: 830, y: 810, size: 150, atMs: 6300, color: '#ff4d6d'},
        {type: 'pill', text: 'Rambut Maggi?!', x: 540, y: 1200, atMs: 6240, size: 42},
      ],
    },
  ],
  sfx: [
    {sfx: 'riser', atMs: 0, volume: 0.25},
    {sfx: 'pop', atMs: 2000, volume: 0.5},
    {sfx: 'pop', atMs: 2700, volume: 0.45},
    {sfx: 'whoosh', atMs: 3300, volume: 0.4},
    {sfx: 'whoosh', atMs: 4780, volume: 0.4},
    {sfx: 'click', atMs: 5100, volume: 0.45},
    {sfx: 'impact', atMs: 6240, volume: 0.55},
    {sfx: 'pop', atMs: 6300, volume: 0.5},
  ],
};

/**
 * Automatic STYLE 2 plan: one scene per sentence, cycling the neon colour themes.
 * Odd sentences show the footage in a neon card, even ones full screen; the last
 * 3 seconds become the Follow / "Link di bawah" end card. Numbers get a glow.
 */
export const buildAutoPlan2 = (captions: Caption[], durationMs: number): Style2Plan => {
  const sentences = splitSentences(captions);
  const scenes: S2Scene[] = [];
  const sfx: SfxCue[] = [];
  const ctaStart = durationMs > 10000 ? durationMs - 3000 : Infinity;

  let t = 0;
  sentences.forEach((s, i) => {
    const end = i === sentences.length - 1 ? durationMs : sentences[i + 1].startMs;
    const start = t;
    const stop = Math.min(end, ctaStart);
    if (stop <= start) return;
    scenes.push({
      startMs: start,
      endMs: stop,
      theme: THEME_CYCLE[i % THEME_CYCLE.length],
      video: i % 2 === 0 ? 'card' : 'full',
      card: {w: 820, h: 860, y: 750},
    });
    if (i > 0) sfx.push({sfx: 'whoosh', atMs: Math.max(0, start - 120), volume: 0.35});
    t = stop;
  });
  if (!scenes.length) scenes.push({startMs: 0, endMs: Math.min(durationMs, ctaStart), theme: 'blue', video: 'card'});
  if (Number.isFinite(ctaStart)) {
    scenes.push({startMs: ctaStart, endMs: durationMs, theme: 'purple', video: 'none', items: [{type: 'follow', atMs: ctaStart + 200}]});
    sfx.push({sfx: 'whoosh', atMs: ctaStart - 120, volume: 0.35}, {sfx: 'ding', atMs: ctaStart + 400, volume: 0.45});
  }

  const keywords = new Set<string>();
  captions.forEach((c) => {
    if (/\d/.test(c.text)) {
      keywords.add(cleanWord(c.text));
      sfx.push({sfx: 'sparkle', atMs: c.startMs, volume: 0.25});
    }
  });

  return {scenes, keywords: [...keywords], sfx, wordsPerPage: 3};
};

/** Named plans that a composition can pick with the planId prop. */
export const PLANS: Record<string, Partial<Style2Plan>> = {velto: VELTO_PLAN, vteay: VTEAY_PLAN, k2d3: K2D3_PLAN, velto2: VELTO2_PLAN, sinocare: SINOCARE_PLAN, magnesium: MAGNESIUM_PLAN, shilajit: SHILAJIT_PLAN, magnesiumWanita: MAGNESIUM_WANITA_PLAN, magnesiumHaziq: MAGNESIUM_HAZIQ_PLAN, magnesiumSimptom: MAGNESIUM_SIMPTOM_PLAN, hillside: HILLSIDE_PLAN, omegaRambut: OMEGA_RAMBUT_PLAN, magnesiumPunggung: MAGNESIUM_PUNGGUNG_PLAN, omegaSimptom: OMEGA_SIMPTOM_PLAN, krimGentle: KRIM_GENTLE_PLAN, pentaviteKendur: PENTAVITE_KENDUR_PLAN, bellossFiber: BELLOSS_FIBER_PLAN, krimPinggan: KRIM_PINGGAN_PLAN};

export const resolvePlan2 = (captions: Caption[], durationMs: number, planId?: string): Style2Plan => ({
  ...buildAutoPlan2(captions, durationMs),
  ...(planId && PLANS[planId] ? PLANS[planId] : STYLE2_MANUAL),
});
