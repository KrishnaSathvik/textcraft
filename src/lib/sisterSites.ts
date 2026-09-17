export interface SisterSite {
  name: string;
  url: string;
  blurb: string;
  shortLabel: string;
}

export const SISTER_SITES: SisterSite[] = [
  {
    name: 'ByteToolBox',
    url: 'https://www.bytetoolbox.com/',
    blurb: 'Developer tools for JSON, Base64, hashes, UUIDs, regex, and timestamps.',
    shortLabel: 'Developer tools',
  },
  {
    name: 'SecureTools',
    url: 'https://www.securetools.dev/',
    blurb: 'Browser-based security tools for passwords, encryption, 2FA, and privacy.',
    shortLabel: 'Security & privacy',
  },
];
