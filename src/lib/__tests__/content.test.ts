import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { TOOLS } from '@/config/tools';
import { GUIDES, getGuide } from '../guides';
import { guideHead, guidesHead, homeHead, notFoundHead, renderHead, toolHead } from '../head';

const paths = new Set(['/', '/blog', ...TOOLS.map((t) => t.path), ...GUIDES.map((g) => g.path)]);

describe('guides', () => {
  it('lists every guide under exactly one tool, and its own header agrees', () => {
    const listed = TOOLS.flatMap((t) => t.guides.map((g) => [g.slug, t.slug]));
    expect(listed.map(([slug]) => slug).sort()).toEqual(GUIDES.map((g) => g.slug).sort());
    for (const [slug, tool] of listed) expect(getGuide(slug)?.tool).toBe(tool);
  });

  it('uses the same titles in the tool list as in the guide', () => {
    for (const { slug, title } of TOOLS.flatMap((t) => t.guides)) expect(getGuide(slug)?.title).toBe(title);
  });

  it('only links to pages that exist', () => {
    for (const guide of GUIDES) {
      for (const slug of guide.related) expect(getGuide(slug), `${guide.slug} -> ${slug}`).toBeDefined();
      for (const [, href] of guide.body.matchAll(/\]\((\/[^)#]*)/g)) {
        expect(paths.has(href), `${guide.slug} -> ${href}`).toBe(true);
      }
    }
  });
});

describe('page heads', () => {
  const heads = [homeHead, guidesHead, ...TOOLS.map(toolHead), ...GUIDES.map(guideHead)];

  it('gives every page its own title and description', () => {
    expect(new Set(heads.map((h) => h.title)).size).toBe(heads.length);
    expect(new Set(heads.map((h) => h.description)).size).toBe(heads.length);
  });

  it('keeps titles and descriptions short enough for search results', () => {
    for (const head of heads) {
      expect(head.title.length, head.title).toBeLessThanOrEqual(70);
      expect(head.description.length, head.description).toBeLessThanOrEqual(160);
      expect(head.description.length, head.description).toBeGreaterThanOrEqual(100);
    }
  });

  it('writes one canonical address and escapes text', () => {
    const html = renderHead({ title: 'A "b" <c>', description: 'x & y', path: '/word-counter' });
    expect(html).toContain('<title>A &quot;b&quot; &lt;c&gt;</title>');
    expect(html).toContain('<link rel="canonical" href="https://www.textcraft.dev/word-counter" />');
    expect(html).toContain('content="x &amp; y"');
  });

  it('keeps the not-found page out of search', () => {
    const html = renderHead(notFoundHead);
    expect(html).toContain('content="noindex"');
    expect(html).not.toContain('canonical');
  });
});

describe('redirects', () => {
  const { redirects } = JSON.parse(readFileSync('vercel.json', 'utf8')) as {
    redirects: { source: string; destination: string; permanent: boolean }[];
  };

  it('send old addresses to pages that exist, and never hide a live page', () => {
    for (const { source, destination, permanent } of redirects) {
      expect(permanent).toBe(true);
      expect(paths.has(destination), destination).toBe(true);
      expect(paths.has(source), source).toBe(false);
    }
  });
});
