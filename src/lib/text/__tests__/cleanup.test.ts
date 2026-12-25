import { describe, it, expect } from 'vitest';
import { cleanupText, joinLines, removeExtraBlankLines, smartToAsciiQuotes, CleanupOptions } from '../cleanup';

const OFF: CleanupOptions = {
  joinLines: false,
  keepParagraphs: false,
  removeExtraBlankLines: false,
  removeAllBlankLines: false,
  removeExtraSpaces: false,
  trimTrailingSpaces: false,
  smartToAsciiQuotes: false,
  normalizeLineBreaks: false,
};

describe('cleanupText', () => {
  it('joins broken lines and keeps paragraphs', () => {
    expect(joinLines('one\ntwo\n\nthree\nfour')).toBe('one two\n\nthree four');
    expect(joinLines('one\ntwo\n\nthree', false)).toBe('one two three');
  });

  it('joins text with Windows line endings', () => {
    expect(cleanupText('one\r\ntwo\r\n\r\nthree', { ...OFF, joinLines: true, keepParagraphs: true, normalizeLineBreaks: true })).toBe(
      'one two\n\nthree'
    );
  });

  it('shrinks or removes blank lines', () => {
    expect(removeExtraBlankLines('a\n\n  \n\nb\n\nc')).toBe('a\n\nb\n\nc');
    expect(cleanupText('a\n\n\nb\n \nc', { ...OFF, removeAllBlankLines: true })).toBe('a\nb\nc');
  });

  it('straightens curly quotes', () => {
    expect(smartToAsciiQuotes('“It’s ‘fine’”')).toBe('"It\'s \'fine\'"');
  });

  it('treats non-breaking spaces as spaces', () => {
    expect(cleanupText('a\u00a0\u00a0b\u00a0\nc', { ...OFF, removeExtraSpaces: true, trimTrailingSpaces: true })).toBe('a b\nc');
  });

  it('leaves the text alone when every option is off', () => {
    expect(cleanupText('  a \r\n\r\n\r\n b ', OFF)).toBe('  a \r\n\r\n\r\n b ');
  });
});
