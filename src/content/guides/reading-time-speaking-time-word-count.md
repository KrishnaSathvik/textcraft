---
title: Reading and speaking time from word count
seoTitle: Words to Minutes, Reading Time and Speaking Time Chart
description: Tables that turn word count into minutes of silent reading and speaking, how many words fit in a 5, 10 or 20 minute talk, and when the estimate is off.
tool: word-counter
date: 2026-06-24
updated: 2026-12-25
related: how-many-words-should-a-blog-post-be, word-counting-beyond-simple
---
Divide the word count by 225 for silent reading and by 130 for speaking aloud. A text of 1,000 words takes about four and a half minutes to read and a little under eight minutes to say. The [Word Counter](/word-counter) shows both as you type. Under a minute it shows seconds, and above that it rounds to the nearest minute.

## Words to minutes

| Words | Silent reading | Speaking |
|-------|----------------|----------|
| 300 | 1 min 20 sec | 2 min 18 sec |
| 500 | 2 min 13 sec | 3 min 51 sec |
| 800 | 3 min 33 sec | 6 min 9 sec |
| 1,000 | 4 min 27 sec | 7 min 42 sec |
| 1,500 | 6 min 40 sec | 11 min 32 sec |
| 2,000 | 8 min 53 sec | 15 min 23 sec |
| 3,000 | 13 min 20 sec | 23 min 5 sec |

## How long 500 words take out loud

Reading 500 words aloud takes about 2 minutes 45 seconds at a normal reading pace, and just under 4 minutes as a talk. A slow speaker needs about four and a half.

| Words | Reading aloud, 183 a minute | Giving a talk, 130 a minute |
|-------|-----------------------------|-----------------------------|
| 250 | 1 min 22 sec | 1 min 55 sec |
| 500 | 2 min 44 sec | 3 min 51 sec |
| 750 | 4 min 6 sec | 5 min 46 sec |
| 1,000 | 5 min 28 sec | 7 min 42 sec |
| 1,500 | 8 min 12 sec | 11 min 32 sec |

Use the middle column for reading a page to one person or checking a draft by ear. Use the right-hand column for a speech or a presentation, where you pause and stress words. To know your own time, read 250 words with a timer and double the result.

## Minutes to words

This is the table you need when you have a time slot to fill.

| Talk | Slow, 110 a minute | Normal, 130 | Fast, 150 |
|------|--------------------|-------------|-----------|
| 1 minute | 110 | 130 | 150 |
| 3 minutes | 330 | 390 | 450 |
| 5 minutes | 550 | 650 | 750 |
| 10 minutes | 1,100 | 1,300 | 1,500 |
| 20 minutes | 2,200 | 2,600 | 3,000 |
| 30 minutes | 3,300 | 3,900 | 4,500 |

Plan for about 90% of the slot. A 20-minute talk with a script of 2,300 words leaves room for a pause, a laugh and a slide that won't load.

## Where the numbers come from

People read faster than they speak. A 2019 review by Marc Brysbaert, which [combined 190 studies](https://doi.org/10.1016/j.jml.2019.104047), found an average of 238 words a minute for silent reading of English non-fiction, and 183 for reading aloud. TextCraft uses 225 for reading, which is slightly careful.

Speaking to an audience is slower than reading aloud, because you pause, look up and stress words. Common advice for talks is 100 to 150 words a minute, and 130 is a comfortable middle.

## When reading takes longer

- The text is technical, or full of terms that are new to the reader.
- There are code samples, tables or formulas, which take longer than their word count suggests.
- English is the reader's second language.
- The reader takes notes.

For a tutorial with code, adding a quarter to the estimate is reasonable. On the other hand, many visitors to a web page skim it and never read every word.

## When speaking takes longer

- You show slides or a live demo.
- You take questions.
- An interpreter works alongside you. Plan for far fewer words.

Nerves can work the other way. Some people speed up in front of an audience, so the real talk ends sooner than the rehearsal.

## Example: a five-minute talk

1. The target is 5 × 130 = 650 words.
2. The first draft has 742 words, which is 5 minutes and 42 seconds.
3. You drop one story and get down to 640 words.
4. You read it aloud with a timer. It takes 5 minutes and 10 seconds, because of the pauses.
5. You cut two more sentences.

The rehearsal matters more than the formula. After one timed run you know your own speed: divide the words by the minutes and use that number next time.

## Adding "5 min read" to your posts

Count the words in the article body, without the menu and comments, and round up:

```javascript
function readingTime(text, wordsPerMinute = 225) {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}
```

Leave it off very short posts. "1 min read" doesn't help anyone decide.

## Common questions

### How many words is a five-minute speech?

About 650 at a normal pace. Plan for 550 if you speak slowly and 750 if you speak fast.

### How long does it take to read 500 words out loud?

Just under three minutes at a normal reading pace, and just under four minutes as a talk.

### How long does it take to read 1,000 words?

About four and a half minutes for an average adult reading silently.

### How many words are in a 10-minute video?

About 1,300 if someone talks the whole time. Demos and music lower that number.
