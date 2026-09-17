import { describe, expect, it } from 'vitest';
import { OG_IMAGE, OG_IMAGE_PATH, ogImageForPath } from '../site';

describe('ogImageForPath', () => {
  it('uses the homepage card as the site default', () => {
    expect(OG_IMAGE_PATH).toBe('/og-image.png');
    expect(OG_IMAGE).toBe('https://www.textcraft.dev/og-image.png');
    expect(ogImageForPath('/')).toBe(OG_IMAGE);
    expect(ogImageForPath('/about')).toBe(OG_IMAGE);
  });

  it('maps live tool routes to matching og cards', () => {
    expect(ogImageForPath('/word-counter')).toBe('https://www.textcraft.dev/og/word-counter.png');
    expect(ogImageForPath('/case-converter')).toBe('https://www.textcraft.dev/og/case-converter.png');
    expect(ogImageForPath('/line-breaks')).toBe('https://www.textcraft.dev/og/line-breaks.png');
    expect(ogImageForPath('/text-sorter')).toBe('https://www.textcraft.dev/og/text-sorter.png');
  });
});
