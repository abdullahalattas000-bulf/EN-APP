// Pop quiz builder: short multiple-choice questions from the learner's own saved words.
// Pure logic so it is unit-tested with Node.
import { shuffle } from './placement';

export interface QuizWord {
  word: string;
  translation: string;
  sentence?: string;
}

export interface PopQuestion {
  prompt: string;
  /** First option is correct. */
  options: [string, string, string, string];
  explanation?: string;
}

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Blank the word out of its sentence ("I feel ____ today."), or null if it isn't found as a whole word. */
export function blankOut(sentence: string, word: string): string | null {
  const re = new RegExp(`\\b${escapeRe(word)}\\b`, 'i');
  if (!re.test(sentence)) return null;
  return sentence.replace(re, '_____');
}

function pickOthers<T>(pool: T[], exclude: T, n: number, key: (t: T) => string, random: () => number): T[] {
  const seen = new Set([key(exclude)]);
  const out: T[] = [];
  for (const t of shuffle(pool, random)) {
    if (seen.has(key(t))) continue;
    seen.add(key(t));
    out.push(t);
    if (out.length === n) break;
  }
  return out;
}

/**
 * Build up to `count` questions. Needs at least 4 distinct words (for 3 wrong options);
 * `extra` words (e.g. from glossaries) are used only as wrong options.
 */
export function buildPopQuiz(words: QuizWord[], extra: QuizWord[] = [], count = 5, random: () => number = Math.random): PopQuestion[] {
  const pool = [...words, ...extra];
  const distinct = new Set(pool.map((w) => w.word.toLowerCase())).size;
  if (words.length === 0 || distinct < 4) return [];
  const questions: PopQuestion[] = [];
  const targets = shuffle(words, random).slice(0, count);
  targets.forEach((w, i) => {
    const others = pickOthers(pool, w, 3, (x) => x.word.toLowerCase(), random);
    if (others.length < 3) return;
    const gapped = w.sentence ? blankOut(w.sentence, w.word) : null;
    const kind = i % 3 === 2 && gapped ? 'gap' : i % 2 === 0 ? 'meaning' : 'reverse';
    if (kind === 'gap') {
      questions.push({
        prompt: `Fill the gap: ${gapped}`,
        options: [w.word, others[0].word, others[1].word, others[2].word],
        explanation: `${w.word} = ${w.translation}`,
      });
    } else if (kind === 'meaning') {
      questions.push({
        prompt: `What does "${w.word}" mean?`,
        options: [w.translation, others[0].translation, others[1].translation, others[2].translation],
      });
    } else {
      questions.push({
        prompt: `Which word means «${w.translation}»?`,
        options: [w.word, others[0].word, others[1].word, others[2].word],
      });
    }
  });
  return questions;
}

/** A pop quiz is due once a day when there are enough words. */
export function popQuizDue(lastPopQuiz: string | null, wordCount: number, now = new Date()): boolean {
  if (wordCount < 4) return false;
  if (!lastPopQuiz) return true;
  return now.getTime() - new Date(lastPopQuiz).getTime() > 20 * 3600 * 1000;
}
