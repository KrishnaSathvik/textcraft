---
title: camelCase, PascalCase, snake_case and kebab-case
seoTitle: camelCase vs PascalCase vs snake_case vs kebab-case
description: What each naming case looks like, which languages use it, how to convert between them in JavaScript, and where acronyms and digits go wrong.
tool: case-converter
date: 2025-09-05
updated: 2026-12-25
related: title-case-vs-sentence-case-headlines, alphabetize-list-online
---
Programming languages don't allow spaces in names, so developers join the words with capitals, underscores or hyphens. The four common styles are camelCase, PascalCase, snake_case and kebab-case. To switch a list of names from one to another, paste it into the [Case Converter](/case-converter), one name per line.

## The styles side by side

| Style | Example | Where you'll see it |
|-------|---------|---------------------|
| camelCase | `userProfileId` | JavaScript and Java variables, JSON keys |
| PascalCase | `UserProfileId` | Classes, TypeScript types, React components, C# methods |
| snake_case | `user_profile_id` | Python functions and variables, SQL columns, Rust functions |
| CONSTANT_CASE | `USER_PROFILE_ID` | Constants and environment variables |
| kebab-case | `user-profile-id` | URLs, CSS classes, HTML `data-` attributes, npm package names |

Two more are for people rather than compilers. Title Case (`User Profile Id`) is for headlines, and Sentence case (`User profile id`) is for buttons and body headings. There is a separate guide to [title case vs sentence case](/blog/title-case-vs-sentence-case-headlines).

## Where kebab-case doesn't work

In most languages the hyphen is the minus sign. JavaScript reads `user-profile` as `user` minus `profile`, so kebab-case is limited to strings, file names, URLs and markup. If an API returns kebab-case keys, you have to write `data['user-profile']` instead of `data.user-profile`.

## Moving between an API and your code

A common job is turning database or API names into the style your code uses. A Python back end might send this:

```json
{ "user_id": 42, "created_at": "2026-03-01", "is_active": true }
```

A TypeScript front end usually wants these names:

```typescript
interface User {
  userId: number;
  createdAt: string;
  isActive: boolean;
}
```

Paste the three field names into the converter, one per line, and choose camelCase. Each line is converted on its own, so you get three names back in the same order.

## Converting in JavaScript

The reliable way is to split the name into words first and then join the words in the new style. Going directly from one style to another needs a separate rule for every pair.

```javascript
function splitWords(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')     // userId      -> user Id
    .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')   // HTTPServer  -> HTTP Server
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((word) => word.toLowerCase());
}

const capitalize = (word) => word[0].toUpperCase() + word.slice(1);

const toSnake = (name) => splitWords(name).join('_');
const toKebab = (name) => splitWords(name).join('-');
const toPascal = (name) => splitWords(name).map(capitalize).join('');
const toCamel = (name) =>
  splitWords(name).map((word, i) => (i === 0 ? word : capitalize(word))).join('');

toSnake('parseHTTPResponse'); // parse_http_response
toCamel('order_line_items');  // orderLineItems
```

The second `replace` matters. Without it, `parseHTTPResponse` becomes `parse_httpresponse`, because nothing marks where the acronym ends and the next word begins.

This version handles plain English letters. For names with accents or other alphabets, use wider patterns. `\p{L}` is any letter, and `\p{M}` covers accents that are stored as separate characters:

```javascript
const splitWords = (name) =>
  name
    .normalize('NFC')
    .replace(/([\p{Ll}\p{M}\p{N}])(\p{Lu})/gu, '$1 $2')
    .replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, '$1 $2')
    .split(/[^\p{L}\p{M}\p{N}]+/u)
    .filter(Boolean)
    .map((word) => word.toLowerCase());

splitWords('naïveUser').join('_'); // naïve_user
```

## Things that go wrong

- **Acronyms don't survive a round trip.** `userID` becomes `user_id`, and `user_id` becomes `userId`. If your team writes `userID`, those names need a second look.
- **Plural acronyms split in the wrong place.** `userIDs` becomes `user_i_ds`, because the small `s` looks like the start of a word.
- **Digits are ambiguous.** Is `address2` one word or two? This converter keeps it together as `address2`. Some libraries, such as lodash, split it into `address_2`.
- **Two names can turn into one.** `userId` and `user_id` in the same file both become `user_id`. Check for duplicates after a bulk rename.
- **Leading underscores are lost.** `_privateField` becomes `privateField`, because the underscore counts as a separator.
- **Case rules depend on the language.** In Turkish the capital of `i` is `İ`. JavaScript's `toUpperCase()` ignores this, and `toLocaleUpperCase('tr')` respects it.

## Fixing text in ALL CAPS

The same tool repairs ordinary writing. `TEAM OFFSITE AGENDA FOR MARCH` becomes `Team Offsite Agenda For March` in Title Case and `Team offsite agenda for march` in Sentence case. Notice that the month lost its capital in the second one. No converter knows which words are names, so read the result once.

## Common questions

### Which case should I use for JSON keys?

There is no rule in the JSON standard. camelCase is a common choice for APIs used from JavaScript, and snake_case when the back end is Python or Ruby. Being consistent within one API matters more than which one you pick.

### Which case is best for URLs?

Lowercase kebab-case. Google recommends hyphens over underscores to separate words in URLs, and lowercase avoids two addresses that differ only in capitals.
