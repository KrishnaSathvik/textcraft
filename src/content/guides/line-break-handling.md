---
title: LF, CRLF, BOMs and other invisible characters
seoTitle: "LF vs CRLF, BOM and Other Invisible Characters in Text"
description: How line endings, byte order marks, non-breaking spaces and wrong encodings break files and comparisons, with JavaScript to find and fix each one.
tool: line-breaks
date: 2025-09-05
updated: 2026-12-25
related: curly-quotes-break-code, remove-extra-line-breaks-from-pdf-word-email
---
When two texts look the same but a program says they differ, the cause is almost always a character you can't see. The usual ones are Windows line endings, a byte order mark, a non-breaking space or a file read with the wrong encoding. The [Line Breaks Remover](/line-breaks) cleans up stray and non-breaking spaces in pasted text. Line endings and BOMs live in files, so this guide shows how to find and fix them there.

## Line endings

| Name | Characters | Used by |
|------|------------|---------|
| LF | `\n` | Linux, macOS, almost all code repositories |
| CRLF | `\r\n` | Windows, and network formats such as HTTP headers and email |
| CR | `\r` | Mac OS 9 and earlier |

The names come from typewriters and teleprinters. "Carriage return" moved to the start of the line and "line feed" moved the paper up. Windows kept both and Unix kept only the second.

### Symptoms

- A diff marks every line in a file as changed.
- A shell script fails with `/bin/bash^M: bad interpreter`, or in newer versions of Bash with `cannot execute: required file not found`. The `^M` is the leftover CR.
- The last column of a CSV file never matches, because its value ends in `\r`.
- `"yes\r" === "yes"` is false, although both print the same.

### Check and fix one file

On macOS and Linux, `file` tells you what a file uses, and `tr` writes a copy without the CRs:

```bash
file script.sh                       # ... with CRLF line terminators
tr -d '\r' < script.sh > fixed.sh
```

The new file isn't executable yet. For a script, run `chmod +x fixed.sh` as well.

In a Git repository, `git ls-files --eol` lists the line endings of every file that Git tracks.

A text box on a web page can't show you this. Browsers turn every line ending into LF when you paste, so the CRLF is gone before the tool sees it.

### Find out what a text uses in JavaScript

```javascript
function lineEndings(text) {
  const crlf = (text.match(/\r\n/g) ?? []).length;
  const lf = (text.match(/\n/g) ?? []).length - crlf;
  const cr = (text.match(/\r/g) ?? []).length - crlf;
  return { crlf, lf, cr };
}
```

CRLF contains both of the other two, so its count has to be subtracted from them. If more than one number is above zero, the file has mixed endings. That often happens when text from two systems was pasted together.

### Convert everything to LF

```javascript
const toLF = (text) => text.replace(/\r\n?/g, '\n');
```

The pattern matches CRLF and a lone CR in one pass. When you split text into lines, `text.split(/\r\n|\r|\n/)` handles all three without converting first.

### Git

Add a `.gitattributes` file so that the setting belongs to the project and not to each person's computer:

```
* text=auto
*.sh text eol=lf
*.bat text eol=crlf
```

`text=auto` stores text files with LF in the repository. For files that were already committed, run `git add .gitattributes` and `git add --renormalize .` once, then commit. Files in your folder keep their old endings until Git writes them again. To refresh one, delete it and run `git checkout -- script.sh`.

## The byte order mark

Some Windows programs put an invisible character, U+FEFF, at the start of a UTF-8 file. It is called a byte order mark, or BOM. It breaks things in confusing ways: `JSON.parse` fails on the very first character, or the first CSV column seems to be missing because its name starts with an extra character.

```javascript
const stripBom = (text) => (text.charCodeAt(0) === 0xfeff ? text.slice(1) : text);
```

There is one reason to keep it. Excel often opens a UTF-8 CSV file with broken accents unless the BOM is there.

## Spaces that aren't spaces

Text copied from web pages, Word and PDFs often contains characters that look like a space or like nothing at all.

| Character | Code | Comes from |
|-----------|------|------------|
| Non-breaking space | U+00A0 | Web pages, Word |
| Zero-width space | U+200B | Web pages, chat apps |
| Soft hyphen | U+00AD | Books and PDFs |

JavaScript's `\s` matches the non-breaking space but not the other two. This makes them and a few relatives visible:

```javascript
const reveal = (text) =>
  text.replace(/[\u00a0\u00ad\u200b-\u200f\u202f\u2060\ufeff]/g, (c) =>
    '[U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0') + ']'
  );
```

Look before you delete. U+200D, the zero-width joiner, holds some emoji together, and U+200C is needed to spell words correctly in Persian.

## Garbled accents

If `é` shows up as `Ã©`, the text was saved as UTF-8 and read as Windows-1252, an older one-byte encoding. UTF-8 stores `é` as two bytes, and the wrong decoder turned each of them into its own character. This is known as mojibake.

The fix is to read the file again with the right encoding, not to search and replace the symbols. To prevent it:

- Put `<meta charset="utf-8">` at the top of the `<head>` in HTML.
- Send `Content-Type: text/html; charset=utf-8` from the server.
- Name the encoding when you read a file, for example `fs.readFileSync(path, 'utf8')`.
- In MySQL, use `utf8mb4`. The older `utf8`, now called `utf8mb3`, can't store emoji.

A `�` is different. It means the original byte is already gone, so you need the source file again.

## Showing pasted text on a page

Cleaning whitespace doesn't make text safe to put into HTML. If a page shows what somebody typed, the browser must not read it as markup. In the browser, set `element.textContent` instead of `innerHTML`. If you build HTML as a string, escape it:

```javascript
const escapeHtml = (text) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
```

The `&` has to come first, or the other replacements get escaped twice. Validate on the server as well, because checks in the browser can be skipped.

## Common questions

### Should I use LF or CRLF?

LF, unless something on Windows specifically needs CRLF, such as `.bat` files. Current Windows editors, Notepad included, open LF files correctly.

### Does changing line endings change my text?

Only the invisible characters at the end of each line. The words stay the same, but the file size and its checksum change.

### How do I see these characters in my editor?

VS Code shows LF or CRLF in the status bar. Click it, pick the other one and save to convert the file. It also highlights unusual invisible characters by default, except in plain text and Markdown files.
