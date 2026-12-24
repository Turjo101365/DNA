/**
 * Synthetic MediaPipe hand landmarks (21 points, normalised screen coordinates, y grows downwards)
 * for an upright right hand, so the gesture rules can be tested without a camera.
 */
const FINGERS = {
  index: { x: 0.44, idx: [5, 6, 7, 8] },
  middle: { x: 0.5, idx: [9, 10, 11, 12] },
  ring: { x: 0.56, idx: [13, 14, 15, 16] },
  pinky: { x: 0.62, idx: [17, 18, 19, 20] },
};

const EXTENDED_Y = [0.7, 0.6, 0.55, 0.5]; // MCP, PIP, DIP, TIP
const CURLED_Y = [0.7, 0.62, 0.68, 0.72];

/** thumb: 'out' (extended sideways), 'up' (thumbs up), 'tucked' (across the palm) */
const THUMBS = {
  out: [[0.45, 0.85], [0.4, 0.8], [0.36, 0.75], [0.32, 0.7]],
  up: [[0.45, 0.85], [0.4, 0.8], [0.38, 0.68], [0.38, 0.6]],
  tucked: [[0.45, 0.85], [0.42, 0.8], [0.42, 0.74], [0.5, 0.76]],
};

export function makeHand({ index = false, middle = false, ring = false, pinky = false, thumb = 'tucked', offsetX = 0 } = {}) {
  const pts = Array.from({ length: 21 }, () => ({ x: 0, y: 0, z: 0 }));
  pts[0] = { x: 0.5, y: 0.9, z: 0 };
  THUMBS[thumb].forEach(([x, y], k) => (pts[1 + k] = { x, y, z: 0 }));
  const ext = { index, middle, ring, pinky };
  for (const [name, f] of Object.entries(FINGERS)) {
    const ys = ext[name] ? EXTENDED_Y : CURLED_Y;
    f.idx.forEach((i, k) => (pts[i] = { x: f.x, y: ys[k], z: 0 }));
  }
  return pts.map((p) => ({ ...p, x: p.x + offsetX }));
}

/** Thumb tip brought onto the index tip, everything else as an open palm */
export function makePinch() {
  const pts = makeHand({ index: true, middle: true, ring: true, pinky: true, thumb: 'out' });
  pts[4] = { x: pts[8].x + 0.01, y: pts[8].y + 0.02, z: 0 };
  return pts;
}
