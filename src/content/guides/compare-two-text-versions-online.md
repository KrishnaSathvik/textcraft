---
title: How to compare two versions of a text
seoTitle: How to Compare Two Texts and Find the Differences
description: Find what changed between two versions of an article, contract or config file. When to use a line or word comparison, and how to do it in Word, Google Docs and Git.
tool: diff-checker
date: 2026-06-24
updated: 2026-12-25
related: text-diff-algorithms, line-break-handling
---
Paste the old version on the left and the new one on the right of the [Text Diff Checker](/diff-checker). Removed text is marked with a minus and added text with a plus. Use the line view for code and lists, and the word view for ordinary paragraphs.

## Example

Old version:

```
Our shipping policy covers domestic orders only.
Returns are accepted within 30 days.
```

New version:

```
Our shipping policy covers domestic and international orders.
Returns are accepted within 45 days with receipt.
```

The line view shows both lines as removed and both as added, because each has at least one change. The word view shows the actual edits:

- added "and international", and removed "only"
- "30" became "45"
- added "with receipt"

## Line view or word view

| You are comparing | Use |
|-------------------|-----|
| Code or config files | Line |
| Lists, exports, one item per line | Line |
| Articles, emails, essays | Word |
| Contracts and policies | Word, then read the full clause |
| Text that was wrapped differently | Word |

The last row matters for anything copied from a PDF. If one copy breaks its lines at other places, the line view marks everything as changed. The word view ignores where the lines break.

## Getting text out of documents

- **Word.** Accept or reject tracked changes first, or copy from a version without them. Otherwise deleted words may come along.
- **Google Docs.** To compare against an earlier version, open File, then Version history, pick the version and copy from there.
- **PDF.** Join the broken lines first with the [Line Breaks Remover](/line-breaks).

## When another tool fits better

- **Two Word files with formatting.** Word has its own comparison under Review, then Compare. It also shows formatting changes and can produce a tracked version.
- **Two Google Docs.** Tools, then Compare documents, creates a third document with the differences as suggestions.
- **Files on your computer.** `git diff --no-index old.txt new.txt` works outside a repository too. Add `--word-diff` for a word view. In VS Code, select two files in the sidebar, right-click and choose Compare Selected.
- **Files in a repository.** Use `git diff`, which also tells you who changed what and when.

A web tool makes sense when the text is already on your clipboard, or when you can't install anything on that computer.

## Reading the result

- **Moved paragraphs show up twice**, once as removed and once as added. If a block looks completely new, check whether it was deleted somewhere else.
- **A change you can't see** is usually a space at the end of a line or a different kind of line ending. Both are explained in [LF, CRLF, BOMs and other invisible characters](/blog/line-break-handling).
- **A very low similarity** often means that the wrong text was pasted into one of the boxes.
- **Small words carry weight.** In a contract, look for changes to "may", "must", "not", dates and amounts. A diff shows them but can't tell you which ones matter.

## Sharing the result

Copy the unified diff into a ticket or a message when others need to see the change. It looks like this:

```diff
 Our shipping policy
-Returns are accepted within 30 days.
+Returns are accepted within 45 days with receipt.
```

On GitHub and in many chat apps, a code block marked `diff` colors these lines.

## Common questions

### Does it matter which version goes on the left?

Yes. The left side is treated as the original. If you swap them, additions show up as removals.

### Can I compare more than two versions?

Compare them in pairs, for example the first with the second and the second with the third.

### Is it safe to compare confidential text?

The comparison runs in your browser and nothing is uploaded. Your employer or client may still have rules about pasting documents into websites, so check those first.
