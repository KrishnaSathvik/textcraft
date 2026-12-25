/**
 * Text sorting utilities for TextCraft
 * 
 * Provides various text sorting and organization functions:
 * - Alphabetical sorting (A-Z, Z-A)
 * - Length-based sorting
 * - Duplicate removal
 * - Line reversal
 * - Number sorting
 */

export type SortOption = 
  | 'alphabetical-asc'
  | 'alphabetical-desc'
  | 'length-asc'
  | 'length-desc'
  | 'remove-duplicates'
  | 'reverse-lines'
  | 'numbers-asc'
  | 'numbers-desc';

export interface SortResult {
  sortedText: string;
  originalLineCount: number;
  processedLineCount: number;
  duplicatesRemoved: number;
  /** Empty / whitespace-only lines dropped (every mode drops them). */
  blankLinesRemoved: number;
}

/**
 * Sort text based on the specified option
 * 
 * @param text - Input text to sort
 * @param option - Sorting option to apply
 * @returns SortResult with sorted text and statistics
 */
export function sortText(
  text: string,
  option: SortOption,
  opts: { removeDuplicates?: boolean } = {}
): SortResult {
  if (!text.trim()) {
    return {
      sortedText: '',
      originalLineCount: 0,
      processedLineCount: 0,
      duplicatesRemoved: 0,
      blankLinesRemoved: 0
    };
  }

  const allLines = text.split('\n');
  const originalLineCount = allLines.length;
  // Blank lines are dropped in every mode so the output is consistent.
  const nonBlank = allLines.filter((l) => l.trim() !== '');
  const blankLinesRemoved = originalLineCount - nonBlank.length;
  // Optional de-duplication pass (case-sensitive) that combines with any sort option.
  const lines = opts.removeDuplicates ? Array.from(new Set(nonBlank)) : nonBlank;
  let processedLines = [...lines];
  let duplicatesRemoved = nonBlank.length - lines.length;

  switch (option) {
    case 'alphabetical-asc':
      processedLines = lines.sort((a, b) => a.localeCompare(b));
      break;

    case 'alphabetical-desc':
      processedLines = lines.sort((a, b) => b.localeCompare(a));
      break;

    case 'length-asc':
      processedLines = lines.sort((a, b) => a.length - b.length);
      break;

    case 'length-desc':
      processedLines = lines.sort((a, b) => b.length - a.length);
      break;

    case 'remove-duplicates': {
      const uniqueLines = new Set(lines);
      processedLines = Array.from(uniqueLines);
      duplicatesRemoved = nonBlank.length - processedLines.length;
      break;
    }

    case 'reverse-lines':
      processedLines = lines.reverse();
      break;

    case 'numbers-asc':
      processedLines = lines.sort((a, b) => {
        const numA = parseFloat(a.trim());
        const numB = parseFloat(b.trim());
        if (isNaN(numA) && isNaN(numB)) return a.localeCompare(b);
        if (isNaN(numA)) return 1;
        if (isNaN(numB)) return -1;
        return numA - numB;
      });
      break;

    case 'numbers-desc':
      processedLines = lines.sort((a, b) => {
        const numA = parseFloat(a.trim());
        const numB = parseFloat(b.trim());
        if (isNaN(numA) && isNaN(numB)) return b.localeCompare(a);
        if (isNaN(numA)) return 1;
        if (isNaN(numB)) return -1;
        return numB - numA;
      });
      break;

    default:
      processedLines = lines;
  }

  return {
    sortedText: processedLines.join('\n'),
    originalLineCount,
    processedLineCount: processedLines.length,
    duplicatesRemoved,
    blankLinesRemoved
  };
}

export const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'alphabetical-asc', label: 'Alphabetical (A-Z)' },
  { value: 'alphabetical-desc', label: 'Alphabetical (Z-A)' },
  { value: 'length-asc', label: 'Length (Shortest First)' },
  { value: 'length-desc', label: 'Length (Longest First)' },
  { value: 'numbers-asc', label: 'Numbers (Ascending)' },
  { value: 'numbers-desc', label: 'Numbers (Descending)' },
  { value: 'reverse-lines', label: 'Reverse Lines' },
  { value: 'remove-duplicates', label: 'Remove Duplicates' },
];
