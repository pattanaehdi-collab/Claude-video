import type {Caption} from '@remotion/captions';

export type SfxName = 'whoosh' | 'pop' | 'ding' | 'click' | 'impact' | 'riser' | 'sparkle';

export type SfxCue = {sfx: SfxName; atMs: number; volume?: number};

export type Callout = {
  text: string;
  emoji?: string;
  startMs: number;
  endMs: number;
  /** vertical position inside the safe area: top or middle */
  position?: 'top' | 'middle';
  color?: string;
};

export type Zoom = {startMs: number; endMs: number; scale: number};

export type EditPlan = {
  hook?: {text: string; startMs: number; endMs: number};
  callouts: Callout[];
  zooms: Zoom[];
  /** words (lowercase, no punctuation) to highlight in captions in the accent color */
  keywords: string[];
  cta?: {text: string; startMs: number};
  sfx: SfxCue[];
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
};
