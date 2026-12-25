---
title: Fix broken lines when pasting into newsletters
seoTitle: Fix Line Breaks When Pasting Into Substack, Mailchimp or WordPress
description: Pasted text full of short lines or double gaps in Substack, Beehiiv, Mailchimp or WordPress? How to clean it before you paste, and what to check before sending.
tool: line-breaks
date: 2026-06-24
updated: 2026-12-25
related: remove-extra-line-breaks-from-pdf-word-email, how-many-words-should-a-blog-post-be
---
If the text comes from a PDF or a plain-text email, clean it before it goes into the editor. Paste it into the [Line Breaks Remover](/line-breaks), copy the joined paragraphs, then paste them into Substack, Beehiiv, Mailchimp or WordPress. Text from Word or Google Docs usually needs no joining, so paste it without formatting instead. Add headings, links and bold after that.

## What goes wrong

| Copied from | What you see in the editor |
|-------------|----------------------------|
| PDF | Every sentence is cut into short lines |
| Plain-text email | Short lines, and `>` marks from replies |
| Word or Google Docs | Odd fonts, or double gaps between paragraphs |
| Another blog editor | An empty paragraph after every paragraph |

The first two are real line breaks in the text, and joining the lines fixes them. [Remove any `>` marks](/blog/remove-extra-line-breaks-from-pdf-word-email) first. The last two usually come from hidden formatting that travels with the text, and pasting without formatting fixes those. Double gaps can also be empty paragraphs in the document itself. Delete them there.

## Text from a PDF or an email

1. Copy the text from the source. In an email, take out the `>` marks.
2. Paste it into the Line Breaks Remover. "Join lines" and "Keep paragraph breaks" are already on.
3. Check that each paragraph is one block, with one blank line between paragraphs. If everything became one block, the source had no blank lines. Add one where each paragraph should end.
4. Copy the result and paste it into your editor. It has no formatting to bring along.
5. Add headings, links, bold and images.

## Text from Word, Google Docs or another editor

1. Copy the text from the source.
2. In your editor, paste with Ctrl+Shift+V, or Cmd+Shift+V on a Mac. In Safari it is Option+Shift+Cmd+V. This leaves the old formatting behind.
3. Delete any empty paragraphs, then add headings, links and bold again.

Don't run this kind of text through "Join lines". If its paragraphs have no blank line between them, they all become one.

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

- **Lists.** Copy the list on its own, untick "Join lines", and apply the bullets in the editor. If the order doesn't matter, you can [sort the list](/blog/sort-bullet-lists-for-blog-posts) as well.
- **Signatures and addresses.** Each line should stay on its own line. In most editors, Shift+Enter gives you a new line without the gap of a new paragraph.
- **Quotes and poems.** Paste them with "Join lines" unticked.

## Smart quotes

Word and Google Docs turn straight quotes into curly ones. In a newsletter that is usually what you want, so leave "Convert smart quotes" unticked for ordinary text. Tick it for code, coupon codes and anything a reader may copy into a program.

## If the gaps are still there

- **The editor adds its own space.** Most editors put space around every paragraph. An empty paragraph between two others doubles the gap.
- **Hidden formatting is still in there.** Select the text and clear its formatting. The name differs: in Beehiiv it is "Reset text formatting" in the block menu. If your editor has nothing like it, cut the text and paste it back without formatting.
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
