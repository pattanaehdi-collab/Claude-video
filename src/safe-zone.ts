// Safe zones for a 1080x1920 vertical video, combining TikTok and Instagram Reels.
// We take the stricter value of the two platforms on each side.
//   TikTok: top ~150 (Following/For You tabs), bottom ~480 (caption, music, nav bar),
//           right ~140 (like/comment/share/profile column).
//   IG Reels: top ~250 (Reels header/camera), bottom ~500 (caption, audio, nav bar),
//             right ~130 (action column).
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const SAFE = {
  top: 260,
  bottom: 520,
  left: 70,
  right: 160,
} as const;

export const SAFE_RECT = {
  x: SAFE.left,
  y: SAFE.top,
  width: WIDTH - SAFE.left - SAFE.right, // 850
  height: HEIGHT - SAFE.top - SAFE.bottom, // 1140
};
