import { afterEach, describe, expect, it, vi } from 'vitest';
import { DNAControls } from '../dnaControls.js';
import { GESTURES } from '../../handTracking/gestureDetector.js';

const run = (controls, seconds, fps) => {
  let state;
  for (let i = 0; i < Math.round(seconds * fps); i++) state = controls.update(1 / fps);
  return state;
};

afterEach(() => vi.restoreAllMocks());

describe('DNAControls.update', () => {
  it('moves the same amount in one second at 30, 60 and 144 fps', () => {
    const results = [30, 60, 144].map((fps) => {
      const c = new DNAControls();
      c.targetScale = 2.5;
      c.targetUnwindFactor = 1;
      return run(c, 1, fps);
    });
    for (const r of results.slice(1)) {
      expect(r.rotation.y).toBeCloseTo(results[0].rotation.y, 1);
      expect(r.scale).toBeCloseTo(results[0].scale, 2);
      expect(r.unwindFactor).toBeCloseTo(results[0].unwindFactor, 2);
    }
  });

  it('does not jump after a long pause between frames', () => {
    const a = new DNAControls();
    const b = new DNAControls();
    a.targetScale = b.targetScale = 3;
    a.update(5);
    b.update(0.1);
    expect(a.scale).toBeCloseTo(b.scale, 10);
  });

  it('clamps the pitch so the model cannot flip over', () => {
    const c = new DNAControls();
    c.targetRotation.x = 10;
    run(c, 2, 60);
    expect(c.rotation.x).toBeLessThanOrEqual(Math.PI / 2.2 + 1e-9);
  });

  it('does not auto-rotate while frozen', () => {
    const c = new DNAControls();
    c.processGesture({ gesture: GESTURES.FIST });
    const before = c.targetRotation.y;
    run(c, 1, 60);
    expect(c.targetRotation.y).toBe(before);
  });
});

describe('DNAControls.processGesture', () => {
  it('zooms with a pinch and keeps the scale inside its limits', () => {
    const c = new DNAControls();
    c.processGesture({ gesture: GESTURES.PINCH, details: { pinchDistance: 0.1 } });
    c.processGesture({ gesture: GESTURES.PINCH, details: { pinchDistance: 0.2 } });
    expect(c.targetScale).toBeCloseTo(1.35, 5);
    c.processGesture({ gesture: GESTURES.PINCH, details: { pinchDistance: 5 } });
    expect(c.targetScale).toBe(c.maxScale);
    c.processGesture({ gesture: GESTURES.PINCH, details: { pinchDistance: -5 } });
    expect(c.targetScale).toBe(c.minScale);
  });

  it('resets on thumbs up', () => {
    const c = new DNAControls();
    c.targetScale = 2;
    c.targetPosition = { x: 3, y: 2, z: 0 };
    c.processGesture({ gesture: GESTURES.THUMBS_UP });
    expect(c.targetScale).toBe(1);
    expect(c.targetPosition).toEqual({ x: 0, y: 0, z: 0 });
  });

  it('toggles unwind on a peace sign at most once per 1.2 seconds', () => {
    let now = 5000;
    vi.spyOn(performance, 'now').mockImplementation(() => now);
    const c = new DNAControls();
    const special = vi.fn();
    c.onSpecialAction = special;
    c.processGesture({ gesture: GESTURES.PEACE });
    now += 500;
    c.processGesture({ gesture: GESTURES.PEACE });
    expect(special).toHaveBeenCalledTimes(1);
    expect(c.targetUnwindFactor).toBe(1);
    now += 1000;
    c.processGesture({ gesture: GESTURES.PEACE });
    expect(special).toHaveBeenCalledTimes(2);
    expect(c.targetUnwindFactor).toBe(0);
  });

  it('pans with an open palm and keeps the model on screen', () => {
    const c = new DNAControls();
    c.processGesture({ gesture: GESTURES.OPEN_PALM, details: { palmCenter: { x: 0.5, y: 0.5, z: 0 } } });
    c.processGesture({ gesture: GESTURES.OPEN_PALM, details: { palmCenter: { x: -2, y: 0.5, z: 0 } } });
    expect(c.targetPosition.x).toBe(8);
  });
});
