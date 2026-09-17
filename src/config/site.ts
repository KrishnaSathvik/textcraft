export const SITE_URL = 'https://www.textcraft.dev';
export const SITE_NAME = 'TextCraft';
export const CONTACT_EMAIL = 'textcraftdev@gmail.com';

/** Per-route OG cards in /public/og. Unmapped routes fall back to the homepage card. */
export const PAGE_OG_IMAGES: Record<string, string> = {
  '/': '/og-image.png',
  '/word-counter': '/og/word-counter.png',
  '/case-converter': '/og/case-converter.png',
  '/line-breaks': '/og/line-breaks.png',
  '/diff-checker': '/og/diff-checker.png',
  '/lorem-ipsum': '/og/lorem-ipsum.png',
  '/text-sorter': '/og/text-sorter.png',
};

export const OG_IMAGE_PATH = PAGE_OG_IMAGES['/'];
export const OG_IMAGE = `${SITE_URL}${OG_IMAGE_PATH}`;

export function ogImageForPath(path?: string): string {
  if (!path) {
    return OG_IMAGE;
  }
  return `${SITE_URL}${PAGE_OG_IMAGES[path] ?? OG_IMAGE_PATH}`;
}
