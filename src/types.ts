import type {Caption} from '@remotion/captions';

export type SfxName = 'whoosh' | 'pop' | 'ding' | 'click' | 'impact' | 'riser' | 'sparkle' | 'boing';

export type SfxCue = {sfx: SfxName; atMs: number; volume?: number};

export type Callout = {
  text: string;
  emoji?: string;
  startMs: number;
  endMs: number;
  /** vertical position inside the safe area: top or middle */
  position?: 'top' | 'middle' | 'lower';
  color?: string;
};

export type Zoom = {startMs: number; endMs: number; scale: number; /** zoom focus, % of frame */ originX?: number; originY?: number};

export type EmojiBurst = {emoji: string; startMs: number; endMs: number; count?: number};

export type EditPlan = {
  hook?: {text: string; startMs: number; endMs: number};
  callouts: Callout[];
  zooms: Zoom[];
  /** words (lowercase, no punctuation) to highlight in captions in the accent color */
  keywords: string[];
  cta?: {text: string; startMs: number};
  sfx: SfxCue[];
  bursts?: EmojiBurst[];
  /** spelling fixes for the transcript: lowercase word -> replacement */
  wordFixes?: Record<string, string>;
};

export type VideoMeta = {
  width: number;
  height: number;
  fps: number;
  durationInSeconds: number;
};

export type MainProps = {
  showSafeZone: boolean;
  captions: Caption[];
  meta: VideoMeta | null;
  /** Style 2 only: a voice-over file (under public/) to play instead of input.mp4's audio */
  audioSrc?: string;
  /** Style 2 only: caption file (under public/) to load instead of captions.json */
  captionsFile?: string;
  /** Style 2 only: a named plan from src/style2/plan2.ts PLANS (e.g. "velto") */
  planId?: string;
};
