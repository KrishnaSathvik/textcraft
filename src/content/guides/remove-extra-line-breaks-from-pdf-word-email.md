---
title: Remove line breaks from PDF, Word and email text
seoTitle: How to Remove Line Breaks From PDF, Word and Email Text
description: Why text copied from a PDF or email breaks in the middle of sentences, and how to turn it back into normal paragraphs, including inside Word and in JavaScript.
tool: line-breaks
date: 2026-06-24
updated: 2026-12-25
related: fix-broken-line-breaks-newsletter-paste, line-break-handling
---
Paste the text into the [Line Breaks Remover](/line-breaks). With the options it starts with, broken lines are joined into paragraphs and blank lines between paragraphs are kept. Copy the result from the Cleaned box. If everything turns into one block, see the part about PDFs below.

## Before and after

Copied from a PDF:

```
The quarterly report shows
steady growth across all
regions. Revenue increased
four percent year over year.
```

After joining the lines:

```
The quarterly report shows steady growth across all regions. Revenue increased four percent year over year.
```

## Why it happens

A PDF describes a printed page. It stores where each line of text sits, and usually not which lines belong to one paragraph. When you copy, every printed line becomes its own line.

Emails have a different reason. Many mail programs send plain text with a line break after 70 to 80 characters, a habit from the time of narrow screens. Replies and forwards then add `>` marks and break the lines again.

## Text from a PDF

If the whole text turns into one block, the PDF had no blank lines between its paragraphs. Add an empty line where each paragraph should end, then join again.

Three things need a look afterwards:

- **Hyphens at line ends.** "infor-" and "mation" become "infor- mation". Search for a hyphen followed by a space. Go through them one by one, because some hyphens are real. In "long- term" delete only the space, and leave "short- and long-term" as it is.
- **Page numbers and headers.** They end up in the middle of a sentence at every page change.
- **Two columns.** Some PDF readers copy straight across both columns, which mixes two texts. Select one column at a time.

A scanned PDF is a picture of text. If you can't select words in it, it needs text recognition (OCR) first.

## Text from an email

Remove the `>` marks before you join, or they end up inside the sentences. In VS Code, open find and replace, switch on regular expressions, search for `^[> ]+` and replace it with nothing. Copy only the part of the thread you need, because signatures and "On Monday, Sam wrote" lines get joined as well.

## Text from Word

Word uses two kinds of breaks. Enter starts a new paragraph, and Shift+Enter starts a new line within the same paragraph. Click the ¶ button on the Home tab to see which ones you have.

**If only Shift+Enter breaks are in the way,** press Ctrl+H, search for `^l`, replace it with a space and choose Replace All.

**If every line ends with a ¶ and an empty line separates the paragraphs,** do this:

1. Press Ctrl+H to open Find and Replace. Use Replace All in each step.
2. Replace `^p^p` with a marker such as `@@@`. This protects the real paragraph ends.
3. Replace `^p` with a space.
4. Replace `@@@` with `^p`.

Don't use these four steps on a document without empty lines between its paragraphs. Every paragraph would be joined into one.

## Doing it in code

The same idea works in JavaScript. Split on blank lines first, then join the lines inside each paragraph:

```javascript
const joinParagraphs = (text) =>
  text
    .replace(/\r\n?/g, '\n')
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/\s*\n\s*/g, ' ').trim())
    .join('\n\n');
```

## When not to join lines

Joining is for ordinary sentences. Don't use it on lists, poems, addresses, tables or code, where each line stands on its own. For those, untick "Join lines" and keep "Remove extra blank lines" and "Trim trailing spaces". For code, tables and indented poems, untick "Collapse repeated spaces" too, or the indentation is lost.

## Common questions

### Can I only remove the blank lines?

Yes. Untick "Join lines" and tick "Remove all blank lines". To keep one blank line where there were several, use "Remove extra blank lines" instead.

### Will my words change?

No. Only line breaks, spaces and quote marks change, depending on the options you tick.

### Is the text uploaded?

No. It is processed in your browser and not sent anywhere.
