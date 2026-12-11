import React from 'react';
import {AbsoluteFill} from 'remotion';
import {HEIGHT, SAFE, WIDTH} from '../safe-zone';

const shade = 'rgba(255,0,60,0.35)';
const label: React.CSSProperties = {
  position: 'absolute',
  color: 'white',
  fontFamily: 'sans-serif',
  fontSize: 30,
  fontWeight: 700,
  padding: 12,
};

/** Debug overlay: red = covered by TikTok / IG Reels UI. Off in the final render. */
export const SafeZoneOverlay: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div style={{position: 'absolute', top: 0, left: 0, width: WIDTH, height: SAFE.top, background: shade}}>
      <span style={label}>TOP UI (tabs / Reels header) – {SAFE.top}px</span>
    </div>
    <div style={{position: 'absolute', bottom: 0, left: 0, width: WIDTH, height: SAFE.bottom, background: shade}}>
      <span style={{...label, bottom: 0}}>BOTTOM UI (caption, audio, nav) – {SAFE.bottom}px</span>
    </div>
    <div style={{position: 'absolute', top: SAFE.top, right: 0, width: SAFE.right, height: HEIGHT - SAFE.top - SAFE.bottom, background: shade}} />
    <div style={{position: 'absolute', top: SAFE.top, left: 0, width: SAFE.left, height: HEIGHT - SAFE.top - SAFE.bottom, background: shade}} />
    <div style={{position: 'absolute', top: SAFE.top, left: SAFE.left, right: SAFE.right, bottom: SAFE.bottom, border: '4px dashed #00FF88'}} />
  </AbsoluteFill>
);
