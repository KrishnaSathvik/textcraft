---
title: Remove line breaks from PDF, Word and email text
seoTitle: How to Remove Line Breaks From PDF, Word and Email Text
description: Why text copied from a PDF or email breaks in the middle of sentences, and how to turn it back into normal paragraphs, including in Word and VS Code.
tool: line-breaks
date: 2026-06-24
updated: 2026-12-25
related: fix-broken-line-breaks-newsletter-paste, line-break-handling
---
Paste the text into the [Line Breaks Remover](/line-breaks). With the options it starts with, broken lines are joined into paragraphs and blank lines between paragraphs are kept. Copy the result from the box on the right.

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

- **Hyphens at line ends.** "infor-" and "mation" become "infor- mation". Search for a hyphen followed by a space. Some of those hyphens are real, as in "short- and long-term", so go through them one by one.
- **Page numbers and headers.** They end up in the middle of a sentence at every page change.
- **Two columns.** Some PDF readers copy straight across both columns, which mixes two texts. Select one column at a time.

A scanned PDF is a picture of text. If you can't select words in it, it needs text recognition (OCR) first.

## Text from an email

Remove the `>` marks before you join, or they end up inside the sentences. In VS Code, open find and replace, switch on regular expressions, search for `^[> ]+` and replace it with nothing. Copy only the part of the thread you need, because signatures and "On Monday, Sam wrote" lines get joined as well.

## Text from Word

Word uses two kinds of breaks. Enter starts a new paragraph, and Shift+Enter starts a new line within the same paragraph. You can deal with both inside Word:

1. Press Ctrl+H to open Find and Replace.
2. Search for `^p^p` and replace it with a marker such as `@@@`. This protects the real paragraph ends.
3. Search for `^p` and replace it with a space. Do the same for `^l`, which is the Shift+Enter break.
4. Search for `@@@` and replace it with `^p`.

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

Joining is for ordinary sentences. Don't use it on lists, poems, addresses, tables or code, where each line stands on its own. For those, untick "Join lines" and keep "Remove extra blank lines" and "Trim trailing spaces".

## Common questions

### Can I only remove the blank lines?

Yes. Untick "Join lines" and tick "Remove all blank lines". To keep one blank line where there were several, use "Remove extra blank lines" instead.

### Will my words change?

No. Only line breaks, spaces and quote marks change, depending on the options you tick.

### Is the text uploaded?

No. It is processed in your browser and not sent anywhere.
