---
title: Fix curly quotes that break code
seoTitle: "Smart Quotes in Code: Fix the Error and Turn Them Off"
description: Code copied from Word, Google Docs or a web page often fails because its quotes are curly. See the error messages, replace the quotes safely and stop it happening.
tool: line-breaks
date: 2026-12-25
updated: 2026-12-25
related: line-break-handling, remove-extra-line-breaks-from-pdf-word-email
---
Programming languages expect straight quotes, `"` and `'`. Word processors and many websites replace them with curly ones, `“ ”` and `‘ ’`, which most languages don't accept. To fix a snippet, paste it into the [Line Breaks Remover](/line-breaks), tick "Convert smart quotes" and untick the other options.

Two of those matter most, because they are on by default. "Join lines" runs the lines of your code together, and "Collapse repeated spaces" removes the indentation, which breaks Python. "Keep paragraph breaks" goes gray when "Join lines" is off, so you can leave it.

## What the error looks like

| Where | Message |
|-------|---------|
| Python | `SyntaxError: invalid character '“' (U+201C)` |
| Python, only the closing quote is curly | `SyntaxError: unterminated string literal` |
| Python 3.8 and earlier 3 versions | `SyntaxError: invalid character in identifier` |
| JavaScript in Chrome and Node.js | `SyntaxError: Invalid or unexpected token` |
| JavaScript in Firefox | `SyntaxError: illegal character U+201C` |
| `JSON.parse` in Node.js, curly quotes around a key | `Expected property name or '}' in JSON at position 1` |
| SQLite | `no such column: ‘Ann’` |
| C, with GCC | `stray '\342' in program` |

`U+201C` and `U+201D` are the double curly quotes. `U+2018` and `U+2019` are the single ones, and `U+2019` is also the curly apostrophe.

### When the error is missing or misleading

Some places treat curly quotes as ordinary letters. These are harder to find.

- **Bash and zsh.** `git commit -m “fix login bug”` is read as three separate words, so Git complains that it can't find `login`. `echo “hello”` prints the quotes.
- **HTML.** In `<a href=”https://example.com”>`, the curly quotes become part of the address and the link goes nowhere.
- **CSV.** `“Smith, Ann”,30` has three columns, not two, because the comma is no longer protected.
- **YAML and .env files.** The quotes end up inside the value.

PowerShell is the exception. It [treats curly quotes as normal ones](https://learn.microsoft.com/powershell/module/microsoft.powershell.core/about/about_quoting_rules), so the same `git commit` line can work there and fail in Bash.

## Replace them

### In your editor

In VS Code, open Find and Replace, switch on regular expressions with the `.*` button and run two replacements:

| Find | Replace with |
|------|--------------|
| `[“”„‟]` | `"` |
| `[‘’‚‛]` | `'` |

Notepad++ can do the same with "Regular expression" selected in its Replace window.

### In a terminal

```bash
sed -e 's/“/"/g' -e 's/”/"/g' -e "s/‘/'/g" -e "s/’/'/g" notes.py > fixed.py
```

This covers the four quotes used in English. Each quote gets its own rule on purpose. The shorter form `[“”]` goes wrong on systems that aren't set to UTF-8, where it can turn one curly quote into three straight ones.

To find the lines first, without changing anything:

```bash
grep -n -e '“' -e '”' -e '‘' -e '’' notes.py
```

### In JavaScript or Python

```javascript
const straighten = (text) =>
  text.replace(/[“”„‟]/g, '"').replace(/[‘’‚‛]/g, "'");
```

```python
table = str.maketrans("“”„‟‘’‚‛", "\"\"\"\"''''")
clean = text.translate(table)
```

## Check these after replacing

Replacing every curly quote can cause a new error, because some of them were meant to be there.

- **Apostrophes inside single quotes.** `'don’t'` works. After the replacement it is `'don't'`, and the string ends after `don`. Use double quotes around it: `"don't"`.
- **Quotes inside double quotes.** `"She said “yes”"` turns into `"She said "yes""`. Use single quotes on the outside, or put a backslash before the inner ones.
- **Code that handles curly quotes.** A search pattern or a test may contain `“` on purpose. It gets changed as well, often without any error.
- **Text that readers see.** Curly quotes are correct in headings, articles and messages. Only fix the code around them.

For a long file, compare the old and the new version in the [Text Diff Checker](/diff-checker) before you save.

## Dashes and spaces from the same source

Whatever changed the quotes usually changed other characters too.

- **Dashes.** `--version` becomes `–version` or `—version`, and the command reports an unknown command or option. Type the hyphens again.
- **Three dots.** `...` may have become the single character `…`, which breaks the spread syntax in JavaScript.
- **Spaces.** A non-breaking space looks like a normal one, but Python and most shells don't treat it that way. The guide to [invisible characters](/blog/line-break-handling) shows how to find it.

"Convert smart quotes" leaves dashes and dots alone, because it can't know which ones belong in your text.

## Stop it from happening

| Program | Setting |
|---------|---------|
| Word on Windows | File > Options > Proofing > AutoCorrect Options > AutoFormat As You Type. Clear "Straight quotes" with "smart quotes". |
| Word on a Mac | The same box, in the AutoCorrect settings. |
| Google Docs | Tools > Preferences. Untick "Use smart quotes". |
| macOS, in apps that use its text settings | System Settings > Keyboard. Next to Text Input, click Edit and turn off "Use smart quotes and dashes". An app can have its own switch under Edit > Substitutions. |
| iPhone and iPad | Settings > General > Keyboard. Turn off Smart Punctuation. |

These settings only affect what you type from then on. Quotes that are already in the document stay curly.

In Word, pressing Undo (`Ctrl+Z`, or `Cmd+Z` on a Mac) right after typing a quote turns just that one straight again.

### If you publish code on a website

WordPress makes quotes curly when it shows a page, even if you typed straight ones. It also turns `--` into a dash. It [leaves text alone](https://developer.wordpress.org/reference/functions/wptexturize/) inside `<code>`, `<pre>` and `<kbd>`, so put every snippet in a Code block, and short commands in inline code. Then copy one from the published page and run it, the way a reader would.

## Common questions

### Why do curly quotes exist?

They are the normal quotes of printed text. Typewriters had only one key for opening and closing quotes, and programming languages took over that straight form.

### Can I use curly quotes inside a string?

Yes, in nearly every language. `"She said “yes”"` is valid in Python and JavaScript, for example. PowerShell is the exception, because there the curly quote ends the string. The quotes that start and end the string have to be straight.

### Is the backtick a quote too?

It is a different character. In JavaScript it marks a template string and in Bash it runs a command, so don't replace it with a single quote.
