import { describe, expect, it } from 'vitest';
import { buildLlmsTxt, buildRobotsTxt } from '../discoveryFiles';

describe('buildLlmsTxt', () => {
  const llms = buildLlmsTxt();

  it('uses the v2 H1 and summary shape', () => {
    expect(llms.startsWith('# TextCraft\n')).toBe(true);
    expect(llms).toContain('> TextCraft provides free, privacy-first browser-based text processing tools.');
  });

  it('lists live tool paths from the site registry', () => {
    expect(llms).toContain('https://www.textcraft.dev/word-counter');
    expect(llms).toContain('https://www.textcraft.dev/case-converter');
    expect(llms).toContain('https://www.textcraft.dev/line-breaks');
    expect(llms).toContain('https://www.textcraft.dev/diff-checker');
    expect(llms).toContain('https://www.textcraft.dev/lorem-ipsum');
    expect(llms).toContain('https://www.textcraft.dev/text-sorter');
  });

  it('points guides at /blog, not a fictional /guides route', () => {
    expect(llms).toContain('https://www.textcraft.dev/blog');
    expect(llms).not.toContain('https://www.textcraft.dev/guides');
  });

  it('lists sister sites under Related sites', () => {
    expect(llms).toContain('## Related sites');
    expect(llms).toContain('[ByteToolBox](https://www.bytetoolbox.com/)');
    expect(llms).toContain('[SecureTools](https://www.securetools.dev/)');
  });
});

describe('buildRobotsTxt', () => {
  it('keeps a global allow and names search crawlers separately from training crawlers', () => {
    const robots = buildRobotsTxt({ allowTraining: true });

    expect(robots).toContain('User-agent: *\nAllow: /');
    expect(robots).toContain('Sitemap: https://www.textcraft.dev/sitemap.xml');
    expect(robots).not.toMatch(/Crawl-delay/i);

    const searchIdx = robots.indexOf('# Search and discovery');
    const trainingIdx = robots.indexOf('# Training');
    expect(searchIdx).toBeGreaterThan(-1);
    expect(trainingIdx).toBeGreaterThan(searchIdx);

    const searchBlock = robots.slice(searchIdx, trainingIdx);
    const trainingBlock = robots.slice(trainingIdx);

    expect(searchBlock).toContain('User-agent: Googlebot\nAllow: /');
    expect(searchBlock).toContain('User-agent: OAI-SearchBot\nAllow: /');
    expect(searchBlock).toContain('User-agent: Claude-SearchBot\nAllow: /');
    expect(searchBlock).toContain('User-agent: Claude-User\nAllow: /');
    expect(searchBlock).not.toContain('GPTBot');
    expect(searchBlock).not.toContain('ClaudeBot');
    expect(searchBlock).not.toContain('Google-Extended');

    expect(trainingBlock).toContain('User-agent: GPTBot\nAllow: /');
    expect(trainingBlock).toContain('User-agent: ClaudeBot\nAllow: /');
    expect(trainingBlock).toContain('User-agent: Google-Extended\nAllow: /');
  });

  it('can opt training crawlers out without touching search crawlers', () => {
    const robots = buildRobotsTxt({ allowTraining: false });
    const trainingBlock = robots.slice(robots.indexOf('# Training'));

    expect(robots).toContain('User-agent: OAI-SearchBot\nAllow: /');
    expect(trainingBlock).toContain('User-agent: GPTBot\nDisallow: /');
    expect(trainingBlock).toContain('User-agent: ClaudeBot\nDisallow: /');
    expect(trainingBlock).toContain('User-agent: Google-Extended\nDisallow: /');
  });
});
