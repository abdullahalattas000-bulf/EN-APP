// Spaced repetition (FSRS, the algorithm Anki uses) for saved words.
// Pure logic: no React / Expo imports, so it is unit-tested with Node.
import { createEmptyCard, fsrs, generatorParameters, Rating, type Card, type Grade } from 'ts-fsrs';

export { Rating };
export type { Grade };

/** JSON-safe FSRS card as stored with each saved word. */
export interface StoredCard {
  due: string;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  learning_steps: number;
  reps: number;
  lapses: number;
  state: number;
  last_review?: string;
}

const scheduler = fsrs(generatorParameters({ enable_fuzz: true, request_retention: 0.9 }));

export function newStoredCard(now = new Date()): StoredCard {
  return toStored(createEmptyCard(now));
}

function toStored(c: Card): StoredCard {
  return {
    due: c.due.toISOString(),
    stability: c.stability,
    difficulty: c.difficulty,
    elapsed_days: c.elapsed_days,
    scheduled_days: c.scheduled_days,
    learning_steps: c.learning_steps,
    reps: c.reps,
    lapses: c.lapses,
    state: c.state,
    last_review: c.last_review ? c.last_review.toISOString() : undefined,
  };
}

function fromStored(s: StoredCard): Card {
  return {
    ...s,
    due: new Date(s.due),
    last_review: s.last_review ? new Date(s.last_review) : undefined,
  } as Card;
}

export function review(card: StoredCard | undefined, grade: Grade, now = new Date()): StoredCard {
  const c = card ? fromStored(card) : createEmptyCard(now);
  return toStored(scheduler.next(c, now, grade).card);
}

/** Due date for each grade, to label the buttons ("10 دقايق", "3 أيام"...). */
export function preview(card: StoredCard | undefined, now = new Date()): Record<Grade, Date> {
  const c = card ? fromStored(card) : createEmptyCard(now);
  const out = {} as Record<Grade, Date>;
  for (const g of [Rating.Again, Rating.Hard, Rating.Good, Rating.Easy] as Grade[]) {
    out[g] = scheduler.next(c, now, g).card.due;
  }
  return out;
}

export function isDue(card: StoredCard | undefined, now = new Date()): boolean {
  return !card || new Date(card.due).getTime() <= now.getTime();
}

export function isNew(card: StoredCard | undefined): boolean {
  return !card || card.reps === 0;
}

/** Human Arabic label for the time until `due`. */
export function formatInterval(due: Date, now = new Date()): string {
  const mins = Math.max(1, Math.round((due.getTime() - now.getTime()) / 60000));
  if (mins < 60) return mins === 1 ? 'دقيقة' : `${mins} دقايق`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return hours === 1 ? 'ساعة' : `${hours} ساعات`;
  const days = Math.round(hours / 24);
  if (days < 30) return days === 1 ? 'يوم' : `${days} أيام`;
  const months = Math.round(days / 30);
  if (months < 12) return months === 1 ? 'شهر' : `${months} شهور`;
  const years = Math.round(months / 12);
  return years === 1 ? 'سنة' : `${years} سنوات`;
}

export type Exercise = 'learn' | 'recall' | 'spell' | 'translate' | 'own';

/**
 * Gradual path for each word: meet it -> spell it -> recall it -> translate an Arabic
 * sentence that uses it -> write your own sentence. Later reviews rotate between them.
 */
export function pickExercise(card: StoredCard | undefined, hasArabicSentence: boolean): Exercise {
  const reps = card?.reps ?? 0;
  const lapsed = card ? card.state === 3 : false; // Relearning: go back to basics
  if (reps === 0) return 'learn';
  if (lapsed) return 'recall';
  const translate: Exercise = hasArabicSentence ? 'translate' : 'spell';
  if (reps === 1) return 'spell';
  if (reps === 2) return 'recall';
  if (reps === 3) return translate;
  const cycle: Exercise[] = ['own', translate, 'recall', 'spell'];
  return cycle[(reps - 4) % cycle.length];
}
