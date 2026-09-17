import { SITE_NAME } from './site';

/** Flip to false to opt public pages out of model-training crawls. Search crawlers stay allowed. */
export const ALLOW_TRAINING_CRAWLERS = true;

export const SEARCH_CRAWLERS = [
  'Googlebot',
  'OAI-SearchBot',
  'Claude-SearchBot',
  'Claude-User',
] as const;

export const TRAINING_CRAWLERS = ['GPTBot', 'ClaudeBot', 'Google-Extended'] as const;

export const SITE_SUMMARY = `TextCraft provides free, privacy-first browser-based text processing tools.
Tools run locally in the user's browser and include word counting,
case conversion, line-break cleanup, text diffing, lorem ipsum generation,
and list sorting.`;

export const DISCOVERY_TOOLS = [
  {
    name: 'Word Counter',
    path: '/word-counter',
    description: 'Count words, characters, sentences, and paragraphs locally in the browser.',
  },
  {
    name: 'Case Converter',
    path: '/case-converter',
    description: 'Convert text between uppercase, lowercase, title case, camelCase, kebab-case, and snake_case.',
  },
  {
    name: 'Line Breaks Remover',
    path: '/line-breaks',
    description: 'Remove extra line breaks and clean text pasted from PDFs, Word, emails, and newsletters.',
  },
  {
    name: 'Text Diff Checker',
    path: '/diff-checker',
    description: 'Compare two text versions side by side and highlight additions, deletions, and changes.',
  },
  {
    name: 'Lorem Ipsum Generator',
    path: '/lorem-ipsum',
    description: 'Generate placeholder text by words, sentences, or paragraphs for mockups and layouts.',
  },
  {
    name: 'Text Sorter',
    path: '/text-sorter',
    description: 'Sort lines alphabetically, remove duplicates, reverse order, and clean pasted lists.',
  },
] as const;

export const DISCOVERY_GUIDES = [
  {
    name: 'Text Processing Guides',
    path: '/blog',
    description: 'Practical references for word counts, case conversion, diffs, line breaks, and list cleanup.',
  },
  {
    name: 'How Many Words Should a Blog Post Be?',
    path: '/blog/how-many-words-should-a-blog-post-be',
    description: 'Practical word-count ranges for blog posts, plus reading and speaking time.',
  },
  {
    name: 'Title Case vs Sentence Case',
    path: '/blog/title-case-vs-sentence-case-headlines',
    description: 'When to use title case or sentence case for headlines and UI copy.',
  },
  {
    name: 'Fix Broken Line Breaks',
    path: '/blog/fix-broken-line-breaks-newsletter-paste',
    description: 'Clean line breaks when pasting from PDFs, Word, emails, and newsletters.',
  },
] as const;

export const DISCOVERY_ABOUT = [
  { name: `About ${SITE_NAME}`, path: '/about' },
  { name: 'Privacy', path: '/privacy' },
  { name: 'FAQ', path: '/faq' },
] as const;
