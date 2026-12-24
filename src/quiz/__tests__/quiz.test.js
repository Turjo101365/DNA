import { describe, expect, it } from 'vitest';
import { answer, currentPart, isFinished, showsHint, skip, startQuiz } from '../quiz';

const KEYS = ['a', 'b', 'c', 'd'];

describe('quiz', () => {
  it('asks for every part once, in a random order', () => {
    const orders = new Set();
    for (let i = 0; i < 50; i++) {
      const { questions } = startQuiz('HEART', KEYS);
      expect([...questions].sort()).toEqual(KEYS);
      orders.add(questions.join());
    }
    expect(orders.size).toBeGreaterThan(5);
  });

  it('gives a point only for a part that is found at the first try', () => {
    let q = startQuiz('HEART', KEYS);
    q = answer(q, currentPart(q));
    expect(q).toMatchObject({ index: 1, score: 1, last: { right: true } });
    const target = currentPart(q);
    q = answer(q, 'wrong');
    expect(q).toMatchObject({ index: 1, score: 1, misses: 1, last: { key: 'wrong', right: false } });
    q = answer(q, target);
    expect(q).toMatchObject({ index: 2, score: 1, misses: 0, missed: [target] });
  });

  it('shows the hint after two wrong tries, and hides it for the next part', () => {
    let q = startQuiz('HEART', KEYS);
    q = answer(q, 'wrong');
    expect(showsHint(q)).toBe(false);
    q = answer(q, 'wrong');
    expect(showsHint(q)).toBe(true);
    expect(showsHint(skip(q))).toBe(false);
  });

  it('ends after the last part and then ignores clicks', () => {
    let q = startQuiz('HEART', KEYS);
    for (const _ of KEYS) q = skip(q);
    expect(isFinished(q)).toBe(true);
    expect(currentPart(q)).toBeNull();
    expect(q.score).toBe(0);
    expect(q.missed).toHaveLength(4);
    expect(answer(q, 'a')).toBe(q);
    expect(skip(q)).toBe(q);
  });
});
