---
title: "How diff algorithms work: LCS and Myers"
seoTitle: "How Diff Algorithms Work: LCS in JavaScript and Myers in Git"
description: How a diff finds the smallest set of changes between two texts, with a working longest common subsequence example in JavaScript and what Git does instead.
tool: diff-checker
date: 2025-09-05
updated: 2026-12-25
related: compare-two-text-versions-online, line-break-handling
---
A diff looks for the largest set of lines that both texts have in common, in the same order. The lines don't have to be next to each other. Whatever is left over was either deleted from the first text or added to the second. You can see this in the [Text Diff Checker](/diff-checker), which uses the method explained below.

## Why comparing line 1 with line 1 fails

The obvious approach is to walk through both texts together and mark every position that differs. It breaks as soon as someone inserts a line near the top:

```
before        after
apple         apricot
banana        apple
cherry        banana
              cherry
```

Position by position, every line is different. A person can see that one line was added. A useful diff has to find that too, so it needs a way to line up the parts that match.

## Longest common subsequence

A subsequence keeps the order but may skip items. The longest common subsequence (LCS) of the two lists above is `apple, banana, cherry`. Everything in the first list outside it is a deletion, and there is none. Everything in the second list outside it is an addition, and that is `apricot`.

To find it, build a table where each cell answers a small question: how long is the LCS of the rest of A from line `i` and the rest of B from line `j`?

- If the two lines match, the answer is one more than the cell diagonally after it.
- If they don't, it is the larger of the two cells next to it, which means skipping one line from A or one line from B.

Then walk through the table from the top and write down which choice was made at each step.

```javascript
function diffLines(before, after) {
  const a = before.split('\n');
  const b = after.split('\n');

  const lcs = Array.from({ length: a.length + 1 }, () =>
    new Array(b.length + 1).fill(0)
  );
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      lcs[i][j] = a[i] === b[j]
        ? lcs[i + 1][j + 1] + 1
        : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }

  const out = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      out.push('  ' + a[i]);
      i++;
      j++;
    } else if (j >= b.length || (i < a.length && lcs[i + 1][j] >= lcs[i][j + 1])) {
      out.push('- ' + a[i++]);
    } else {
      out.push('+ ' + b[j++]);
    }
  }
  return out.join('\n');
}
```

For the fruit example it prints `+ apricot` followed by three unchanged lines.

## What it costs

The table has one cell for every pair of lines. Two files of 1,000 lines need a million cells, which is instant. Two files of 50,000 lines need 2.5 billion, which will exhaust a browser tab.

The usual first fix is cheap. Skip the lines that match at the start and the end of both texts before building the table. Most edits touch a small part of a file, so this often removes nearly all of the work. The Text Diff Checker does the same. If the part that is left is still too large, it stops matching and shows that part as one replaced block.

## What Git does

Git's default is the algorithm that Eugene Myers published in 1986 in "An O(ND) Difference Algorithm and Its Variations". Picture the two texts as the sides of a grid. A deletion is a step in one direction, an addition is a step in the other, and two matching lines are a free diagonal move. Myers looks for the path from one corner to the other with the fewest steps. It tries every path with no steps, then with one, then with two, and remembers only how far each one got.

The basic version finds an equally short set of changes, but the work grows with the number of differences and not with the product of the file sizes. Two nearly identical large files are therefore quick to compare. Git also takes shortcuts on very different files, so its result is not always the shortest possible.

Git also offers alternatives that aim for output that reads better:

- `git diff --patience` anchors on lines that appear exactly once in both files. This helps to avoid matching up unrelated braces and blank lines.
- `git diff --histogram` extends that idea to lines that appear only a few times.
- `git diff --minimal` spends extra time to make the diff as small as possible.

If a diff of moved functions looks scrambled, try `git diff --histogram` before you give up on it.

## Lines, words or characters

The algorithm doesn't care what the items are. Split on line breaks and you have a line diff. Split on spaces and you have a word diff.

| Unit | Good for | Weak at |
|------|----------|---------|
| Line | Code, config, lists | One changed word marks the whole line |
| Word | Articles, contracts, emails | Loses sight of the line structure |
| Character | Typos, ids, short strings | Noisy on rewritten sentences |

## What a diff can't tell you

- **Moves.** A paragraph that moved shows up as one deletion and one addition. The LCS has to keep the order, so it can't match both.
- **Meaning.** Changing "may" to "must" is one word to a diff, however much it matters.
- **Invisible differences.** A trailing space, a tab or a Windows line ending makes a line different while it looks the same. Clean both texts the same way first. [LF, CRLF, BOMs and other invisible characters](/blog/line-break-handling) shows how to find the hidden ones.
- **Lookalike letters.** `é` can be stored as one character or as `e` plus an accent. Call `text.normalize('NFC')` on both sides to treat them as equal.

## Common questions

### Is there only one correct diff?

No. There are often several equally short answers, and tools pick differently between them. That is why two diff programs can disagree about which of two identical lines was added.

### Which algorithm should I use in my own project?

Use a maintained library unless you're learning. In JavaScript, the `diff` package on npm covers lines, words and characters.
