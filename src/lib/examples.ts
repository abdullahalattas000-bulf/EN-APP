import { READING_TEXTS, type ReadingText, type Sentence } from '../content/reading-texts';
import { containsWord } from './compare';

/** Find other sentences that use `word`, from the built-in texts and the learner's own texts. */
export function findExamples(word: string, exclude: string, myTexts: ReadingText[] = [], max = 3): Sentence[] {
  const out: Sentence[] = [];
  const seen = new Set([exclude.trim()]);
  for (const t of [...READING_TEXTS, ...myTexts]) {
    for (const p of t.paragraphs) {
      for (const s of p) {
        if (seen.has(s.en.trim())) continue;
        if (containsWord(s.en, word)) {
          out.push(s);
          seen.add(s.en.trim());
          if (out.length >= max) return out;
        }
      }
    }
  }
  return out;
}
