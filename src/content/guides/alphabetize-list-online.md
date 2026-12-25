---
title: How to alphabetize a list of names or lines
seoTitle: How to Alphabetize a List Online (Names, Lines, Columns)
description: Sort a list of names, words or spreadsheet cells from A to Z, sort by surname, and remove duplicates. Includes the mistakes that put lines in the wrong order.
tool: text-sorter
date: 2026-06-24
updated: 2026-12-25
related: sort-lines-vscode-notepad-plus-plus-terminal, sort-bullet-lists-for-blog-posts
---
Put one item on each line, paste the list into the [Text Sorter](/text-sorter) and keep "A to Z" selected. The sorted list appears next to it. Tick "Also remove duplicate lines" if the list may contain repeats.

## Example: a list of names

Before:

```
Zoe Martinez
Aaron Brooks
Mia Chen
Dev Patel
```

After sorting A to Z:

```
Aaron Brooks
Dev Patel
Mia Chen
Zoe Martinez
```

## Sorting by surname

The sorter compares lines from the left, so "Zoe Martinez" is filed under Z. To sort by surname, the surname has to come first on the line:

```
Brooks, Aaron
Chen, Mia
Martinez, Zoe
Patel, Dev
```

In Excel or Google Sheets you can make this column with a formula. For a first and last name in A2, `=TEXTAFTER(A2," ")&", "&TEXTBEFORE(A2," ")` works in Excel 365 and Excel 2024. In Google Sheets, `=REGEXREPLACE(A2,"^(\S+)\s+(.+)$","$2, $1")` does the same. Check names with more than two parts by hand.

## Sorting a spreadsheet column

Copy a single column and paste it in. Each cell becomes one line. When you're done, paste the result back into the same column.

Don't do this if the other columns belong to those cells, because only the copied column changes its order. Use the spreadsheet's own sort for that, so whole rows move together.

## Sorting a comma-separated list

`pears, apples, plums` is one line to the sorter. Split it first, with find and replace in VS Code or Word. In VS Code, switch on regular expressions and replace `, ` with `\n`. In Word, replace `, ` with `^p`. Google Docs can't insert line breaks this way.

## Removing duplicates

Before:

```
apple
banana
apple
cherry
banana
```

After sorting with duplicates removed:

```
apple
banana
cherry
```

Only exact copies are removed. "Apple" and "apple" are both kept, and so is "apple " with a space at the end. If you expect differences like these, run the list through the [Case Converter](/case-converter) in lowercase and trim the spaces with the [Line Breaks Remover](/line-breaks) first. Untick "Join lines" there, or the list becomes one line. Lowercase also takes the capitals off names, so do this only when you can live with that.

## Why a line ends up in the wrong place

- **It starts with a space.** Spaces sort before letters, so an indented line moves to the top. Delete the space before you sort.
- **It starts with a number.** In an alphabetical sort, 10 comes before 2, because the first characters are compared first. Use "Numbers up" for a numbered list. It reads plain numbers such as 12 at the start of a line, and not `1,200`, `$5` or `Item 10`.
- **It starts with "The" or "A".** Libraries skip these words when they file titles. The sorter doesn't, so write "Hobbit, The" if you need that order.
- **It starts with a bullet.** `- pear` and `* apple` are compared by their bullets first. Remove the bullets before sorting.

Capital letters aren't a problem. The sorter places "apple" and "Apple" next to each other. Some command-line tools compare raw character codes and put every capital first, so their result can look different.

## Common questions

### Can I sort from Z to A?

Yes. Choose "Z to A". "Reverse lines" is something else: it flips the list as it stands and doesn't sort it.

### What happens to blank lines?

They are dropped, whichever sort you choose.

### Can I shuffle a list into random order?

Not with the Text Sorter. In Google Sheets, select the range and choose Data, then Randomize range. On Linux, `shuf list.txt` does it.

### Is my list uploaded?

No. Sorting happens in your browser, and the list isn't sent anywhere.
