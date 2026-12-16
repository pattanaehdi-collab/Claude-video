import React, {useCallback, useMemo} from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from '../fonts';
import {SAFE, WIDTH, HEIGHT} from '../safe-zone';
import {cleanWord} from '../plan';
import {SoundEffects} from '../components/SoundEffects';
import {SafeZoneOverlay} from '../components/SafeZoneOverlay';
import type {MainProps} from '../types';
import {Captions2} from './Captions2';
import {NeonBackground} from './NeonBackground';
import {SceneItem} from './Elements';
import {THEMES} from './theme';
import {resolvePlan2} from './plan2';
import type {S2Scene} from './types';

const SRC = 'input.mp4';
const TRANSITION = 7; // frames of blur-fade between scenes

const Scene: React.FC<{scene: S2Scene; index: number; durationInFrames: number}> = ({scene, index, durationInFrames}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const theme = THEMES[scene.theme];
  const inP = index === 0 ? 1 : interpolate(frame, [0, TRANSITION], [0, 1], {extrapolateRight: 'clamp'});
  const card = {x: 540, y: 750, w: 820, h: 860, ...scene.card};
  const cardIn = spring({frame, fps, config: {damping: 14, stiffness: 160}});
  // Slow push-in keeps static shots alive
  const push = 1 + 0.04 * (frame / Math.max(1, durationInFrames));
  // B-roll clip from its own start point, or the main video at this scene's time
  const clip = scene.src ?? SRC;
  const trimBefore = Math.round((((scene.src ? scene.srcStartMs : scene.startMs) ?? 0) / 1000) * fps);

  return (
    <AbsoluteFill style={{opacity: inP, filter: inP < 1 ? `blur(${(1 - inP) * 18}px)` : undefined}}>
      {scene.video === 'full' ? (
        <AbsoluteFill style={{transform: `scale(${push})`}}>
          <OffthreadVideo muted src={staticFile(clip)} trimBefore={trimBefore || undefined} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          {/* bottom darkening so the caption reads over footage */}
          <AbsoluteFill style={{background: 'linear-gradient(0deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.45) 30%, rgba(0,0,0,0) 48%)'}} />
        </AbsoluteFill>
      ) : (
        <NeonBackground theme={theme} seed={`s${index}`} />
      )}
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
            src={staticFile(clip)}
            trimBefore={trimBefore || undefined}
            style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${push})`}}
          />
        </div>
      ) : null}
      {(scene.items ?? []).map((it, i) => (
        <SceneItem key={i} item={it} theme={theme} sceneStartMs={scene.startMs} />
      ))}
    </AbsoluteFill>
  );
};

export const Main2: React.FC<MainProps> = ({showSafeZone, captions: raw}) => {
  const {fps, durationInFrames} = useVideoConfig();
  const durationMs = (durationInFrames / fps) * 1000;
  const plan = useMemo(() => resolvePlan2(raw, durationMs), [raw, durationMs]);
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
      {/* Audio source: the original clip plays underneath every scene */}
      <OffthreadVideo src={staticFile(SRC)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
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
            position: 'absolute',
            top: HEIGHT - SAFE.bottom + 30,
            width: WIDTH,
            textAlign: 'center',
            fontFamily,
            fontWeight: 800,
            fontStyle: 'italic',
            fontSize: 30,
            color: 'rgba(255,255,255,0.22)',
          }}
        >
          {plan.handle}
        </div>
      ) : null}
      {plan.disclaimer ? (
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
          {plan.disclaimer}
        </div>
      ) : null}
      <Captions2 captions={captions} keywords={plan.keywords} wordsPerPage={plan.wordsPerPage ?? 3} accentAt={accentAt} />
      <SoundEffects cues={plan.sfx} />
      {showSafeZone ? <SafeZoneOverlay /> : null}
    </AbsoluteFill>
  );
};
