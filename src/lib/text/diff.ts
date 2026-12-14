export interface DiffChunk {
  type: 'equal' | 'insert' | 'delete';
  content: string;
  lineNumber?: number;
}

export interface DiffResult {
  chunks: DiffChunk[];
  additions: number;
  deletions: number;
  changes: number;
}

const splitLines = (text: string): string[] => (text === '' ? [] : text.split('\n'));

/**
 * Line diff based on the longest common subsequence of lines.
 * - additions: lines present only in the modified text
 * - deletions: lines present only in the original text
 * - changes:   lines that were modified in place (a deletion paired with an addition)
 */
export const diffLines = (text1: string, text2: string): DiffResult => {
  const a = splitLines(text1);
  const b = splitLines(text2);
  const n = a.length;
  const m = b.length;

  // lcs[i][j] = LCS length of a[i..] and b[j..]
  const lcs: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      lcs[i][j] = a[i] === b[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }

  const chunks: DiffChunk[] = [];
  let additions = 0;
  let deletions = 0;
  let changes = 0;
  let pendingDel = 0;
  let pendingIns = 0;
  const flush = () => {
    changes += Math.min(pendingDel, pendingIns);
    pendingDel = 0;
    pendingIns = 0;
  };

  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) {
      flush();
      chunks.push({ type: 'equal', content: a[i], lineNumber: j + 1 });
      i++;
      j++;
    } else if (j < m && (i >= n || lcs[i][j + 1] >= lcs[i + 1][j])) {
      chunks.push({ type: 'insert', content: b[j], lineNumber: j + 1 });
      additions++;
      pendingIns++;
      j++;
    } else {
      chunks.push({ type: 'delete', content: a[i], lineNumber: i + 1 });
      deletions++;
      pendingDel++;
      i++;
    }
  }
  flush();

  // Show deletions before insertions within each changed block.
  const ordered: DiffChunk[] = [];
  let block: DiffChunk[] = [];
  const pushBlock = () => {
    ordered.push(...block.filter((c) => c.type === 'delete'), ...block.filter((c) => c.type === 'insert'));
    block = [];
  };
  for (const c of chunks) {
    if (c.type === 'equal') {
      pushBlock();
      ordered.push(c);
    } else {
      block.push(c);
    }
  }
  pushBlock();

  return { chunks: ordered, additions, deletions, changes };
};

export const diffWords = (text1: string, text2: string): DiffResult => {
  const words1 = text1 === '' ? [] : text1.split(/(\s+)/);
  const words2 = text2 === '' ? [] : text2.split(/(\s+)/);
  
  const chunks: DiffChunk[] = [];
  let additions = 0;
  let deletions = 0;
  let changes = 0;

  // Simple word-by-word diff
  const maxWords = Math.max(words1.length, words2.length);
  
  for (let i = 0; i < maxWords; i++) {
    const word1 = words1[i];
    const word2 = words2[i];
    
    if (word1 === undefined) {
      chunks.push({ type: 'insert', content: word2 });
      if (word2 && word2.trim()) additions++;
    } else if (word2 === undefined) {
      chunks.push({ type: 'delete', content: word1 });
      if (word1 && word1.trim()) deletions++;
    } else if (word1 === word2) {
      chunks.push({ type: 'equal', content: word1 });
    } else {
      chunks.push({ type: 'delete', content: word1 });
      chunks.push({ type: 'insert', content: word2 });
      if (word1 && word1.trim() && word2 && word2.trim()) changes++;
    }
  }

  return { chunks, additions, deletions, changes };
};

export const generateUnifiedDiff = (text1: string, text2: string, filename1: string = 'original', filename2: string = 'modified'): string => {
  const lines1 = splitLines(text1);
  const lines2 = splitLines(text2);
  
  let result = `--- ${filename1}\n+++ ${filename2}\n`;
  
  // Simple unified diff format
  const diff = diffLines(text1, text2);
  let lineNum1 = 1;
  let lineNum2 = 1;
  
  result += `@@ -1,${lines1.length} +1,${lines2.length} @@\n`;
  
  for (const chunk of diff.chunks) {
    switch (chunk.type) {
      case 'equal':
        result += ` ${chunk.content}\n`;
        lineNum1++;
        lineNum2++;
        break;
      case 'delete':
        result += `-${chunk.content}\n`;
        lineNum1++;
        break;
      case 'insert':
        result += `+${chunk.content}\n`;
        lineNum2++;
        break;
    }
  }
  
  return result;
};

/**
 * Word-level similarity (0-100) between two texts, independent of diff mode.
 * Uses the longest common subsequence of words: 2 * LCS / (words1 + words2).
 */
export const computeSimilarity = (text1: string, text2: string): number => {
  const a = text1.split(/\s+/).filter(Boolean);
  const b = text2.split(/\s+/).filter(Boolean);
  if (a.length === 0 && b.length === 0) return 100;
  if (a.length === 0 || b.length === 0) return 0;

  let prev = new Array<number>(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
    const curr = new Array<number>(b.length + 1).fill(0);
    for (let j = 1; j <= b.length; j++) {
      curr[j] = a[i - 1] === b[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], curr[j - 1]);
    }
    prev = curr;
  }
  return Math.round(((2 * prev[b.length]) / (a.length + b.length)) * 100);
};

/** Plain-text rendering of a visual diff: one chunk per line prefixed with +, - or a space. */
export const formatDiffAsText = (diff: DiffResult): string =>
  diff.chunks
    .map((c) => `${c.type === 'insert' ? '+' : c.type === 'delete' ? '-' : ' '} ${c.content ?? ''}`)
    .join('\n');
