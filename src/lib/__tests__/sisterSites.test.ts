import { describe, expect, it } from 'vitest';
import { SISTER_SITES } from '../sisterSites';

describe('SISTER_SITES', () => {
  it('points TextCraft at ByteToolBox and SecureTools only', () => {
    expect(SISTER_SITES.map((site) => site.name)).toEqual(['ByteToolBox', 'SecureTools']);
    expect(SISTER_SITES.map((site) => site.url)).toEqual([
      'https://www.bytetoolbox.com/',
      'https://www.securetools.dev/',
    ]);
  });
});
