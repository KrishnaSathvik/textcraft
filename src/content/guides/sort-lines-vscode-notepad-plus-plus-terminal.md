---
title: Sort lines in VS Code, Notepad++ and the terminal
seoTitle: How to Sort Lines in VS Code, Notepad++ and the Terminal
description: Sort lines alphabetically or by number in VS Code, Notepad++, PowerShell and with the sort command, and find out why each one puts the same list in a different order.
tool: text-sorter
date: 2026-12-25
updated: 2026-12-25
related: alphabetize-list-online, remove-duplicate-lines-keep-order
---
In VS Code, open the Command Palette and run "Sort Lines Ascending". In Notepad++, open Edit > Line Operations and pick one of the sort commands. In a Linux or macOS terminal, run `sort file.txt`. PowerShell has its own command, shown below. If the text isn't in a file yet, paste it into the [Text Sorter](/text-sorter).

They don't all give the same order. Capital letters and numbers are where they differ, so check those first.

## VS Code

1. Select the lines. To sort the whole file, select nothing.
2. Press `Ctrl+Shift+P`, or `Cmd+Shift+P` on a Mac.
3. Type "sort lines" and choose "Sort Lines Ascending" or "Sort Lines Descending".

Many older answers say that you have to select the text first. That was true until version 1.88, from March 2024. Since then the command sorts the whole file when nothing is selected.

There is no shortcut by default. To add one, open "Preferences: Open Keyboard Shortcuts", search for "sort lines" and press the plus sign next to the command.

### What VS Code can't do

The built-in command compares lines the way a dictionary does. "apple" and "Apple" end up next to each other, but `file10` comes before `file2`. Punctuation follows language rules too, so `a_b_c` comes before `a_b.txt`. People have [asked for a setting](https://github.com/microsoft/vscode/issues/48123) to change this, and there isn't one yet.

For other orders, install the free [Sort lines extension](https://github.com/Tyriar/vscode-sort-lines). It adds "Sort lines (natural)", which puts `file2` before `file10`, and sorting by line length. Unlike the built-in command, it only works on lines you have selected. It also takes over the `F9` key, which normally sets a breakpoint. Its page shows how to give the key back.

## Notepad++

Go to Edit > Line Operations. The commands work on the selected lines, or on the whole file if nothing is selected. Each one comes in an ascending and a descending version.

| Command | Use it for |
|---------|------------|
| Lexicographically | An exact sort by character code. `Zebra` comes before `apple`, because all capitals come first. |
| Lex. ignoring case | Word lists with mixed capitals. |
| In locale order | Names and words with accents, by the rules of your Windows language. Puts `file2` before `file10`. |
| As integers | Whole numbers, and names such as `item9` and `item11`. |
| As decimals (dot) or (comma) | Numbers such as `19.99`. Pick the decimal sign you use. Lines that start with a sign such as `$` aren't sorted. |
| By length | Shortest or longest line first. |

If integers come out in a strange order, look for spaces in front of them. [The manual](https://npp-user-manual.org/docs/editing/) explains that leading spaces count, so numbers lined up on the right don't sort by value.

To sort by a column in the middle of the lines, hold `Alt` and drag over that column first. Whole lines move, but only the selected part decides the order.

## Linux and macOS

`sort` prints the result and leaves the file alone.

| Command | Result |
|---------|--------|
| `sort list.txt` | Sorted by the language setting of your system |
| `sort -r list.txt` | The same, from Z to A |
| `sort -f list.txt` | Ignoring capitals |
| `sort -n list.txt` | By the number at the start of the line |
| `sort -V list.txt` | `file2` before `file10`, `v1.9` before `v1.10` |
| `sort -h list.txt` | Sizes such as `900K`, `2M` and `1G` |
| `sort -u list.txt` | Sorted, with duplicates removed |
| `sort -t, -k2,2n data.csv` | A simple CSV file by its second column, as a number |

To save the result over the same file, use `-o`:

```bash
sort -o list.txt list.txt
```

Never write `sort list.txt > list.txt`. The shell empties the file before `sort` reads it, and your list is gone.

### Why the order changes between computers

`sort` follows the language setting of the system. One computer puts "apple" before "Banana", and another puts every capital first. If a script or a colleague depends on the order, fix it:

```bash
LC_ALL=C sort list.txt
```

This compares plain character codes, so the result is the same everywhere, with capitals before small letters.

## PowerShell

```powershell
Get-Content list.txt | Sort-Object
Get-Content list.txt | Sort-Object { [int]$_ }
Get-Content list.txt | Sort-Object { $_.Length }
```

The first line sorts alphabetically and ignores capitals. The second sorts whole numbers by value. It shows an error for any line that isn't a number, but still puts that line in the result. The third sorts by length. Add `-Descending` to turn any of them around.

To save the result, write to a new file. The encoding setting keeps accents intact in the older PowerShell that comes with Windows:

```powershell
Get-Content list.txt -Encoding utf8 | Sort-Object | Set-Content sorted.txt -Encoding utf8
```

## The same list, sorted five ways

The list is `file10`, `file2`, `File1`, `apple` and `Banana`.

| Where | Order |
|-------|-------|
| VS Code, and Text Sorter "A to Z" | apple, Banana, File1, file10, file2 |
| Notepad++, Lexicographically | Banana, File1, apple, file10, file2 |
| `LC_ALL=C sort` | Banana, File1, apple, file10, file2 |
| `sort -f` | apple, Banana, File1, file10, file2 |
| `sort -V` with `LC_ALL=C` | Banana, File1, apple, file2, file10 |

If two people sort the same file and Git shows changes, this is usually the reason.

## Common questions

### How do I sort without opening a file?

Paste the lines into the [Text Sorter](/text-sorter). It sorts A to Z, by length or by the number at the start of each line, and can remove duplicates at the same time. It drops blank lines.

### How do I sort lines and remove duplicates together?

Use `sort -u` on Linux and macOS, or `Sort-Object -Unique` in PowerShell, which also ignores capitals. In VS Code and Notepad++, run the sort command and the duplicate command one after the other. To drop duplicates without sorting, see [how to keep the order](/blog/remove-duplicate-lines-keep-order).

### Why does 10 come before 2?

An alphabetical sort compares one character at a time, and 1 comes before 2. Use a numeric sort: "As integers" in Notepad++, `sort -n` on Linux and macOS, or "Numbers up" in the Text Sorter.

### How do I sort only part of a file?

Select those lines in VS Code or Notepad++ before you run the command. The rest of the file stays where it is.
