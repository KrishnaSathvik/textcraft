export type DiffType = 'equal' | 'insert' | 'delete';

export interface DiffChunk {
  type: DiffType;
  content: string;
  lineNumber?: number;
}

export interface DiffResult {
  chunks: DiffChunk[];
  /** Items present only in the new text. */
  additions: number;
  /** Items present only in the original text. */
  deletions: number;
  /** Deletions that sit next to an addition, i.e. edited in place. */
  changes: number;
  /** True when the differing part was too large to match up item by item. */
  approximate: boolean;
}

/** Table size (rows x columns) above which the middle part is reported as replaced. */
const MAX_CELLS = 25_000_000;

interface Op {
  type: DiffType;
  /** Index in the original for 'equal' and 'delete', in the new text for 'insert'. */
  a: number;
  b: number;
}

/**
 * Longest-common-subsequence diff of two lists. Items that match at the start
 * and the end are skipped first, so a small edit in a long text stays cheap.
 * Within a changed block, deletions come before insertions.
 */
const diffSequences = (a: string[], b: string[]): { ops: Op[]; approximate: boolean } => {
  let start = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) start++;
  let endA = a.length;
  let endB = b.length;
  while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
    endA--;
    endB--;
  }

  const n = endA - start;
  const m = endB - start;
  const approximate = n * m > MAX_CELLS;
  const ops: Op[] = [];
  for (let i = 0; i < start; i++) ops.push({ type: 'equal', a: i, b: i });

  let pendingInserts: Op[] = [];
  const flush = () => {
    ops.push(...pendingInserts);
    pendingInserts = [];
  };

  if (approximate) {
    for (let i = start; i < endA; i++) ops.push({ type: 'delete', a: i, b: -1 });
    for (let j = start; j < endB; j++) ops.push({ type: 'insert', a: -1, b: j });
  } else {
    // lcs[i * width + j] = LCS length of a[start + i..endA] and b[start + j..endB]
    const width = m + 1;
    const lcs = new Uint32Array((n + 1) * width);
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        lcs[i * width + j] =
          a[start + i] === b[start + j]
            ? lcs[(i + 1) * width + j + 1] + 1
            : Math.max(lcs[(i + 1) * width + j], lcs[i * width + j + 1]);
      }
    }
    let i = 0;
    let j = 0;
    while (i < n || j < m) {
      if (i < n && j < m && a[start + i] === b[start + j]) {
        flush();
        ops.push({ type: 'equal', a: start + i, b: start + j });
        i++;
        j++;
      } else if (j >= m || (i < n && lcs[(i + 1) * width + j] >= lcs[i * width + j + 1])) {
        ops.push({ type: 'delete', a: start + i, b: -1 });
        i++;
      } else {
        pendingInserts.push({ type: 'insert', a: -1, b: start + j });
        j++;
      }
    }
    flush();
  }

  for (let i = endA, j = endB; i < a.length; i++, j++) ops.push({ type: 'equal', a: i, b: j });
  return { ops, approximate };
};

const count = (ops: Op[]): Pick<DiffResult, 'additions' | 'deletions' | 'changes'> => {
  let additions = 0;
  let deletions = 0;
  let changes = 0;
  let blockDeletes = 0;
  let blockInserts = 0;
  const close = () => {
    changes += Math.min(blockDeletes, blockInserts);
    blockDeletes = 0;
    blockInserts = 0;
  };
  for (const op of ops) {
    if (op.type === 'equal') close();
    else if (op.type === 'insert') {
      additions++;
      blockInserts++;
    } else {
      deletions++;
      blockDeletes++;
    }
  }
  close();
  return { additions, deletions, changes };
};

const splitLines = (text: string): string[] => (text === '' ? [] : text.split('\n'));

/** Compare two texts line by line. */
export const diffLines = (text1: string, text2: string): DiffResult => {
  const a = splitLines(text1);
  const b = splitLines(text2);
  const { ops, approximate } = diffSequences(a, b);
  return {
    chunks: ops.map((op) =>
      op.type === 'delete'
        ? { type: op.type, content: a[op.a], lineNumber: op.a + 1 }
        : { type: op.type, content: b[op.b], lineNumber: op.b + 1 }
    ),
    ...count(ops),
    approximate,
  };
};

/** Words with the whitespace that follows each one. */
const splitWords = (text: string): { words: string[]; gaps: string[] } => {
  const matches = [...text.matchAll(/(\S+)(\s*)/g)];
  return { words: matches.map((m) => m[1]), gaps: matches.map((m) => m[2]) };
};

/**
 * Compare two texts word by word. Whitespace, and so the place where lines
 * wrap, is ignored. Neighbouring words of the same type share one chunk.
 */
export const diffWords = (text1: string, text2: string): DiffResult => {
  const a = splitWords(text1);
  const b = splitWords(text2);
  const { ops, approximate } = diffSequences(a.words, b.words);
  const chunks: DiffChunk[] = [];
  for (const op of ops) {
    const content = op.type === 'delete' ? a.words[op.a] + a.gaps[op.a] : b.words[op.b] + b.gaps[op.b];
    const last = chunks[chunks.length - 1];
    if (last?.type === op.type) last.content += content;
    else chunks.push({ type: op.type, content });
  }
  // A replaced word shares its place with the new one, so don't repeat the line break after it.
  chunks.forEach((chunk, i) => {
    if (chunk.type === 'delete' && chunks[i + 1]?.type === 'insert') chunk.content = `${chunk.content.trimEnd()} `;
  });
  return { chunks, ...count(ops), approximate };
};

export const generateUnifiedDiff = (
  text1: string,
  text2: string,
  filename1 = 'original',
  filename2 = 'modified'
): string => {
  const range = (length: number) => `${length === 0 ? 0 : 1},${length}`;
  const marks: Record<DiffType, string> = { equal: ' ', delete: '-', insert: '+' };
  const header =
    `--- ${filename1}\n+++ ${filename2}\n` +
    `@@ -${range(splitLines(text1).length)} +${range(splitLines(text2).length)} @@\n`;
  return header + diffLines(text1, text2).chunks.map((c) => `${marks[c.type]}${c.content}\n`).join('');
};

/**
 * Word-level similarity (0-100) between two texts, independent of diff mode:
 * 2 * words in common / (words in both texts).
 */
export const computeSimilarity = (text1: string, text2: string): number => {
  const a = splitWords(text1).words;
  const b = splitWords(text2).words;
  if (a.length === 0 && b.length === 0) return 100;
  const common = diffSequences(a, b).ops.filter((op) => op.type === 'equal').length;
  return Math.round(((2 * common) / (a.length + b.length)) * 100);
};

/** Plain-text line diff: one chunk per line prefixed with +, - or a space. */
export const formatDiffAsText = (diff: DiffResult): string =>
  diff.chunks
    .map((c) => `${c.type === 'insert' ? '+' : c.type === 'delete' ? '-' : ' '} ${c.content}`)
    .join('\n');

/** Plain-text word diff in the style of `git diff --word-diff`: [-old-]{+new+}. */
export const formatWordDiffAsText = (diff: DiffResult): string =>
  diff.chunks
    .map(({ type, content }) => {
      if (type === 'equal') return content;
      const words = content.trimEnd();
      const gap = content.slice(words.length);
      return (type === 'delete' ? `[-${words}-]` : `{+${words}+}`) + gap;
    })
    .join('');
