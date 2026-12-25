const loremWords = [
  "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit",
  "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore",
  "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud",
  "exercitation", "ullamco", "laboris", "nisi", "aliquip", "ex", "ea", "commodo",
  "consequat", "duis", "aute", "irure", "in", "reprehenderit", "voluptate",
  "velit", "esse", "cillum", "fugiat", "nulla", "pariatur", "excepteur", "sint",
  "occaecat", "cupidatat", "non", "proident", "sunt", "culpa", "qui", "officia",
  "deserunt", "mollit", "anim", "id", "est", "laborum"
];

const techWords = [
  "algorithm", "api", "application", "array", "backend", "boolean", "buffer",
  "cache", "callback", "class", "client", "compiler", "component", "config",
  "database", "debug", "deploy", "development", "docker", "element", "endpoint",
  "error", "event", "exception", "framework", "frontend", "function", "git",
  "handler", "http", "instance", "interface", "javascript", "json", "library",
  "method", "module", "node", "object", "parameter", "process", "protocol",
  "query", "request", "response", "router", "schema", "server", "service",
  "stack", "string", "syntax", "system", "template", "thread", "token",
  "typescript", "variable", "version", "webhook"
];

const corporateWords = [
  "synergy", "leverage", "optimize", "streamline", "innovative", "strategic",
  "dynamic", "scalable", "robust", "agile", "enterprise", "solution", "platform",
  "ecosystem", "paradigm", "framework", "methodology", "best", "practices",
  "cutting", "edge", "state", "art", "next", "generation", "world", "class",
  "mission", "critical", "value", "added", "cross", "functional", "holistic",
  "integrated", "comprehensive", "seamless", "efficient", "effective", "proactive",
  "deliverable", "stakeholder", "bandwidth", "mindshare", "actionable", "insight",
  "metrics", "kpi", "roi", "synergistic", "paradigmatic", "disruptive"
];

/** Random source, 0 to 1. Pass seededRandom(n) for output that never changes. */
export type RandomSource = () => number;

/** Small deterministic generator (mulberry32), used for the first text on the page. */
export const seededRandom = (seed: number): RandomSource => {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export type LoremType = 'classic' | 'tech' | 'corporate';

export const genWords = (count: number, type: LoremType = 'classic', random: RandomSource = Math.random): string => {
  const words = type === 'tech' ? techWords : type === 'corporate' ? corporateWords : loremWords;
  return Array.from({ length: count }, () => 
    words[Math.floor(random() * words.length)]
  ).join(" ");
};

export const genSentences = (count: number, type: LoremType = 'classic', random: RandomSource = Math.random): string => {
  return Array.from({ length: count }, () => {
    const wordCount = 8 + Math.floor(random() * 12);
    const sentence = genWords(wordCount, type, random);
    return sentence.charAt(0).toUpperCase() + sentence.slice(1) + ".";
  }).join(" ");
};

export const genParagraphs = (count: number, type: LoremType = 'classic', random: RandomSource = Math.random): string => {
  return Array.from({ length: count }, () => {
    const sentenceCount = 3 + Math.floor(random() * 4);
    return genSentences(sentenceCount, type, random);
  }).join("\n\n");
};

export const loremTypes: { value: LoremType; label: string }[] = [
  { value: 'classic', label: 'Classic' },
  { value: 'tech', label: 'Tech' },
  { value: 'corporate', label: 'Corporate' },
];

export interface LoremOptions {
  type: LoremType;
  format: 'words' | 'sentences' | 'paragraphs';
  count: number;
  startWithLorem: boolean;
}
const LOREM_OPENER = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';

/**
 * Make generated text start with the classic "Lorem ipsum" opener while
 * keeping the requested word / sentence / paragraph count exact.
 */
export const applyLoremStart = (text: string, format: LoremOptions['format']): string => {
  if (!text) return text;
  if (format === 'words') {
    const words = text.split(' ');
    const opener = ['Lorem', 'ipsum'];
    for (let i = 0; i < Math.min(opener.length, words.length); i++) words[i] = opener[i];
    return words.join(' ');
  }
  // Replace the first sentence rather than prepending one.
  return text.replace(/^[^.]*\./, LOREM_OPENER);
};
