import { LISTENING } from '../content/listening';
import { READING_TEXTS, type Sentence } from '../content/reading-texts';
import { LEVELS, levelIndex, shuffle, type Level } from './placement';

export interface DictationItem extends Sentence {
  id: string;
  level: Level;
}

/** All sentences from reading and listening content, tagged with their level. */
export function allSentences(): DictationItem[] {
  const out: DictationItem[] = [];
  for (const t of READING_TEXTS)
    t.paragraphs.forEach((p, pi) => p.forEach((s, si) => out.push({ ...s, id: `${t.id}:${pi}:${si}`, level: t.level })));
  for (const l of LISTENING)
    l.lines.forEach((line, li) => line.sentences.forEach((s, si) => out.push({ ...s, id: `${l.id}:${li}:${si}`, level: l.level })));
  return out;
}

/** Pick `count` sentences at the learner's level (or one level below), 4-18 words long. */
export function pickDictation(level: Level, count = 8, random: () => number = Math.random): DictationItem[] {
  const idx = levelIndex(level);
  const allowed = new Set([LEVELS[idx], LEVELS[Math.max(0, idx - 1)]]);
  const fits = (s: DictationItem) => {
    const n = s.en.split(/\s+/).length;
    return n >= 4 && n <= 18;
  };
  let pool = allSentences().filter((s) => allowed.has(s.level) && fits(s));
  if (pool.length < count) pool = allSentences().filter(fits);
  return shuffle(pool, random).slice(0, count);
}
