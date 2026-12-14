import { describe, it, expect } from 'vitest';
import { sortText } from '../sorter';

const input = 'pear\napple\nbanana\napple\nApple\npear\ncherry';

describe('sortText', () => {
  it('sorts A-Z without removing duplicates by default', () => {
    const r = sortText(input, 'alphabetical-asc');
    expect(r.processedLineCount).toBe(7);
    expect(r.duplicatesRemoved).toBe(0);
  });

  it('combines sorting with duplicate removal in one pass', () => {
    const r = sortText(input, 'alphabetical-asc', { removeDuplicates: true });
    expect(r.sortedText.split('\n')).toEqual(['apple', 'Apple', 'banana', 'cherry', 'pear']);
    expect(r.duplicatesRemoved).toBe(2);
  });

  it('remove-duplicates mode still works on its own', () => {
    const r = sortText(input, 'remove-duplicates');
    expect(r.processedLineCount).toBe(5);
    expect(r.duplicatesRemoved).toBe(2);
  });
});

describe('blank line handling', () => {
  const withBlank = 'b\n\na\n  \nc';
  it.each(['alphabetical-asc', 'reverse-lines', 'length-desc', 'remove-duplicates'] as const)(
    '%s drops blank lines and counts actual output',
    (mode) => {
      const r = sortText(withBlank, mode);
      expect(r.sortedText.split('\n').every((l) => l.trim() !== '')).toBe(true);
      expect(r.processedLineCount).toBe(r.sortedText.split('\n').length);
      expect(r.blankLinesRemoved).toBe(2);
    }
  );
});
