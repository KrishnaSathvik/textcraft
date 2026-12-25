import { describe, it, expect } from 'vitest';
import { computeSimilarity, diffLines, diffWords, formatDiffAsText, formatWordDiffAsText } from '../diff';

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

describe('diffWords', () => {
  it('marks only the inserted words', () => {
    const r = diffWords('covers domestic orders', 'covers domestic and international orders');
    expect(r).toMatchObject({ additions: 2, deletions: 0, changes: 0 });
    expect(r.chunks.map((c) => [c.type, c.content.trim()])).toEqual([
      ['equal', 'covers domestic'],
      ['insert', 'and international'],
      ['equal', 'orders'],
    ]);
  });

  it('ignores where lines wrap', () => {
    expect(diffWords('one two\nthree four', 'one\ntwo three four')).toMatchObject({ additions: 0, deletions: 0 });
  });

  it('does not repeat the line break after a replaced word', () => {
    expect(formatWordDiffAsText(diffWords('ends here.\nnext', 'ends there.\nnext'))).toBe('ends [-here.-] {+there.+}\nnext');
  });

  it('formats as an inline word diff', () => {
    expect(formatWordDiffAsText(diffWords('within 30 days', 'within 45 days'))).toBe('within [-30-] {+45+} days');
  });
});

describe('large inputs', () => {
  it('stays exact when a long text has one edit', () => {
    const lines = Array.from({ length: 20000 }, (_, i) => `line ${i}`);
    const edited = [...lines];
    edited[10000] = 'changed';
    expect(diffLines(lines.join('\n'), edited.join('\n'))).toMatchObject({ additions: 1, deletions: 1, approximate: false });
  });

  it('falls back instead of exhausting memory when everything differs', () => {
    const a = Array.from({ length: 6000 }, (_, i) => `a${i}`).join('\n');
    const b = Array.from({ length: 6000 }, (_, i) => `b${i}`).join('\n');
    expect(diffLines(a, b)).toMatchObject({ additions: 6000, deletions: 6000, approximate: true });
  });
});
