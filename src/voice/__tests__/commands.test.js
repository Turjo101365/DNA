import { describe, expect, it } from 'vitest';
import { commandIn } from '../commands';

describe('commandIn', () => {
  it.each([
    ['Show me the heart', 'HEART'],
    ['brain', 'BRAIN'],
    ['Go to the lungs, please.', 'LUNGS'],
    ['show the liver', 'VISCERAL'],
    ['DNA', 'DNA'],
    ['Zoom in', 'ZOOM_IN'],
    ['zoom out a little', 'ZOOM_OUT'],
    ['spin', 'SPIN_ON'],
    ['stop spinning', 'SPIN_OFF'],
    ['reset', 'RESET'],
    ['show the labels', 'LABELS_ON'],
    ['hide the labels', 'LABELS_OFF'],
    ['start the quiz', 'QUIZ'],
    ['Stop listening', 'STOP_LISTENING']
  ])('understands "%s"', (sentence, action) => {
    expect(commandIn(sentence)).toBe(action);
  });

  it.each([
    ['হৃদপিণ্ড দেখাও', 'HEART'],
    ['হৃদপিণ্ডের ছবি দেখাও', 'HEART'],
    ['মস্তিষ্ক দেখাও', 'BRAIN'],
    ['ফুসফুসে যাও', 'LUNGS'],
    ['কিডনি দেখাও', 'VISCERAL'],
    ['ডিএনএ', 'DNA'],
    ['বড় করো', 'ZOOM_IN'],
    ['ছোট করো', 'ZOOM_OUT'],
    ['ঘোরাও', 'SPIN_ON'],
    ['ঘোরা বন্ধ করো', 'SPIN_OFF'],
    ['থামো', 'SPIN_OFF'],
    ['নাম দেখাও', 'LABELS_ON'],
    ['নাম লুকাও', 'LABELS_OFF'],
    ['কুইজ শুরু করো', 'QUIZ'],
    ['মাইক বন্ধ করো', 'STOP_LISTENING']
  ])('understands "%s"', (sentence, action) => {
    expect(commandIn(sentence)).toBe(action);
  });

  it('reads both ways of writing the same Bangla letter', () => {
    expect(commandIn('ব\u09dc করো')).toBe('ZOOM_IN');
    expect(commandIn('ব\u09a1\u09bc করো')).toBe('ZOOM_IN');
  });

  it('only matches whole English words', () => {
    expect(commandIn('sweetheart')).toBeNull();
    expect(commandIn('an unstoppable train')).toBeNull();
  });

  it('ignores conversation, refusals and silence', () => {
    expect(commandIn('yesterday my teacher said that the heart has four chambers')).toBeNull();
    expect(commandIn("don't show the heart")).toBeNull();
    expect(commandIn('good morning')).toBeNull();
    expect(commandIn('')).toBeNull();
  });
});
