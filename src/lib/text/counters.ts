export interface TextStats {
  words: number;
  chars: number;
  charsNoSpaces: number;
  sentences: number;
  paragraphs: number;
  readingTimeMin: number;
  speakingTimeMin: number;
  /** Reading time in seconds (225 wpm), for sub-minute precision. */
  readingTimeSec: number;
  /** Speaking time in seconds (130 wpm), for sub-minute precision. */
  speakingTimeSec: number;
  lines: number;
}

export const countStats = (text: string): TextStats => {
  if (!text) {
    return {
      words: 0,
      chars: 0,
      charsNoSpaces: 0,
      sentences: 0,
      paragraphs: 0,
      readingTimeMin: 0,
      speakingTimeMin: 0,
      readingTimeSec: 0,
      speakingTimeSec: 0,
      lines: 0,
    };
  }

  const normalized = text.replace(/\r\n/g, "\n");
  const chars = normalized.length;
  const charsNoSpaces = normalized.replace(/\s/g, "").length;
  
  // A word is anything between spaces that contains a letter or a digit.
  const words = normalized.split(/\s+/).filter((piece) => /[\p{L}\p{N}]/u.test(piece)).length;
  
  // Sentences end at . ! or ? followed by a space or the end of the text.
  // Common abbreviations ("Dr.", "e.g.") don't end a sentence.
  const forSentences = normalized
    .replace(/\b(?:Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|Mt|vs|approx|Inc|Ltd|Co)\./g, (m) => m.slice(0, -1))
    .replace(/\b(?:e\.g|i\.e|a\.m|p\.m)\./gi, (m) => m.replace(/\./g, ''));
  const terminated = forSentences.match(/[.!?]+["'”’)\]]*(?=\s|$)|[。！？]+/g)?.length ?? 0;
  // Text after the last full stop still counts as a sentence.
  const rest = forSentences.split(/[.!?]+["'”’)\]]*(?=\s|$)|[。！？]+/).pop() ?? '';
  const sentences = terminated + (/[\p{L}\p{N}]/u.test(rest) ? 1 : 0);

  // Paragraph count: split by double line breaks
  const paragraphs = normalized.split(/\n\s*\n/).filter(p => p.trim()).length || (words ? 1 : 0);
  
  // Line count
  const lines = normalized.split('\n').length;
  
  // Reading time (average 225 words per minute)
  const readingTimeMin = Math.max(1, Math.round(words / 225));
  
  // Speaking time (average 130 words per minute)
  const speakingTimeMin = Math.max(1, Math.round(words / 130));

  return {
    words,
    chars,
    charsNoSpaces,
    sentences,
    paragraphs,
    readingTimeMin,
    speakingTimeMin,
    readingTimeSec: Math.round((words / 225) * 60),
    speakingTimeSec: Math.round((words / 130) * 60),
    lines,
  };
};

export const formatReadingTime = (minutes: number): string => {
  if (minutes < 1) return "< 1 min";
  if (minutes === 1) return "1 min";
  if (minutes < 60) return `${minutes} min`;
  
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
};
/**
 * Format a duration in seconds: seconds under a minute ("15 sec"),
 * otherwise rounded minutes / hours via formatReadingTime.
 */
export const formatDuration = (seconds: number): string => {
  if (seconds <= 0) return "0 sec";
  if (seconds < 60) return `${seconds} sec`;
  return formatReadingTime(Math.round(seconds / 60));
};
