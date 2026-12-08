import { describe, it, expect } from 'vitest';
import { computeSimilarity } from '../diff';

describe('computeSimilarity', () => {
  const original = 'The quick brown fox jumps over the lazy dog.\nBirds sing in the tall trees.\nThe sun shines brightly today.';
  const modified = 'The quick brown fox leaps over the lazy dog.\nBirds sing in the tall trees.\nThe sun shines brightly tonight.';

  it('weights by content, not changed lines', () => {
    expect(computeSimilarity(original, modified)).toBe(90);
  });

  it('handles identical and empty inputs', () => {
    expect(computeSimilarity(original, original)).toBe(100);
    expect(computeSimilarity('', '')).toBe(100);
    expect(computeSimilarity('abc', '')).toBe(0);
  });
});

import { diffLines, formatDiffAsText } from '../diff';

describe('formatDiffAsText', () => {
  it('prefixes chunks with +/-/space', () => {
    expect(formatDiffAsText(diffLines('a\nb', 'a\nc'))).toBe('  a\n- b\n+ c');
  });
});
