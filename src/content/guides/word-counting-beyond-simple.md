---
title: How word counters work, with JavaScript
seoTitle: How Word Counters Work (With JavaScript Examples)
description: Why two word counters disagree, how to count words in JavaScript with split, regex and Intl.Segmenter, and how to keep a live counter fast on long text.
tool: word-counter
date: 2025-09-05
updated: 2026-12-25
related: how-many-words-should-a-blog-post-be, reading-time-speaking-time-word-count
---
A word counter splits text on spaces and counts the pieces. The results differ between programs because each one makes its own choice about hyphens, dashes, numbers and languages that don't use spaces. This guide shows those choices in code. If you only need the number, paste the text into the [Word Counter](/word-counter).

## The simple version

```javascript
function countWords(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

countWords('Ship it on Friday.'); // 4
countWords('Ship it - on Friday.'); // 5, the dash was counted
```

`filter(Boolean)` drops the empty strings you get from spaces at the start or end. The second call shows the weak point: anything between two spaces is counted, including a lone dash or an arrow.

## Only count pieces with a letter or digit

```javascript
function countWords(text) {
  return text.split(/\s+/).filter((piece) => /[\p{L}\p{N}]/u.test(piece)).length;
}

countWords('Ship it - on Friday.'); // 4
countWords('Привет, мир');          // 2
```

`\p{L}` matches a letter in any alphabet and `\p{N}` matches any number character, including ½ and ². This is the rule that TextCraft uses.

Avoid the popular `/\b\w+\b/g`. In JavaScript, `\w` covers only `A-Z`, `a-z`, `0-9` and the underscore, so it finds no words at all in Russian or Arabic, and it splits `don't` into two.

## Where counters disagree

| Text | Split on spaces | `Intl.Segmenter` |
|------|-----------------|------------------|
| `don't` | 1 | 1 |
| `state-of-the-art` | 1 | 4 |
| `and/or` | 1 | 2 |
| `3.14` | 1 | 1 |
| `你好世界` | 1 | 2 |

Neither column is wrong. An essay limit in English normally means the first one, because that is close to what word processors do. Search and text analysis usually want the second.

## Languages without spaces

Chinese, Japanese and Thai don't put spaces between words, so splitting on spaces counts a whole sentence as one word. `Intl.Segmenter` is built into current browsers and Node.js and knows where words begin and end:

```javascript
function countWordsIn(text, locale) {
  const segmenter = new Intl.Segmenter(locale, { granularity: 'word' });
  let count = 0;
  for (const segment of segmenter.segment(text)) {
    if (segment.isWordLike) count++;
  }
  return count;
}

countWordsIn('你好世界', 'zh'); // 2
```

For these languages, limits are usually given in characters anyway.

## Characters have the same problem

`'👍🏽'.length` is 4 in JavaScript, although you see one thumb. `length` counts UTF-16 units, not what a reader would call a character. The Characters figure in TextCraft's Word Counter is `length` too, so it shows 4 for this emoji. To count what people see, use the segmenter with `granularity: 'grapheme'`. When you check a limit on another site, use the way that site counts.

## Word frequency

Counting which words appear most is a small step from here. Lowercase the text, split it into words, drop very common ones and tally the rest:

```javascript
const STOP_WORDS = new Set(['the', 'a', 'an', 'and', 'or', 'of', 'to', 'in', 'is', 'it']);

function topWords(text, limit = 10) {
  const counts = new Map();
  for (const word of text.toLowerCase().match(/[\p{L}\p{M}\p{N}]+(?:['’][\p{L}\p{M}\p{N}]+)*/gu) ?? []) {
    if (!STOP_WORDS.has(word)) counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1]).slice(0, limit);
}
```

The pattern keeps `don't` in one piece and ignores quote marks around a word. `\p{M}` covers accents and vowel signs that are stored as separate characters, as in Hindi. This needs no machine learning and gives the same answer every time. It treats "run" and "running" as different words. Joining those is called stemming, and a language library does it better than a few lines of your own.

## Keeping a live counter fast

A counter that updates while someone types runs on every key press. On a short text nobody notices. On a whole book the page starts to lag.

- **Measure first.** Wrap the call in `performance.now()` and paste in the longest text you expect. Try it on a phone too.
- **Wait for a pause.** Run the count once typing stops for about 200 ms.
- **Make one pass.** Counting words, sentences and lines in separate passes over a long text multiplies the work.
- **Move heavy work off the page.** A Web Worker keeps typing smooth when a calculation takes longer than about 50 ms.

```javascript
function debounce(fn, ms = 200) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

input.addEventListener('input', debounce(() => updateCounts(input.value)));
```

You may read that joining an array is much faster than adding strings with `+=`. Current JavaScript engines handle both well, so measure before you rewrite anything for that reason.

## Common questions

### Do numbers count as words?

In most counters, yes. `2026` stands between two spaces, so it counts as one word.

### Do headings, footnotes and references count?

A counter counts whatever you paste. Word can include footnotes in its own count and Google Docs leaves them out, which is one reason why the two disagree. Whether they should count is up to the person who set the limit, so ask if the instructions don't say.

### Do emoji count as words?

Not here, because they contain no letter or digit. The exception is number emoji such as 5️⃣, which are built from a real digit. A counter that only splits on spaces does count them.
