export const toUpper = (text: string): string => text.toUpperCase();

export const toLower = (text: string): string => text.toLowerCase();

export const toTitleCase = (text: string): string => 
  text
    .toLowerCase()
    .replace(/(?:^|\s|-|_)\S/g, char => char.toUpperCase());

export const toSentenceCase = (text: string): string => 
  text
    .toLowerCase()
    .replace(/(^\s*[a-z])|([.!?]\s+[a-z])/g, char => char.toUpperCase());

/**
 * Capitalize the first letter of each word and leave the rest of the word as
 * typed (so acronyms like "NASA" survive; use Title Case to normalise them).
 * Letters after an apostrophe are not word starts: "baz's" → "Baz's".
 */
export const capitalizeWords = (text: string): string =>
  text.replace(/(^|[^\p{L}\p{N}'’])(\p{Ll})/gu, (_, before: string, char: string) => before + char.toUpperCase());

/**
 * Split one line into identifier words: punctuation is dropped, apostrophes are
 * removed inside words ("don't" → "dont"), and camelCase / PascalCase / ACRONYMCase
 * boundaries become word breaks.
 */
const identifierWords = (line: string): string[] =>
  (line.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) ?? [])
    // Split case boundaries before dropping apostrophes so "NASA's" stays one word.
    .flatMap((w) =>
      w
        .replace(/(\p{Ll}|\p{N})(\p{Lu})/gu, '$1 $2')
        .replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, '$1 $2')
        .replace(/['’]/g, '')
        .split(' ')
    )
    .filter(Boolean)
    .map((w) => w.toLowerCase());

/** Apply an identifier conversion to each line separately, keeping line breaks. */
const perLine = (text: string, join: (words: string[]) => string): string =>
  text
    .split('\n')
    .map((line) => join(identifierWords(line)))
    .join('\n');

export const toCamelCase = (text: string): string =>
  perLine(text, (words) =>
    words.map((w, i) => (i === 0 ? w : w.charAt(0).toUpperCase() + w.slice(1))).join('')
  );

export const toKebabCase = (text: string): string => perLine(text, (words) => words.join('-'));

export const toSnakeCase = (text: string): string => perLine(text, (words) => words.join('_'));

export type CaseType = 
  | 'upper'
  | 'lower' 
  | 'title'
  | 'sentence'
  | 'capitalize'
  | 'camel'
  | 'kebab'
  | 'snake';

export const transformCase = (text: string, caseType: CaseType): string => {
  switch (caseType) {
    case 'upper':
      return toUpper(text);
    case 'lower':
      return toLower(text);
    case 'title':
      return toTitleCase(text);
    case 'sentence':
      return toSentenceCase(text);
    case 'capitalize':
      return capitalizeWords(text);
    case 'camel':
      return toCamelCase(text);
    case 'kebab':
      return toKebabCase(text);
    case 'snake':
      return toSnakeCase(text);
    default:
      return text;
  }
};

export const caseOptions: { value: CaseType; label: string; description: string }[] = [
  { value: 'sentence', label: 'Sentence case', description: 'Convert text to sentence case' },
  { value: 'title', label: 'Title Case', description: 'Convert Text To Title Case' },
  { value: 'lower', label: 'lowercase', description: 'convert all text to lowercase' },
  { value: 'upper', label: 'UPPERCASE', description: 'CONVERT ALL TEXT TO UPPERCASE' },
  { value: 'capitalize', label: 'Capitalize Words', description: 'Capitalize the first letter of each word, keep the rest as typed (NASA stays NASA)' },
  { value: 'camel', label: 'camelCase', description: 'convertTextToCamelCase' },
  { value: 'kebab', label: 'kebab-case', description: 'convert-text-to-kebab-case' },
  { value: 'snake', label: 'snake_case', description: 'convert_text_to_snake_case' },
];