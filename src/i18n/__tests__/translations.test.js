import { describe, expect, it } from 'vitest';
import { TRANSLATIONS } from '../translations.js';

/** Every leaf path in a nested translation object, e.g. "camera.startWebcam" */
const leaves = (obj, prefix = '') =>
  Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === 'object' && !Array.isArray(v) ? leaves(v, `${prefix}${k}.`) : [[`${prefix}${k}`, v]],
  );

describe('translations', () => {
  const en = new Map(leaves(TRANSLATIONS.en));
  const bn = new Map(leaves(TRANSLATIONS.bn));

  it('has the same keys in English and Bangla', () => {
    expect([...bn.keys()].sort()).toEqual([...en.keys()].sort());
  });

  it.each(['en', 'bn'])('has no empty strings in %s', (lang) => {
    const empty = leaves(TRANSLATIONS[lang]).filter(([, v]) => typeof v === 'string' && v.trim() === '');
    expect(empty).toEqual([]);
  });

  it('keeps arrays the same length in both languages', () => {
    const mismatched = [...en].filter(([k, v]) => Array.isArray(v) && v.length !== bn.get(k)?.length).map(([k]) => k);
    expect(mismatched).toEqual([]);
  });
});
