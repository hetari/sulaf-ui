import { NAME_RE } from "../regexp/surface";

/** Words that agents write in a request and that match almost every item or page. */
const COMMON = new Set(
  "a an and any are can component components do for from how i in into is it item let lets me my need of on or sulaf that the their to ui use user users vue want with".split(
    " ",
  ),
);

/** `Files` and `file` are one word. Short words such as `is` keep their `s`. */
const singular = (word: string) =>
  word.length > 3 && word.endsWith("s") ? word.slice(0, -1) : word;

const wordsOf = (text: string) => (text.toLowerCase().match(NAME_RE) ?? []).map(singular);

export const queryWords = (query: string) => [
  ...new Set(wordsOf(query).filter((word) => !COMMON.has(word))),
];

/**
 * Scores text against the words of a request, such as "pick several files". `matchScore` looks for
 * the whole query, which suits a search box but not a sentence. A whole word counts in full, a part
 * of a word (`drag` in `draggable`) counts half. 0 means no match.
 */
export function wordScore(fields: [text: string, weight: number][], words: string[]): number {
  let score = 0;
  for (const [text, weight] of fields) {
    const found = new Set(wordsOf(text));
    const lower = text.toLowerCase();
    for (const word of words) {
      if (found.has(word)) score += weight;
      else if (word.length > 2 && lower.includes(word)) score += weight / 2;
    }
  }
  return score;
}
