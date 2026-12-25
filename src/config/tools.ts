/**
 * Single source of truth for the six tools: routes, page titles, copy shown on
 * the page, FAQs and the guides that belong to each tool. Navigation, the home
 * page, structured data, the sitemap and llms.txt are all built from this list.
 */

export interface Faq {
  question: string;
  answer: string;
}

export interface GuideLink {
  slug: string;
  title: string;
}

export interface ToolConfig {
  slug: string;
  path: string;
  name: string;
  /** Before / after sample shown on the home page tile. */
  sample: { input: string[]; output: string[] };
  /** One line under the name on the home page and the H1 on the tool page. */
  summary: string;
  seoTitle: string;
  seoDescription: string;
  /** Always-visible reference text below the tool. */
  details: { heading: string; items: { term: string; text: string }[] };
  faqs: Faq[];
  guides: GuideLink[];
}

export const TOOLS: ToolConfig[] = [
  {
    slug: 'text-sorter',
    path: '/text-sorter',
    name: 'Text Sorter',
    sample: { input: ['pear', 'apple', 'pear'], output: ['apple', 'pear'] },
    summary: 'Sort lines A to Z, by length or by number, and remove duplicate lines.',
    seoTitle: 'Text Sorter: Sort Lines Alphabetically and Remove Duplicates',
    seoDescription:
      'Paste a list and sort the lines A to Z, Z to A, by length or by number. Remove duplicate lines in the same pass, then copy or download the result.',
    details: {
      heading: 'How each sort works',
      items: [
        {
          term: 'A to Z and Z to A',
          text: 'Uses your browser’s language rules, so “apple” and “Apple” sit next to each other and accented letters land where a dictionary would put them. It is not a raw ASCII sort, which would put every capital letter first.',
        },
        {
          term: 'Shortest and longest first',
          text: 'Counts the characters in each line, spaces included. Lines of the same length keep the order you pasted them in.',
        },
        {
          term: 'Numbers up and down',
          text: 'Reads the number at the start of each line, so 2 comes before 10. An alphabetical sort puts 10 first because it compares one character at a time. Lines that don’t start with a number go to the end.',
        },
        {
          term: 'Remove duplicates',
          text: 'Keeps the first copy of each line and drops the rest. The match is exact, so “Pear”, “pear” and “pear ” with a trailing space count as three different lines. Tick “Also remove duplicate lines” to combine this with any other sort.',
        },
        {
          term: 'Reverse lines',
          text: 'Flips the list from bottom to top without sorting it, which is handy for log output and changelogs.',
        },
        {
          term: 'Blank lines',
          text: 'Dropped in every mode. The counter below the tool shows how many lines went in and how many came out.',
        },
      ],
    },
    faqs: [
      {
        question: 'How do I sort a list alphabetically?',
        answer:
          'Put one item on each line, paste the list on the left and keep “A to Z” selected. The sorted list appears on the right as you type.',
      },
      {
        question: 'Can I sort a column from Excel or Google Sheets?',
        answer:
          'Yes. Copy a single column and paste it in. Each cell becomes one line. If you copy several columns, each row stays together on one line and is sorted by its first column.',
      },
      {
        question: 'How do I sort names by surname?',
        answer:
          'Write each name as “Surname, First name” first. The sorter compares lines from the left, so whatever comes first on the line decides the order.',
      },
      {
        question: 'Is there a limit on the number of lines?',
        answer:
          'There is no fixed limit. Sorting runs on your own device, so very long lists depend on its memory and speed.',
      },
    ],
    guides: [
      { slug: 'alphabetize-list-online', title: 'How to alphabetize a list of names or lines' },
      { slug: 'sort-bullet-lists-for-blog-posts', title: 'How to sort and clean bullet lists' },
    ],
  },
  {
    slug: 'case-converter',
    path: '/case-converter',
    name: 'Case Converter',
    sample: { input: ['user profile id'], output: ['userProfileId'] },
    summary: 'Convert text to camelCase, PascalCase, snake_case, kebab-case, Title Case and more.',
    seoTitle: 'Case Converter: camelCase, snake_case, kebab-case, Title Case',
    seoDescription:
      'Convert text or variable names between camelCase, PascalCase, snake_case, CONSTANT_CASE, kebab-case, Title Case, sentence case, UPPERCASE and lowercase.',
    details: {
      heading: 'What each case does',
      items: [
        {
          term: 'camelCase and PascalCase',
          text: '“user profile id” becomes userProfileId or UserProfileId. camelCase is the usual style for JavaScript variables and JSON keys. PascalCase is used for classes, types and React components.',
        },
        {
          term: 'snake_case and CONSTANT_CASE',
          text: '“userProfileId” becomes user_profile_id or USER_PROFILE_ID. snake_case is common in Python and SQL. CONSTANT_CASE is used for constants and environment variables.',
        },
        {
          term: 'kebab-case',
          text: '“User Profile ID” becomes user-profile-id, the usual form for URLs, CSS classes and file names.',
        },
        {
          term: 'Existing code names',
          text: 'The converter splits on capitals, so it moves from one code style straight to another. Runs of capitals stay together: parseHTTPResponse becomes parse_http_response.',
        },
        {
          term: 'Title Case, Sentence case and Capitalize Words',
          text: 'Title Case and Sentence case lower everything first, so they also repair text pasted in ALL CAPS. Sentence case starts every line with a capital. Capitalize Words only raises first letters, so NASA stays NASA.',
        },
        {
          term: 'Several lines at once',
          text: 'Code styles are applied to each line on its own. Paste a column of field names and you get a column of converted names back.',
        },
      ],
    },
    faqs: [
      {
        question: 'How do I convert camelCase to snake_case?',
        answer:
          'Paste the names, one per line, and choose snake_case. orderLineItems becomes order_line_items. You don’t need to add spaces first.',
      },
      {
        question: 'What is the difference between camelCase and PascalCase?',
        answer:
          'Only the first letter. camelCase starts lower (orderTotal) and PascalCase starts with a capital (OrderTotal).',
      },
      {
        question: 'Does Title Case keep small words such as “of” and “the” in lower case?',
        answer:
          'No. It capitalizes every word. Style guides disagree on which small words to lower, so check those by hand if you follow AP or Chicago style.',
      },
      {
        question: 'What happens to punctuation in code styles?',
        answer:
          'It is dropped, because identifiers can’t contain it. “Don’t panic!” becomes dontPanic.',
      },
    ],
    guides: [
      { slug: 'mastering-text-case-conversion', title: 'camelCase, PascalCase, snake_case and kebab-case' },
      { slug: 'title-case-vs-sentence-case-headlines', title: 'Title case vs sentence case' },
    ],
  },
  {
    slug: 'line-breaks',
    path: '/line-breaks',
    name: 'Line Breaks Remover',
    sample: { input: ['steady', 'growth in', 'all regions'], output: ['steady growth in all regions'] },
    summary: 'Remove line breaks and stray spaces from text copied out of PDFs, emails and Word.',
    seoTitle: 'Remove Line Breaks From Text Online (PDF, Email, Word)',
    seoDescription:
      'Paste text with broken lines from a PDF, email or Word file and get clean paragraphs back. Join lines, drop blank lines, trim spaces and fix smart quotes.',
    details: {
      heading: 'What each option does',
      items: [
        {
          term: 'Join lines',
          text: 'Replaces line breaks inside a paragraph with a single space. This is the one that repairs text copied from a PDF, where every line on the page arrives as its own line.',
        },
        {
          term: 'Keep paragraph breaks',
          text: 'Treats a blank line as the end of a paragraph and leaves it alone while joining. Untick it to turn everything into one single line.',
        },
        {
          term: 'Remove blank lines',
          text: 'Shrinks any run of empty lines down to one blank line. “Remove all blank lines” takes out every one of them.',
        },
        {
          term: 'Collapse and trim spaces',
          text: 'Turns repeated spaces or tabs into one space, and removes them at the end of lines. Non-breaking spaces count too. Leave the first option off for code, because it also flattens indentation.',
        },
        {
          term: 'Convert smart quotes',
          text: 'Turns the curly quotes that Word and Google Docs insert into plain ones, which code, CSV files and command lines expect.',
        },
        {
          term: 'Normalize line breaks',
          text: 'Converts Windows (CRLF) and old Mac (CR) line endings to a plain LF, so files from different systems compare cleanly.',
        },
      ],
    },
    faqs: [
      {
        question: 'How do I remove line breaks from text copied from a PDF?',
        answer:
          'Paste it in. With the default options, the broken lines are joined into paragraphs straight away. Copy the result from the “Cleaned” box.',
      },
      {
        question: 'Why does PDF text break in the middle of sentences?',
        answer:
          'A PDF stores where each line sits on the page, not where a paragraph starts and ends. When you copy, every printed line becomes a separate line of text.',
      },
      {
        question: 'Does it fix words split with a hyphen?',
        answer:
          'No. “infor-” and “mation” become “infor- mation”. The tool can’t tell a line-end hyphen from a real one, so search the result for “- ” and fix those by hand.',
      },
      {
        question: 'Can I remove every line break, including paragraphs?',
        answer: 'Yes. Keep “Join lines” ticked and untick “Keep paragraph breaks”.',
      },
    ],
    guides: [
      { slug: 'remove-extra-line-breaks-from-pdf-word-email', title: 'Remove line breaks from PDF, Word and email text' },
      { slug: 'fix-broken-line-breaks-newsletter-paste', title: 'Fix broken lines when pasting into newsletters' },
      { slug: 'line-break-handling', title: 'LF, CRLF, BOMs and other invisible characters' },
    ],
  },
  {
    slug: 'diff-checker',
    path: '/diff-checker',
    name: 'Text Diff Checker',
    sample: { input: ['within 30 days'], output: ['within 45 days'] },
    summary: 'Compare two pieces of text and see what was added, removed or changed.',
    seoTitle: 'Text Diff Checker: Compare Two Texts Online',
    seoDescription:
      'Paste two versions of a text to see added and removed lines or words. Get a similarity score and copy or download the result as a unified diff.',
    details: {
      heading: 'Reading the result',
      items: [
        {
          term: 'Line diff',
          text: 'Compares whole lines, the way Git does. Use it for code, config files, lists and anything where a line is a unit. A line with one changed word shows up as one removal and one addition.',
        },
        {
          term: 'Word diff',
          text: 'Compares word by word and ignores where the lines wrap. Use it for prose, where a paragraph may be one very long line and you want to see the exact words that changed.',
        },
        {
          term: 'Similarity',
          text: 'The share of words that appear in the same order in both texts, from 0 to 100%. It is the same number in both modes.',
        },
        {
          term: 'Unified diff',
          text: 'A patch-style view with -, + and unchanged lines. Copy it into a ticket or a review, or download it as a .patch file.',
        },
        {
          term: 'Whitespace',
          text: 'Counts as a change in line mode, so an extra space at the end of a line is reported. If a whole file shows as changed, the two versions probably use different line endings.',
        },
      ],
    },
    faqs: [
      {
        question: 'How do I compare two texts?',
        answer:
          'Paste the original on the left and the new version on the right. The differences appear underneath as soon as both boxes have text.',
      },
      {
        question: 'Can I compare two Word or PDF files?',
        answer:
          'Not as files. Open both, copy the text and paste it in. Formatting such as bold or font size is not compared.',
      },
      {
        question: 'Is it safe to paste a contract or private code?',
        answer:
          'The comparison runs in your browser and the text is not sent anywhere. Your company may still have its own rules about pasting confidential material into websites.',
      },
      {
        question: 'How large can the texts be?',
        answer:
          'A few thousand lines on each side is comfortable. The comparison looks at every pair of lines that differ, so very large files get slow. Use git diff for those.',
      },
    ],
    guides: [
      { slug: 'compare-two-text-versions-online', title: 'How to compare two versions of a text' },
      { slug: 'text-diff-algorithms', title: 'How diff algorithms work: LCS and Myers' },
    ],
  },
  {
    slug: 'word-counter',
    path: '/word-counter',
    name: 'Word Counter',
    sample: { input: ['Ship it on Friday.'], output: ['4 words', '18 characters'] },
    summary: 'Count words, characters, sentences and lines, with reading and speaking time.',
    seoTitle: 'Word Counter: Words, Characters and Reading Time',
    seoDescription:
      'Count words, characters with and without spaces, sentences, paragraphs and lines as you type. Shows reading time and speaking time for the same text.',
    details: {
      heading: 'How the counts are made',
      items: [
        {
          term: 'Words',
          text: 'Anything between spaces that contains a letter or a digit. “state-of-the-art” and “don’t” each count as one word, and a dash on its own counts as none. Chinese and Japanese don’t put spaces between words, so use the character count for those.',
        },
        {
          term: 'Characters',
          text: 'Counted with and without spaces, the same way JavaScript’s length does. Most emoji therefore count as two or more.',
        },
        {
          term: 'Sentences',
          text: 'Ends at a full stop, question mark or exclamation mark. Common abbreviations such as Dr., e.g. and p.m. don’t end a sentence.',
        },
        {
          term: 'Paragraphs and lines',
          text: 'Paragraphs are separated by a blank line. Lines are counted by line breaks, not by how the text wraps on your screen.',
        },
        {
          term: 'Reading and speaking time',
          text: 'Based on 225 words a minute for silent reading and 130 words a minute for speaking aloud. Technical text usually takes longer to read.',
        },
      ],
    },
    faqs: [
      {
        question: 'Why does Word or Google Docs show a different number?',
        answer:
          'Each program has its own rule for dashes, symbols, footnotes and text boxes. Differences of a few words are normal. If a limit is strict, use the program that the reader will check with.',
      },
      {
        question: 'How many words is a five-minute speech?',
        answer: 'About 650 words at 130 words a minute. Leave some room for pauses.',
      },
      {
        question: 'How long does it take to read 1,000 words?',
        answer: 'About four and a half minutes at 225 words a minute.',
      },
      {
        question: 'Does the character count include spaces?',
        answer: 'Both are shown. “Characters” includes spaces and line breaks, and “No spaces” leaves them out.',
      },
    ],
    guides: [
      { slug: 'how-many-words-should-a-blog-post-be', title: 'How many words should a blog post be?' },
      { slug: 'reading-time-speaking-time-word-count', title: 'Reading and speaking time from word count' },
      { slug: 'word-counting-beyond-simple', title: 'How word counters work, with JavaScript' },
    ],
  },
  {
    slug: 'lorem-ipsum',
    path: '/lorem-ipsum',
    name: 'Lorem Ipsum Generator',
    sample: { input: ['1 sentence'], output: ['Lorem ipsum dolor sit amet…'] },
    summary: 'Generate placeholder text by words, sentences or paragraphs, as plain text or HTML.',
    seoTitle: 'Lorem Ipsum Generator: Words, Sentences, Paragraphs or HTML',
    seoDescription:
      'Generate lorem ipsum by the word, sentence or paragraph. Choose classic Latin, tech or corporate words, and copy it as plain text or with HTML paragraph tags.',
    details: {
      heading: 'Options',
      items: [
        {
          term: 'Content type',
          text: 'Classic uses the familiar Latin-looking words. Tech draws on programming terms such as endpoint, schema and callback. Corporate uses business buzzwords.',
        },
        {
          term: 'Length',
          text: 'Up to 500 words, 50 sentences or 20 paragraphs. The count is exact, so 50 words gives you 50 words.',
        },
        {
          term: 'Start with “Lorem ipsum”',
          text: 'Opens classic text with the well-known first words, so everyone can see at a glance that it is a placeholder.',
        },
        {
          term: 'HTML format',
          text: 'Wraps paragraphs in <p> tags, ready to paste into a template. The download is then saved as an .html file.',
        },
      ],
    },
    faqs: [
      {
        question: 'What does lorem ipsum mean?',
        answer:
          'Nothing on its own. It is scrambled Latin taken from a work by Cicero, written in 45 BC, with words cut and altered so that nobody stops to read it.',
      },
      {
        question: 'How much placeholder text do I need?',
        answer:
          'Match the real thing. Use two or three sentences for a card, and three to five paragraphs for an article page.',
      },
      {
        question: 'Why does the text change when I press Generate?',
        answer: 'Words are picked at random each time, so you can test a layout with different line lengths.',
      },
      {
        question: 'Should I publish a page with lorem ipsum on it?',
        answer:
          'No. Search engines can index it and visitors take the page for a broken one. Search your project for “lorem” before you launch.',
      },
    ],
    guides: [{ slug: 'lorem-ipsum-generation', title: 'How much lorem ipsum to use in a mockup' }],
  },
];

