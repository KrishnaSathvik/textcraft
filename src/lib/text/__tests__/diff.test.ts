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

describe('diffLines summary counts', () => {
  it('counts a modified line as a change plus +1/-1', () => {
    const r = diffLines('the quick fox', 'the slow fox');
    expect(r).toMatchObject({ additions: 1, deletions: 1, changes: 1 });
  });

  it('empty vs text is a pure addition, and vice versa', () => {
    expect(diffLines('', 'hello')).toMatchObject({ additions: 1, deletions: 0, changes: 0 });
    expect(diffLines('hello', '')).toMatchObject({ additions: 0, deletions: 1, changes: 0 });
  });

  it('aligns inserted lines instead of shifting everything', () => {
    const r = diffLines('a\nb\nc', 'a\nx\nb\nc');
    expect(r).toMatchObject({ additions: 1, deletions: 0, changes: 0 });
    expect(r.chunks.map((c) => c.type)).toEqual(['equal', 'insert', 'equal', 'equal']);
  });

  it('identical texts have no changes', () => {
    expect(diffLines('a\nb', 'a\nb')).toMatchObject({ additions: 0, deletions: 0, changes: 0 });
  });
});
