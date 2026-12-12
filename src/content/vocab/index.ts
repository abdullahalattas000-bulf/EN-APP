// The Words section: vocabulary by CEFR level.
//
// A1–C1: the Oxford 3000 and Oxford 5000 lists (Oxford University Press), one entry per
// headword at the lowest level Oxford gives it. Only the headword, part of speech and level
// come from Oxford; the Arabic meanings and example sentences are our own.
// C2: Oxford has no C2 list, so C2 is the C2 part of the Octanove Vocabulary Profile
// (CC BY-SA 4.0, https://github.com/openlanguageprofiles/olp-en-cefrj), minus words that
// are already in the Oxford 5000. See CREDITS.md in this folder.
//
// Each level file is one line per word: `word|pos|arabic|example 1|example 2|example 3`.
// A word whose meaning or examples are not written yet has empty fields; the app then falls
// back to online translation and examples from the reading library.
import type { Level } from '../../lib/placement';
import A1 from './a1';
import A2 from './a2';
import B1 from './b1';
import B2 from './b2';
import C1 from './c1';
import C2 from './c2';

export interface VocabWord {
  /** Stable id, e.g. "A1:apple". */
  id: string;
  word: string;
  level: Level;
  /** Parts of speech, e.g. ["n", "v"]. */
  pos: string[];
  /** Arabic meaning ('' when not written yet). */
  ar: string;
  examples: string[];
}

const RAW: Record<Level, string> = { A1, A2, B1, B2, C1, C2 };

export const VOCAB_SOURCE: Record<Level, string> = {
  A1: 'Oxford 3000',
  A2: 'Oxford 3000',
  B1: 'Oxford 3000',
  B2: 'Oxford 3000 / 5000',
  C1: 'Oxford 5000',
  C2: 'Octanove C2',
};

export const POS_AR: Record<string, string> = {
  n: 'اسم',
  v: 'فعل',
  adj: 'صفة',
  adv: 'ظرف',
  prep: 'حرف جر',
  pron: 'ضمير',
  det: 'أداة',
  conj: 'أداة ربط',
  num: 'رقم',
  excl: 'تعجّب',
  modal: 'فعل مساعد',
  aux: 'فعل مساعد',
};

export function parseVocab(level: Level, raw: string): VocabWord[] {
  const out: VocabWord[] = [];
  for (const line of raw.split('\n')) {
    const t = line.trim();
    if (!t) continue;
    const [word, pos = '', ar = '', ...examples] = t.split('|');
    out.push({
      id: `${level}:${word}`,
      word,
      level,
      pos: pos ? pos.split(',') : [],
      ar,
      examples: examples.filter(Boolean),
    });
  }
  return out;
}

const cache: Partial<Record<Level, VocabWord[]>> = {};

export function vocabFor(level: Level): VocabWord[] {
  return (cache[level] ??= parseVocab(level, RAW[level]));
}

export function vocabById(id: string): VocabWord | undefined {
  const level = id.split(':')[0] as Level;
  if (!(level in RAW)) return undefined;
  return vocabFor(level).find((w) => w.id === id);
}
