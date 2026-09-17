import { SITE_NAME, SITE_URL } from '@/config/site';
import {
  ALLOW_TRAINING_CRAWLERS,
  DISCOVERY_ABOUT,
  DISCOVERY_GUIDES,
  DISCOVERY_TOOLS,
  SEARCH_CRAWLERS,
  SITE_SUMMARY,
  TRAINING_CRAWLERS,
} from '@/config/discovery';
import { SISTER_SITES } from '@/lib/sisterSites';

export interface RobotsTxtOptions {
  allowTraining?: boolean;
}

function formatSummary(summary: string): string {
  return summary.trim().split('\n').join('\n> ');
}

function linkList(
  items: readonly { name: string; path: string; description?: string }[]
): string {
  return items
    .map((item) => {
      const href = `${SITE_URL}${item.path}`;
      return item.description
        ? `- [${item.name}](${href}): ${item.description}`
        : `- [${item.name}](${href})`;
    })
    .join('\n');
}

function crawlerBlocks(agents: readonly string[], allow: boolean): string {
  const directive = allow ? 'Allow: /' : 'Disallow: /';
  return agents.map((agent) => `User-agent: ${agent}\n${directive}`).join('\n\n');
}

export function buildLlmsTxt(): string {
  const relatedList = SISTER_SITES.map(
    (site) => `- [${site.name}](${site.url}): ${site.blurb}`
  ).join('\n');

  return `# ${SITE_NAME}

> ${formatSummary(SITE_SUMMARY)}

## Tools

${linkList(DISCOVERY_TOOLS)}

## Guides

${linkList(DISCOVERY_GUIDES)}

## About

${linkList(DISCOVERY_ABOUT)}

## Related sites

${relatedList}
`;
}

export function buildRobotsTxt({
  allowTraining = ALLOW_TRAINING_CRAWLERS,
}: RobotsTxtOptions = {}): string {
  const trainingPolicy = allowTraining ? 'allow' : 'disallow';

  return `# ${SITE_NAME}
# ${SITE_URL}

User-agent: *
Allow: /

# Search and discovery
${crawlerBlocks(SEARCH_CRAWLERS, true)}

# Training — separate from search. Currently: ${trainingPolicy}
${crawlerBlocks(TRAINING_CRAWLERS, allowTraining)}

Sitemap: ${SITE_URL}/sitemap.xml
`;
}