const ALL_GUIDES: GuideLink[] = TOOLS.flatMap((tool) => tool.guides);

export const GUIDE_COUNT = ALL_GUIDES.length;

/** The guides shown on the home page. The guides page lists all of them. */
export const HOME_GUIDES = [
  { slug: 'alphabetize-list-online', summary: 'Sort by first name or surname, and drop the duplicates.' },
  { slug: 'mastering-text-case-conversion', summary: 'Which languages use each one, and how to convert between them.' },
  { slug: 'remove-extra-line-breaks-from-pdf-word-email', summary: 'Turn chopped-up lines back into normal paragraphs.' },
  { slug: 'compare-two-text-versions-online', summary: 'Find every change, here or in Word, Google Docs and Git.' },
].map((pick) => {
  const guide = ALL_GUIDES.find((g) => g.slug === pick.slug);
  if (!guide) throw new Error(`Unknown home page guide "${pick.slug}"`);
  return { ...guide, summary: pick.summary };
});

export const TOOL_BY_PATH: Record<string, ToolConfig> = Object.fromEntries(TOOLS.map((t) => [t.path, t]));

export const getTool = (slug: string): ToolConfig => {
  const tool = TOOLS.find((t) => t.slug === slug);
  if (!tool) throw new Error(`Unknown tool: ${slug}`);
  return tool;
};
