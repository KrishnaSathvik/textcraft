---
title: Remove duplicate lines and keep the order
seoTitle: Remove Duplicate Lines Without Sorting (Keep the Order)
description: Delete repeated lines without sorting the list in VS Code, Notepad++, Excel, Google Sheets, awk, PowerShell, Python or online, and find out why some copies stay.
tool: text-sorter
date: 2026-12-25
updated: 2026-12-25
related: sort-lines-vscode-notepad-plus-plus-terminal, sort-bullet-lists-for-blog-posts
---
Paste the list into the [Text Sorter](/text-sorter) and choose "Only remove duplicates". The first copy of each line stays where it is and the later ones are removed. For a file on Linux or macOS, run `awk '!seen[$0]++' list.txt`.

Many answers tell you to sort first. You only need that for tools that compare each line with the one above it, such as `uniq`.

## Example

| Before | After |
|--------|-------|
| pear | pear |
| apple | apple |
| pear | fig |
| fig | |
| apple | |

Sorting would have given apple, fig, pear. For a to-do list, a playlist, a log or a priority list, that loses information you can't get back.

## In an editor

### VS Code

Open the Command Palette with `Ctrl+Shift+P`, or `Cmd+Shift+P` on a Mac, and run "Delete Duplicate Lines". It keeps the first copy and the order. With nothing selected it cleans the whole file. Versions before 1.88 needed a selection.

You don't need the long search patterns that some guides give for this.

### Notepad++

Choose Edit > Line Operations > Remove Duplicate Lines. It keeps the first copy and works on the selection, or on the whole file if nothing is selected.

"Remove Consecutive Duplicate Lines", in the same menu, only removes copies that directly follow each other.

If identical lines survive, the file probably mixes two kinds of line endings. Choose Edit > EOL Conversion, convert the file and try again. The kind it already uses is grayed out, so pick another one and convert back afterwards if you need to.

## In a spreadsheet

- **Excel:** select the list, or the whole table if there are other columns next to it. Then choose Data > Remove Duplicates. The first copy stays. Excel treats "Apple" and "apple" as the same.
- **Google Sheets:** select the data in the same way, then Data > Data cleanup > Remove duplicates. It ignores capitals too.
- **Formula:** `=UNIQUE(A2:A100)` writes a clean copy next to your data, in the original order. It works in Google Sheets and in recent versions of Excel. In Sheets the formula tells "Apple" from "apple". In Excel it treats them as the same.

Be careful with tables. If you select only one column, only that column closes up, and its values no longer sit next to the right row. Select the whole table first, then tick the columns to compare. Each duplicate is then removed as a whole row.

## In a terminal

```bash
awk '!seen[$0]++' list.txt > clean.txt
```

`seen` counts how often each line has come by. The first time the count is zero, so the line is printed. After that it is skipped. This works on Linux and macOS. Write to a new file, because `> list.txt` would empty the original before `awk` can read it.

Three useful variations:

```bash
# Treat "Pear" and "pear" as the same line
awk '!seen[tolower($0)]++' list.txt

# Keep every blank line
awk '!NF || !seen[$0]++' list.txt

# Compare only the first column of a simple CSV file
awk -F, '!seen[$1]++' data.csv
```

To keep the last copy and not the first, turn the file around, remove duplicates and turn it back. On macOS, write `tail -r` in both places where Linux has `tac`:

```bash
awk 1 list.txt | tac | awk '!seen[$0]++' | tac
```

The `awk 1` adds a line break at the end of the file if there is none. Without it, the last line can end up stuck to another one.

`sort -u` also removes duplicates, but it returns the list in sorted order. `uniq` on its own misses every copy that isn't right below the first.

## In PowerShell

```powershell
Get-Content list.txt -Encoding utf8 | Select-Object -Unique | Set-Content clean.txt -Encoding utf8
```

This keeps the order, and "Pear" and "pear" stay separate. Always write to a new file here too. From version 7.4 you can add `-CaseInsensitive`. `Sort-Object -Unique` sorts the list and ignores capitals, so it can remove more than you expect.

## In code

```python
lines = ["pear", "apple", "pear", "fig"]
unique = list(dict.fromkeys(lines))  # ['pear', 'apple', 'fig']
```

```javascript
const lines = ['pear', 'apple', 'pear', 'fig'];
const unique = [...new Set(lines)]; // ['pear', 'apple', 'fig']
```

A Python `dict` and a JavaScript `Set` both remember the order in which things were added. Python's `set` doesn't, so `set(lines)` can shuffle the list.

## Why some duplicates stay

When two lines look the same but both survive, something invisible is different.

- **A space at the end.** `pear` and `pear ` don't match. Remove trailing spaces first. The [Line Breaks Remover](/line-breaks) does it with "Trim trailing spaces". Untick "Join lines", or your list becomes one line.
- **Capitals.** `Pear` and `pear` are different in most tools. Convert everything to lowercase in the [Case Converter](/case-converter), if losing the capitals is fine.
- **Line endings.** In a file that mixes Windows and Unix endings, some lines end in a hidden character. `tr -d '\r' < list.txt > fixed.txt` removes it. Text pasted into a web page doesn't have this problem.
- **Non-breaking spaces.** Text copied from a web page can hold spaces that look normal and aren't. In the Line Breaks Remover, "Collapse repeated spaces" turns them into normal ones. For more, see [invisible characters](/blog/line-break-handling).

## Common questions

### Which copy is kept, the first or the last?

The first, in every tool on this page. Only the `tac` command above keeps the last one.

### How do I see which lines were repeated?

Run `sort list.txt | uniq -d` to list each repeated line once, or `sort list.txt | uniq -c` to count every line. In the Text Sorter, the line under the result says how many duplicates were removed.

### What happens to blank lines?

They are all identical, so most tools keep the first and remove the rest. The Text Sorter removes all of them. The second `awk` variation above keeps them all.

### Does it work for a very large file?

`awk` has to remember every different line, so memory is the limit. A file of several gigabytes with few repeats may not fit. `sort -u` can handle that, because it uses temporary files, but you lose the order.
