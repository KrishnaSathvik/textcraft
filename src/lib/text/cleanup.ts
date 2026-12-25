export const normalizeLineBreaks = (text: string): string => text.replace(/\r\n?/g, '\n');

/** Shrink any run of blank lines (including lines that only hold spaces) to one. */
export const removeExtraBlankLines = (text: string): string => text.replace(/\n(?:[^\S\n]*\n){2,}/g, '\n\n');

export const removeAllBlankLines = (text: string): string =>
  text
    .split('\n')
    .filter((line) => line.trim() !== '')
    .join('\n');

export const trimTrailingSpaces = (text: string): string => text.replace(/[ \t\u00a0]+$/gm, '');

/** Non-breaking spaces count as spaces: text copied from web pages and Word is full of them. */
export const removeExtraSpaces = (text: string): string => text.replace(/[ \t\u00a0]+/g, ' ');

/**
 * Replace line breaks with single spaces. With `keepParagraphs`, a blank line
 * ends a paragraph and is left alone; without it everything becomes one line.
 */
export const joinLines = (text: string, keepParagraphs = true): string => {
  const join = (part: string) => part.replace(/\s*\n\s*/g, ' ');
  if (!keepParagraphs) return join(text);
  return text
    .split(/(\n\s*\n)/)
    .map((part, i) => (i % 2 === 0 ? join(part) : part))
    .join('');
};

export const smartToAsciiQuotes = (text: string): string =>
  text.replace(/[\u201c\u201d\u201e\u201f]/g, '"').replace(/[\u2018\u2019\u201a\u201b]/g, "'");

export interface CleanupOptions {
  joinLines: boolean;
  keepParagraphs: boolean;
  removeExtraBlankLines: boolean;
  removeAllBlankLines: boolean;
  removeExtraSpaces: boolean;
  trimTrailingSpaces: boolean;
  smartToAsciiQuotes: boolean;
}

export const cleanupText = (text: string, options: CleanupOptions): string => {
  // Browsers already hand over pasted text with LF only; this keeps the function right for any caller.
  let result = normalizeLineBreaks(text);

  if (options.removeExtraSpaces) result = removeExtraSpaces(result);
  if (options.trimTrailingSpaces) result = trimTrailingSpaces(result);
  if (options.removeExtraBlankLines) result = removeExtraBlankLines(result);
  if (options.joinLines) result = joinLines(result, options.keepParagraphs);
  if (options.removeAllBlankLines) result = removeAllBlankLines(result);
  if (options.smartToAsciiQuotes) result = smartToAsciiQuotes(result);

  // Only trim the ends when a whitespace option asked for it, so an
  // all-unticked run leaves the text unchanged.
  if (
    options.joinLines ||
    options.removeExtraBlankLines ||
    options.removeAllBlankLines ||
    options.trimTrailingSpaces ||
    options.removeExtraSpaces
  ) {
    // Keep the first line's indentation when spaces are not being collapsed.
    result = options.removeExtraSpaces ? result.trim() : result.replace(/^(?:[^\S\n]*\n)+/, '').trimEnd();
  }
  return result;
};
