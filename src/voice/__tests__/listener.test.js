import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { startListening } from '../listener';

let recognition;
class FakeRecognition {
  constructor() {
    recognition = this;
    this.start = vi.fn();
    this.abort = vi.fn();
  }
}
const result = (transcript, isFinal = true) => Object.assign([{ transcript }], { isFinal });

describe('startListening', () => {
  let onSentence;
  let onStop;
  let stop;

  beforeEach(() => {
    vi.useFakeTimers();
    onSentence = vi.fn();
    onStop = vi.fn();
    stop = startListening({ Recognition: FakeRecognition, lang: 'bn-BD', onSentence, onStop });
  });
  afterEach(() => vi.useRealTimers());

  it('starts in the chosen language', () => {
    expect(recognition.lang).toBe('bn-BD');
    expect(recognition.start).toHaveBeenCalledOnce();
  });

  it('passes on new finished sentences only', () => {
    recognition.onresult({ resultIndex: 1, results: [result('old'), result(' zoom in '), result('zoo', false)] });
    expect(onSentence.mock.calls).toEqual([['zoom in']]);
  });

  it('goes on after a silence', () => {
    recognition.onerror({ error: 'no-speech' });
    recognition.onend();
    vi.advanceTimersByTime(1000);
    expect(recognition.start).toHaveBeenCalledTimes(2);
    expect(onStop).not.toHaveBeenCalled();
  });

  it('ends without permission and does not ask again', () => {
    recognition.onerror({ error: 'not-allowed' });
    recognition.onend();
    vi.advanceTimersByTime(1000);
    expect(onStop.mock.calls).toEqual([['not-allowed']]);
    expect(recognition.start).toHaveBeenCalledOnce();
  });

  it('can be stopped while it waits to start again', () => {
    recognition.onend();
    stop();
    vi.advanceTimersByTime(1000);
    expect(recognition.start).toHaveBeenCalledOnce();
    expect(recognition.abort).toHaveBeenCalledOnce();
    expect(onStop.mock.calls).toEqual([[null]]);
  });
});
