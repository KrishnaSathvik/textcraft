---
title: Fix broken lines when pasting into newsletters
seoTitle: Fix Line Breaks When Pasting Into Substack, Mailchimp or WordPress
description: Pasted text full of short lines or double gaps in Substack, Beehiiv, Mailchimp or WordPress? How to clean it before you paste, and what to check before sending.
tool: line-breaks
date: 2026-06-24
updated: 2026-12-25
related: remove-extra-line-breaks-from-pdf-word-email, how-many-words-should-a-blog-post-be
---
Clean the text before it goes into the editor. Paste it into the [Line Breaks Remover](/line-breaks), copy the joined paragraphs, then paste them into Substack, Beehiiv, Mailchimp or WordPress without formatting. Add headings, links and bold after that.

## What goes wrong

| Copied from | What you see in the editor |
|-------------|----------------------------|
| PDF | Every sentence is cut into short lines |
| Plain-text email | Short lines, and `>` marks from replies |
| Word or Google Docs | Odd fonts, or double gaps between paragraphs |
| Another blog editor | An empty paragraph after every paragraph |

The first two are real line breaks in the text, and joining the lines fixes them. The last two usually come from hidden formatting that travels with the text. Pasting without formatting fixes those.

## Step by step

1. Copy the text from the source.
2. Paste it into the Line Breaks Remover. "Join lines" and "Keep paragraph breaks" are already on.
3. Check that each paragraph is one block, with one blank line between paragraphs.
4. Copy the result.
5. In your editor, paste with Ctrl+Shift+V, or Cmd+Shift+V on a Mac. In most browsers this leaves the old formatting behind.
6. Add headings, links, bold and images.

## Example

Before, from a PDF:

```
This week we shipped three updates
that writers asked for most: faster
word count, cleaner paste, and
better mobile tools.
```

After:

```
This week we shipped three updates that writers asked for most: faster word count, cleaner paste, and better mobile tools.
```

## Lists, signatures and sponsor blocks

Joining turns a list into one long sentence. Handle these parts separately:

- **Lists.** Copy the list on its own, untick "Join lines", and apply the bullets in the editor. If the order doesn't matter, you can [sort the list](/blog/sort-bullet-lists-for-blog-posts) at the same time.
- **Signatures and addresses.** Each line should stay on its own line. In most editors, Shift+Enter gives you a new line without the gap of a new paragraph.
- **Quotes and poems.** Paste them with "Join lines" unticked.

## Smart quotes

Word and Google Docs turn straight quotes into curly ones. In a newsletter that is usually what you want, so untick "Convert smart quotes" for ordinary text. Leave it ticked for code, coupon codes and anything a reader may copy into a program.

## If the gaps are still there

- **The editor adds its own space.** Most editors put space around every paragraph. If you also leave a blank line between them, you get twice the gap. Delete the empty paragraphs.
- **Hidden formatting is still in there.** Select the text and use the editor's "Clear formatting" button.
- **It looks right in the editor and wrong in the email.** Mail programs show the same newsletter differently. Send a test to yourself and open it on a phone.

## Before you send

- No line break in the middle of a sentence
- No "infor- mation" left over from a PDF hyphen
- Links go to the right place
- Subject line and preview text are filled in, since they are separate from the body
- A test email looks right on a phone

If you aim for a certain length, check it with the [Word Counter](/word-counter).

## Common questions

### Should I add links before or after cleaning?

After. The tool works on plain text, so links and bold are lost when you paste into it.

### Can I paste straight from Google Docs?

Often, yes. Docs keeps its paragraphs, so the lines don't break. If the fonts or gaps look wrong, paste without formatting.

### Is an unpublished draft safe to paste here?

The text is processed in your browser and isn't uploaded or stored.
