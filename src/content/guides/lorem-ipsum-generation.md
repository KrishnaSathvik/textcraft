---
title: How much lorem ipsum to use in a mockup
seoTitle: How Much Lorem Ipsum to Use in Mockups and Templates
description: How many words of placeholder text to use for cards, headlines and articles, how to test a layout with short and long text, and when to use real copy instead.
tool: lorem-ipsum
date: 2025-09-05
updated: 2026-12-25
related: word-counting-beyond-simple, how-many-words-should-a-blog-post-be
---
Use about as much placeholder text as the real page will have, then test once with far less and once with far more. The [Lorem Ipsum Generator](/lorem-ipsum) gives you an exact number of words, sentences or paragraphs. Sentences and paragraphs can also come as HTML.

## Starting points

| Part of the page | Placeholder to generate |
|------------------|-------------------------|
| Headline | 4 to 10 words |
| Intro under a headline | 15 to 30 words |
| Card or list item | 1 to 2 sentences |
| Product description | 1 to 2 paragraphs |
| Article page | 14 to 20 paragraphs |
| Table cell | 1 to 4 words |

A generated sentence has 8 to 19 words and a paragraph about 60, so 14 to 20 paragraphs come to roughly 850 to 1,200 words. The generator makes up to 20 at a time. For more, generate a second batch.

If the site already exists, measure it instead. Paste a few real entries into the [Word Counter](/word-counter) and use the shortest, a typical one and the longest.

## Test three lengths, not one

A layout that is only tested with tidy, equal blocks of text breaks when real content arrives. For each part of the page, try:

1. **Almost nothing.** One word in a card shows whether the box collapses or leaves a hole next to its neighbours.
2. **The normal amount.** This is the version you show people.
3. **Too much.** Three times the normal amount shows whether text overflows, pushes a button off the screen or gets cut off.

Lorem ipsum hides one more problem. Its words are fairly short, so add one very long word or a web address without spaces. If it sticks out of its box on a phone, this CSS fixes it:

```css
.card {
  overflow-wrap: anywhere;
}
```

`anywhere` also lets an item in a flex or grid layout get narrower than its longest word. With the older `overflow-wrap: break-word`, the item needs `min-width: 0` as well.

## Plain text or HTML

Choose plain text for Figma, slides and form fields. For a template, tick "Wrap in HTML <p> tags", so that each paragraph gets its own tag. The result has this form:

```html
<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
<p>Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
```

Classic words suit most mockups. Tech and Corporate use English words, which can look more natural in a business layout.

A generator only makes paragraphs. A real article also has headings, lists, links, quotes and images, so add at least one of each to an article template before you call it finished.

## Filling a page from code

For a page with many items, generating the text in code is quicker than pasting it. This makes twelve cards with different lengths, and the same ones on every reload:

```javascript
const WORDS = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do'.split(' ');

const placeholder = (length, offset = 0) =>
  Array.from({ length }, (_, i) => WORDS[(i + offset) % WORDS.length]).join(' ');

const cards = Array.from({ length: 12 }, (_, i) => ({
  title: placeholder(2 + (i % 5), i),
  body: placeholder(8 + i * 3, i),
}));
```

Text that stays the same between reloads matters for screenshot tests. If it is random, every run looks like a change.

## When real words are better

Placeholder text is useful while people should look at the layout, because nobody starts editing the sentences. It gets in the way when:

- **The words are the design.** Buttons, menus, error messages and empty states need real text from the start.
- **You are testing with users.** People can't tell you whether a page makes sense if it says nothing.
- **The content has a shape.** Prices, dates, names and addresses should look like prices, dates, names and addresses.
- **The site will be translated.** German and Finnish text often runs longer than English. Lorem ipsum won't show you that.

## Where the text comes from

Lorem ipsum is based on "De finibus bonorum et malorum", which Cicero wrote in 45 BC. Words were removed and altered, so the result looks like Latin but doesn't say anything. "Lorem" itself is the tail end of "dolorem", the Latin word for pain.

## Before you launch

Placeholder text on a live page looks like a mistake to visitors, and search engines can index it. Search the project for it:

```bash
grep -rinE "lorem|ipsum|dolor|consectetur|adipiscing" src/ content/
```

This finds classic text only. If you used Tech or Corporate words, search for a phrase that you pasted.

Check the database as well, because the text may have been pasted into the CMS and not the code. Page descriptions, image alt text and email templates are the places it hides longest.

## Common questions

### Is it bad for search to use lorem ipsum?

Only if it goes live. On a private test site it does no harm, as long as search engines can't reach the site.

### Can I use the generated text freely?

Yes. The source is more than two thousand years old and the output is random words.
