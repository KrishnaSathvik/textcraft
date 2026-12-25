import { SITE_NAME, SITE_URL, ogImageForPath } from '@/config/site';
import type { ToolConfig } from '@/config/tools';
import type { Guide } from '@/lib/guides';

/** Everything a page puts in <head>. Written into the HTML at build time and updated on navigation. */
export interface PageHead {
  title: string;
  description: string;
  /** Path of the page, or null for pages that must not be indexed. */
  path: string | null;
  ogType?: 'website' | 'article';
  jsonLd?: Record<string, unknown>[];
}

const SCHEMA = 'https://schema.org';
export const absoluteUrl = (path: string): string => `${SITE_URL}${path}`;

const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@context': SCHEMA,
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

const HOME = { name: SITE_NAME, path: '/' };
const GUIDES = { name: 'Guides', path: '/blog' };
const PUBLISHER = { '@type': 'Organization', name: SITE_NAME, url: absoluteUrl('/'), logo: absoluteUrl('/logo512.png') };

export const homeHead: PageHead = {
  title: 'TextCraft: Text Tools to Sort, Convert, Clean and Compare Text',
  description:
    'Six text tools that run in your browser: sort lines, convert case, remove line breaks, compare two texts, count words and generate lorem ipsum. No sign-up.',
  path: '/',
  jsonLd: [{ '@context': SCHEMA, '@type': 'WebSite', name: SITE_NAME, url: absoluteUrl('/') }],
};

export const toolHead = (tool: ToolConfig): PageHead => ({
  title: tool.seoTitle,
  description: tool.seoDescription,
  path: tool.path,
  jsonLd: [
    {
      '@context': SCHEMA,
      '@type': 'WebApplication',
      name: tool.name,
      description: tool.seoDescription,
      url: absoluteUrl(tool.path),
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    breadcrumbs([HOME, tool]),
  ],
});

export const guidesHead: PageHead = {
  title: 'Guides to Sorting, Converting, Cleaning and Comparing Text',
  description:
    'Short guides on naming cases, line endings, diff algorithms, word counts and pasted text that breaks, with examples and code you can copy.',
  path: '/blog',
  jsonLd: [breadcrumbs([HOME, GUIDES])],
};

export const guideHead = (guide: Guide): PageHead => ({
  title: guide.seoTitle,
  description: guide.description,
  path: guide.path,
  ogType: 'article',
  jsonLd: [
    {
      '@context': SCHEMA,
      '@type': 'Article',
      headline: guide.title,
      description: guide.description,
      url: absoluteUrl(guide.path),
      mainEntityOfPage: absoluteUrl(guide.path),
      image: ogImageForPath(guide.path),
      datePublished: guide.date,
      dateModified: guide.updated,
      author: PUBLISHER,
      publisher: PUBLISHER,
    },
    breadcrumbs([HOME, GUIDES, { name: guide.title, path: guide.path }]),
  ],
});

export const notFoundHead: PageHead = {
  title: 'Page not found | TextCraft',
  description: 'This page does not exist.',
  path: null,
};

/** The [selector, tag, attributes] of every tag that differs between pages. */
type HeadTag = { tag: 'meta' | 'link'; key: [name: string, value: string]; attrs: Record<string, string> };

export const headTags = (head: PageHead): HeadTag[] => {
  const url = head.path === null ? null : absoluteUrl(head.path);
  const image = ogImageForPath(head.path ?? '/');
  const meta = (attr: 'name' | 'property', name: string, content: string): HeadTag => ({
    tag: 'meta',
    key: [attr, name],
    attrs: { [attr]: name, content },
  });
  return [
    meta('name', 'description', head.description),
    meta('name', 'robots', url ? 'index, follow, max-image-preview:large' : 'noindex'),
    ...(url ? [{ tag: 'link' as const, key: ['rel', 'canonical'] as [string, string], attrs: { rel: 'canonical', href: url } }] : []),
    meta('property', 'og:type', head.ogType ?? 'website'),
    meta('property', 'og:site_name', SITE_NAME),
    meta('property', 'og:title', head.title),
    meta('property', 'og:description', head.description),
    ...(url ? [meta('property', 'og:url', url)] : []),
    meta('property', 'og:image', image),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', head.title),
    meta('name', 'twitter:description', head.description),
    meta('name', 'twitter:image', image),
  ];
};

/** JSON that is safe inside a <script> element. */
export const jsonLdText = (head: PageHead): string => JSON.stringify(head.jsonLd ?? []).replace(/</g, '\\u003c');

const escapeAttr = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Head of a page as HTML, for the files written at build time. */
export const renderHead = (head: PageHead): string =>
  [
    `<title>${escapeAttr(head.title)}</title>`,
    ...headTags(head).map(
      ({ tag, attrs }) =>
        `<${tag} ${Object.entries(attrs)
          .map(([name, value]) => `${name}="${escapeAttr(value)}"`)
          .join(' ')} />`
    ),
    ...(head.jsonLd ? [`<script type="application/ld+json" id="structured-data">${jsonLdText(head)}</script>`] : []),
  ].join('\n    ');
