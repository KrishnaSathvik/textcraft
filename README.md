# TextCraft

Text tools for developers and writers. Everything runs in the browser, and pasted text is not uploaded.

Live at [www.textcraft.dev](https://www.textcraft.dev).

## Tools

| Tool | What it does |
|------|--------------|
| [Text Sorter](https://www.textcraft.dev/text-sorter) | Sort lines, remove duplicates |
| [Case Converter](https://www.textcraft.dev/case-converter) | camelCase, PascalCase, snake_case, kebab-case, Title Case and more |
| [Line Breaks Remover](https://www.textcraft.dev/line-breaks) | Repair text copied from PDFs, emails and Word |
| [Text Diff Checker](https://www.textcraft.dev/diff-checker) | Compare two texts by line or by word |
| [Word Counter](https://www.textcraft.dev/word-counter) | Words, characters, sentences, reading and speaking time |
| [Lorem Ipsum Generator](https://www.textcraft.dev/lorem-ipsum) | Placeholder text, plain or as HTML |

## Development

```bash
npm install
npm run dev        # http://localhost:8080
npm run test:run
npm run lint
npm run build      # writes dist/
```

React 18, TypeScript, Tailwind CSS and Vite.

## How the build works

`npm run build` has three steps: it builds the browser files, builds the same app for Node, and then runs `scripts/prerender.mjs`. That script writes a finished HTML file for every page, plus `404.html`, `sitemap.xml`, `robots.txt` and `llms.txt`. In the browser, React takes over the finished HTML.

Because of this, the first render must not depend on the browser. Read `localStorage`, `window` and random values in event handlers or effects.

## Where things are

| Path | Contents |
|------|----------|
| `src/config/tools.ts` | The six tools: names, page titles, descriptions, reference text, questions. The home page, sitemap and structured data are built from it. |
| `src/content/guides/` | One markdown file per guide. The file name is the address under `/blog/`. |
| `src/lib/text/` | The text functions behind the tools, with tests |
| `src/lib/head.ts` | Titles, descriptions, canonical addresses and structured data |
| `src/pages/` | Pages |
| `src/index.css` | Colors for dark and light |
| `vercel.json` | Redirects from removed pages, and headers |

### Add a guide

1. Create `src/content/guides/my-guide.md` with the same header lines as the others.
2. Add it to `guides` of its tool in `src/config/tools.ts`.
3. Run `npm run test:run`. The tests check that links, titles and descriptions are in order.

When you change a guide, set its `updated` date. For the home and tool pages, change `PAGES_UPDATED` in `src/config/site.ts`.

## Visitor numbers

Page views are counted with [Vercel Web Analytics](https://vercel.com/docs/analytics), which doesn't use cookies. It has to be switched on once in the Vercel project, under Analytics.

## Contact

textcraftdev@gmail.com

## License

Proprietary. All rights reserved. See [LICENSE](LICENSE).
