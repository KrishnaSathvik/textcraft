import { describe, it, expect } from 'vitest';
import { genWords, genSentences, genParagraphs, applyLoremStart } from '../lorem';

const countSentences = (t: string) => t.split(/(?<=\.)\s+/).filter(Boolean).length;

describe('applyLoremStart keeps counts exact', () => {
  it('words mode', () => {
    for (const n of [1, 2, 50, 100]) {
      const out = applyLoremStart(genWords(n), 'words');
      expect(out.split(/\s+/).filter(Boolean)).toHaveLength(n);
      expect(out.startsWith('Lorem')).toBe(true);
    }
  });

  it('sentences mode', () => {
    for (const n of [1, 5, 10]) {
      const out = applyLoremStart(genSentences(n), 'sentences');
      expect(countSentences(out)).toBe(n);
      expect(out.startsWith('Lorem ipsum dolor sit amet')).toBe(true);
    }
  });

  it('paragraphs mode', () => {
    const out = applyLoremStart(genParagraphs(3), 'paragraphs');
    expect(out.split('\n\n')).toHaveLength(3);
    expect(out.startsWith('Lorem ipsum')).toBe(true);
  });
});
