// Study logic for the Words section (Oxford lists by level).
// Pure logic: no React / Expo imports, so it is unit-tested with Node.
//
// On top of FSRS (src/lib/srs.ts):
//  - A word you get right MASTER_STREAK times in a row (spread over days) is "mastered":
//    it leaves the review queue for good, unless you send it back.
//  - A word you miss often is "hard": after a correct answer it still comes back within a day
//    (instead of FSRS's longer gap) until you get it right HARD_RECOVERY times in a row, and
//    hard words go first in each session.
//  - In a session, a missed card comes back a few cards later, not at the very end.
import { isDue, Rating, review, type StoredCard } from './srs';

export interface VocabProgress {
  card?: StoredCard;
  right: number;
  wrong: number;
  /** Correct answers in a row. */
  streak: number;
  mastered?: boolean;
  /** Sentences the learner wrote with this word. */
  mine: string[];
  firstSeen?: string;
}

export const MASTER_STREAK = 5;
export const HARD_RECOVERY = 3;
const DAY = 24 * 3600 * 1000;

export function emptyProgress(): VocabProgress {
  return { right: 0, wrong: 0, streak: 0, mine: [] };
}

/** Missed at least twice and wrong in 40%+ of answers, and not yet recovered. */
export function isHard(p: VocabProgress | undefined): boolean {
  if (!p) return false;
  const total = p.right + p.wrong;
  return p.wrong >= 2 && p.wrong / total >= 0.4 && p.streak < HARD_RECOVERY;
}

export type WordStatus = 'new' | 'learning' | 'hard' | 'mastered';

export function statusOf(p: VocabProgress | undefined): WordStatus {
  if (!p || (!p.card && p.right + p.wrong === 0)) return p?.mastered ? 'mastered' : 'new';
  if (p.mastered) return 'mastered';
  if (isHard(p)) return 'hard';
  return 'learning';
}

/** Record one flashcard answer. */
export function answer(p: VocabProgress | undefined, correct: boolean, now = new Date()): VocabProgress {
  const base = p ?? emptyProgress();
  const right = base.right + (correct ? 1 : 0);
  const wrong = base.wrong + (correct ? 0 : 1);
  const streak = correct ? base.streak + 1 : 0;
  let card = review(base.card, correct ? Rating.Good : Rating.Again, now);

  const next: VocabProgress = { ...base, right, wrong, streak, firstSeen: base.firstSeen ?? now.toISOString() };
  // Hard words come back within a day even after a correct answer.
  if (correct && isHard(next)) {
    const cap = now.getTime() + DAY;
    if (new Date(card.due).getTime() > cap) card = { ...card, due: new Date(cap).toISOString(), scheduled_days: 1 };
  }
  next.card = card;
  // Mastered: right many times in a row, the last one at least 2 days after the one before
  // (so five right answers in one sitting is not enough).
  const last = base.card?.last_review ? new Date(base.card.last_review).getTime() : now.getTime();
  if (streak >= MASTER_STREAK && now.getTime() - last >= 2 * DAY) next.mastered = true;
  return next;
}

/** "I already know this word": skip it from now on. */
export function markKnown(p: VocabProgress | undefined): VocabProgress {
  return { ...(p ?? emptyProgress()), mastered: true };
}

/** Send a mastered word back into reviews. */
export function unmaster(p: VocabProgress | undefined): VocabProgress {
  const base = p ?? emptyProgress();
  return { ...base, mastered: false, streak: 0 };
}

export interface QueueOptions {
  maxNew?: number;
  maxTotal?: number;
  now?: Date;
}

/**
 * Session queue for a set of words (in study order): due hard words first, then other due
 * words (oldest first), then new words. Mastered words never appear.
 */
export function buildQueue(
  ids: string[],
  progress: Record<string, VocabProgress | undefined>,
  { maxNew = 10, maxTotal = 30, now = new Date() }: QueueOptions = {},
): string[] {
  const due: string[] = [];
  const fresh: string[] = [];
  for (const id of ids) {
    const p = progress[id];
    if (p?.mastered) continue;
    if (!p?.card) {
      if (fresh.length < maxNew) fresh.push(id);
      continue;
    }
    if (isDue(p.card, now)) due.push(id);
  }
  due.sort((a, b) => {
    const ha = isHard(progress[a]) ? 0 : 1;
    const hb = isHard(progress[b]) ? 0 : 1;
    if (ha !== hb) return ha - hb;
    return new Date(progress[a]!.card!.due).getTime() - new Date(progress[b]!.card!.due).getTime();
  });
  return [...due, ...fresh].slice(0, maxTotal);
}

/** After a miss, the card comes back `gap` cards later in the same session. */
export function requeue(queue: string[], id: string, correct: boolean, gap = 3): string[] {
  const rest = queue.filter((x, i) => !(i === 0 && x === id));
  if (correct) return rest;
  const at = Math.min(gap, rest.length);
  return [...rest.slice(0, at), id, ...rest.slice(at)];
}

export interface LevelStats {
  total: number;
  fresh: number;
  learning: number;
  hard: number;
  mastered: number;
  due: number;
}

export function levelStats(ids: string[], progress: Record<string, VocabProgress | undefined>, now = new Date()): LevelStats {
  const s: LevelStats = { total: ids.length, fresh: 0, learning: 0, hard: 0, mastered: 0, due: 0 };
  for (const id of ids) {
    const p = progress[id];
    const st = statusOf(p);
    if (st === 'new') s.fresh++;
    else if (st === 'mastered') s.mastered++;
    else {
      if (st === 'hard') s.hard++;
      else s.learning++;
      if (p?.card && isDue(p.card, now)) s.due++;
    }
  }
  return s;
}

/** Stable pseudo-random order so new words don't come alphabetically (a, abandon, ability...). */
export function studyOrder<T extends { id: string }>(words: T[]): T[] {
  const h = (s: string) => {
    let x = 2166136261;
    for (let i = 0; i < s.length; i++) x = Math.imul(x ^ s.charCodeAt(i), 16777619);
    return x >>> 0;
  };
  return [...words].sort((a, b) => h(a.id) - h(b.id));
}
