import React, {useCallback, useMemo} from 'react';
import {AbsoluteFill, Audio, Easing, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from '../fonts';
import {SAFE, WIDTH, HEIGHT} from '../safe-zone';
import {cleanWord} from '../plan';
import {SoundEffects} from '../components/SoundEffects';
import {SafeZoneOverlay} from '../components/SafeZoneOverlay';
import type {MainProps} from '../types';
import {Captions2} from './Captions2';
import {LabGrid, Microscope, SceneBackground} from './Backgrounds';
import {SceneItem} from './Elements';
import {THEMES, WIPE_COLOR} from './theme';
import {resolvePlan2} from './plan2';
import type {S2Scene} from './types';

const SRC = 'input.mp4';
const TRANSITION = 12; // frames of the mint wipe between scenes

/** Wavy edge of the mint wipe: y of the edge at x, for progress p (0 = bottom, 1 = past the top). */
const waveY = (x: number, p: number, frame: number) =>
  interpolate(p, [0, 1], [HEIGHT + 90, -90]) + Math.sin((x / WIDTH) * Math.PI * 3 + frame * 0.5) * 45;

/** The glowing liquid line riding on top of the wipe. */
const WipeEdge: React.FC<{p: number; frame: number}> = ({p, frame}) => {
  if (p <= 0 || p >= 1) return null;
  const pts: string[] = [];
  for (let x = 0; x <= WIDTH; x += 30) pts.push(`${x},${waveY(x, p, frame).toFixed(1)}`);
  const d = `M${pts.join(' L')}`;
  return (
    <svg width={WIDTH} height={HEIGHT} style={{position: 'absolute', filter: `drop-shadow(0 0 12px ${WIPE_COLOR}) drop-shadow(0 0 30px ${WIPE_COLOR})`}}>
      <path d={d} fill="none" stroke={WIPE_COLOR} strokeWidth={10} strokeLinecap="round" />
      <path d={d} fill="none" stroke="white" strokeWidth={3} opacity={0.8} />
    </svg>
  );
};

const Scene: React.FC<{scene: S2Scene; index: number; durationInFrames: number}> = ({scene, index, durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const theme = THEMES[scene.theme];
  // Mint wipe: the new scene is revealed from the bottom up behind a wavy liquid edge
  const wipeP =
    index === 0 ? 1 : interpolate(frame, [0, TRANSITION], [0, 1], {extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  let clip: string | undefined;
  if (wipeP < 1) {
    const pts: string[] = [`0px ${HEIGHT}px`, `${WIDTH}px ${HEIGHT}px`];
    for (let x = WIDTH; x >= 0; x -= 40) pts.push(`${x}px ${waveY(x, wipeP, frame).toFixed(1)}px`);
    clip = `polygon(${pts.join(', ')})`;
  }
  const card = {x: 540, y: 750, w: 820, h: 860, ...scene.card};
  const cardIn = spring({frame, fps, config: {damping: 14, stiffness: 160}});
  // Slow push-in keeps static shots alive
  const push = 1 + 0.04 * (frame / Math.max(1, durationInFrames));
  // B-roll clip from its own start point, or the main video at this scene's time
  const clipSrc = scene.src ?? SRC;
  const trimBefore = Math.round((((scene.src ? scene.srcStartMs : scene.startMs) ?? 0) / 1000) * fps);

  return (
    <AbsoluteFill>
    <AbsoluteFill style={{clipPath: clip, WebkitClipPath: clip}}>
      {scene.video === 'full' ? (
        <AbsoluteFill style={{transform: `scale(${push})`}}>
          <OffthreadVideo muted src={staticFile(clipSrc)} trimBefore={trimBefore || undefined} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          {/* bottom darkening so the caption reads over footage */}
          <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.45) 30%, rgba(0,0,0,0) 48%)'}} />
        </AbsoluteFill>
      ) : (
        <SceneBackground theme={theme} seed={`s${index}`} />
      )}
      {scene.lab ? <LabGrid color={theme.glow} /> : null}
      {scene.microscope ? <Microscope color={theme.glow} /> : null}
      {scene.video === 'card' ? (
        <div
          style={{
            position: 'absolute',
            left: card.x - card.w / 2,
            top: card.y - card.h / 2,
            width: card.w,
            height: card.h,
            borderRadius: 36,
            overflow: 'hidden',
            border: `5px solid ${theme.glow}`,
            boxShadow: `0 0 18px ${theme.glow}, 0 0 50px ${theme.glow}88, inset 0 0 22px ${theme.glow}66`,
            transform: `scale(${interpolate(cardIn, [0, 1], [0.88, 1])})`,
            opacity: Math.min(1, cardIn * 1.5),
          }}
        >
          <OffthreadVideo
            muted
            src={staticFile(clipSrc)}
            trimBefore={trimBefore || undefined}
            style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`}}
          />
        </div>
      ) : null}
      {(scene.items ?? []).map((it, i) => (
        <SceneItem key={i} item={it} theme={theme} sceneStartMs={scene.startMs} />
      ))}
    </AbsoluteFill>
    <WipeEdge p={wipeP} frame={frame} />
    </AbsoluteFill>
  );
};

export const Main2: React.FC<MainProps> = ({showSafeZone, captions: raw, audioSrc, planId}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const durationMs = (durationInFrames / fps) * 1000;
  const plan = useMemo(() => resolvePlan2(raw, durationMs, planId), [raw, durationMs, planId]);
  const captions = useMemo(() => {
    const fixes = plan.wordFixes ?? {};
    return raw.map((c) => {
      const fix = fixes[cleanWord(c.text)];
      if (!fix) return c;
      const lead = c.text.match(/^\s*/)?.[0] ?? '';
      const trail = c.text.trim().match(/[.,!?]+$/)?.[0] ?? '';
      return {...c, text: lead + fix + trail};
    });
  }, [raw, plan]);
  const accentAt = useCallback(
    (ms: number) => {
      const s = plan.scenes.find((sc) => ms >= sc.startMs && ms < sc.endMs) ?? plan.scenes[0];
      return THEMES[s?.theme ?? 'blue'].accent;
    },
    [plan],
  );

  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
      {/* Audio: a separate voice-over file, or the original clip playing underneath every scene */}
      {audioSrc ? (
        <Audio src={staticFile(audioSrc)} />
      ) : (
        <OffthreadVideo src={staticFile(SRC)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      )}
      {plan.scenes.map((s, i) => {
        const from = Math.round((s.startMs / 1000) * fps);
        const to = Math.min(durationInFrames, Math.round((s.endMs / 1000) * fps));
        if (to <= from) return null;
        // overlap into the next scene so the cross-blur has something under it
        const dur = to - from + (i < plan.scenes.length - 1 ? TRANSITION : 0);
        return (
          <Sequence key={i} from={from} durationInFrames={dur}>
            <Scene scene={s} index={i} durationInFrames={dur} />
          </Sequence>
        );
      })}
      {plan.handle ? (
        <div
          style={{
            // bottom-left, on the same row as the disclaimer
            position: 'absolute',
            top: HEIGHT - SAFE.bottom + 100,
            left: SAFE.left,
            fontFamily,
            fontWeight: 800,
            fontStyle: 'italic',
            fontSize: 32,
            color: 'rgba(255,255,255,0.55)',
            textShadow: '0 2px 8px rgba(0,0,0,0.6)',
          }}
        >
          {plan.handle}
        </div>
      ) : null}
      {plan.disclaimer || plan.timedDisclaimers ? (
        <div
          style={{
            position: 'absolute',
            top: HEIGHT - SAFE.bottom + 100,
            right: SAFE.right,
            width: 440,
            textAlign: 'right',
            fontFamily,
            fontWeight: 500,
            fontSize: 16,
            lineHeight: 1.35,
            color: 'rgba(255,255,255,0.55)',
          }}
        >
          {(() => {
            const ms = (frame / fps) * 1000;
            const t = plan.timedDisclaimers?.find((d) => ms >= d.startMs && ms < d.endMs);
            return t ? <span style={{color: 'rgba(255,255,255,0.85)', fontSize: 19}}>{t.text}</span> : plan.disclaimer;
          })()}
        </div>
      ) : null}
      <Captions2 captions={captions} keywords={plan.keywords} wordsPerPage={plan.wordsPerPage ?? 3} accentAt={accentAt} />
      <SoundEffects cues={plan.sfx} />
      {showSafeZone ? <SafeZoneOverlay /> : null}
    </AbsoluteFill>
  );
};
