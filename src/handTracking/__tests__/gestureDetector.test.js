import { describe, expect, it } from 'vitest';
import {
  GESTURES,
  detectHandGesture,
  detectMultiHandGesture,
  getDistance,
  getHandScale,
  isFingerExtended,
  isThumbExtended,
} from '../gestureDetector.js';
import { makeHand, makePinch } from './handFixtures.js';

describe('geometry helpers', () => {
  it('measures 2D distance and ignores z unless asked', () => {
    const a = { x: 0, y: 0, z: 0 };
    const b = { x: 3, y: 4, z: 12 };
    expect(getDistance(a, b)).toBe(5);
    expect(getDistance(a, b, true)).toBe(13);
  });

  it('falls back to a small hand scale when wrist and knuckle overlap', () => {
    const pts = makeHand();
    pts[9] = { ...pts[0] };
    expect(getHandScale(pts)).toBe(0.1);
  });

  it('tells extended fingers from curled ones', () => {
    const pts = makeHand({ index: true });
    expect(isFingerExtended(pts, 8, 6, 5)).toBe(true);
    expect(isFingerExtended(pts, 12, 10, 9)).toBe(false);
  });

  it('tells an extended thumb from a tucked one', () => {
    expect(isThumbExtended(makeHand({ thumb: 'out' }))).toBe(true);
    expect(isThumbExtended(makeHand({ thumb: 'tucked' }))).toBe(false);
  });
});

describe('detectHandGesture', () => {
  const cases = [
    ['an open palm', makeHand({ index: true, middle: true, ring: true, pinky: true, thumb: 'out' }), GESTURES.OPEN_PALM],
    ['a fist', makeHand(), GESTURES.FIST],
    ['a pointing index finger', makeHand({ index: true }), GESTURES.POINT],
    ['a peace sign', makeHand({ index: true, middle: true }), GESTURES.PEACE],
    ['a thumbs up', makeHand({ thumb: 'up' }), GESTURES.THUMBS_UP],
    ['a pinch', makePinch(), GESTURES.PINCH],
  ];

  it.each(cases)('recognises %s', (_label, landmarks, expected) => {
    expect(detectHandGesture(landmarks).gesture).toBe(expected);
  });

  it('returns NONE with zero confidence for missing or partial landmarks', () => {
    expect(detectHandGesture(null)).toMatchObject({ gesture: GESTURES.NONE, confidence: 0 });
    expect(detectHandGesture(makeHand().slice(0, 10))).toMatchObject({ gesture: GESTURES.NONE, confidence: 0 });
  });

  it('reports a normalised pinch distance and the pinch centre', () => {
    const { details } = detectHandGesture(makePinch());
    expect(details.pinchDistance).toBeLessThan(0.28);
    expect(details.pinchCenter.x).toBeCloseTo(0.445, 3);
  });

  it('places the palm centre between the wrist and the knuckles', () => {
    const { details } = detectHandGesture(makeHand({ index: true, middle: true, ring: true, pinky: true, thumb: 'out' }));
    expect(details.palmCenter.y).toBeGreaterThan(0.7);
    expect(details.palmCenter.y).toBeLessThan(0.9);
  });
});

describe('detectMultiHandGesture', () => {
  it('returns NONE when no hands are visible', () => {
    expect(detectMultiHandGesture([])).toEqual({ gesture: GESTURES.NONE, hands: [] });
  });

  it('passes a single hand through', () => {
    const res = detectMultiHandGesture([makeHand({ index: true })]);
    expect(res.gesture).toBe(GESTURES.POINT);
    expect(res.hands).toHaveLength(1);
  });

  it('reports the distance and midpoint between two hands', () => {
    const left = makeHand({ index: true, middle: true, ring: true, pinky: true, thumb: 'out', offsetX: -0.2 });
    const right = makeHand({ index: true, middle: true, ring: true, pinky: true, thumb: 'out', offsetX: 0.2 });
    const res = detectMultiHandGesture([left, right]);
    expect(res.gesture).toBe(GESTURES.TWO_HAND_ZOOM);
    expect(res.twoHandDistance).toBeCloseTo(0.4, 5);
    // palm centre x = mean of wrist and the four knuckles = (0.5 + 0.44 + 0.5 + 0.56 + 0.62) / 5
    expect(res.midPoint.x).toBeCloseTo(0.524, 5);
  });
});
