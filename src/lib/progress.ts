// Home screen progress: streak, counts and the suggested next step.
// Pure logic: no React / Expo imports, so it is unit-tested with Node.
import type { Level } from './placement';
import { isDue, isNew, type StoredCard } from './srs';
import type { VocabProgress } from './vocab';

/** Local calendar day, "2026-12-14". */
export function dayKey(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** Add today to the list of active days (kept short: the last 400 days). */
export function addActiveDay(days: string[] | undefined, now = new Date()): string[] {
  const today = dayKey(now);
  const list = days ?? [];
  if (list.includes(today)) return list;
  return [...list, today].sort().slice(-400);
}

/**
 * Days in a row with some study, ending today. If today has nothing yet, a streak that ended
 * yesterday still counts (it is not broken until the day is over).
 */
export function streak(days: string[] | undefined, now = new Date()): number {
  const set = new Set(days ?? []);
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!set.has(dayKey(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(dayKey(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function greeting(now = new Date()): string {
  const h = now.getHours();
  return h >= 4 && h < 12 ? 'صباح الخير' : 'مساء الخير';
}

/**
 * Arabic count phrase: 1 → "كلمة وحدة", 2 → "كلمتين", 3–10 → "5 كلمات", 11+ → "12 كلمة".
 */
export function arCount(n: number, forms: { one: string; two: string; few: string; many: string }): string {
  if (n === 1) return forms.one;
  if (n === 2) return forms.two;
  if (n >= 3 && n <= 10) return `${n} ${forms.few}`;
  return `${n} ${forms.many}`;
}

export const WORD_FORMS = { one: 'كلمة وحدة', two: 'كلمتين', few: 'كلمات', many: 'كلمة' };
export const DAY_FORMS = { one: 'يوم واحد', two: 'يومين', few: 'أيام', many: 'يوم' };
export const CARD_FORMS = { one: 'كارد واحد', two: 'كاردين', few: 'كاردات', many: 'كارد' };

export interface HomeStats {
  streak: number;
  /** Words section: words learned for good. */
  mastered: number;
  /** Words saved to lists. */
  saved: number;
  /** Words section reviews due now. */
  wordsDue: number;
  /** Saved-word flashcards due now (not counting brand-new ones). */
  cardsDue: number;
}

export function homeStats(
  input: {
    vocab: Record<string, VocabProgress | undefined> | undefined;
    words: { card?: StoredCard }[];
    activeDays?: string[];
  },
  now = new Date(),
): HomeStats {
  let mastered = 0;
  let wordsDue = 0;
  for (const p of Object.values(input.vocab ?? {})) {
    if (!p) continue;
    if (p.mastered) mastered++;
    else if (p.card && isDue(p.card, now)) wordsDue++;
  }
  const cardsDue = input.words.filter((w) => !isNew(w.card) && isDue(w.card, now)).length;
  return { streak: streak(input.activeDays, now), mastered, saved: input.words.length, wordsDue, cardsDue };
}

/** True once there is anything worth showing (new users see no row of zeros). */
export function hasProgress(s: HomeStats): boolean {
  return s.streak > 0 || s.mastered > 0 || s.saved > 0 || s.wordsDue > 0;
}

export type NextStep =
  | { kind: 'placement'; title: string; sub: string }
  | { kind: 'words-due'; title: string; sub: string; count: number }
  | { kind: 'cards-due'; title: string; sub: string; count: number }
  | { kind: 'new-words'; title: string; sub: string; level: Level };

/** The one thing to do now, in order: placement → due words → due cards → new words at your level. */
export function nextStep(level: Level | null, s: HomeStats): NextStep {
  if (!level) {
    return { kind: 'placement', title: 'ابدأ اختبار المستوى', sub: '20 سؤال تقريبًا 10 دقايق، ونقترح لك المحتوى المناسب.' };
  }
  if (s.wordsDue > 0) {
    return {
      kind: 'words-due',
      count: s.wordsDue,
      title: `راجع ${arCount(s.wordsDue, WORD_FORMS)} اليوم`,
      sub: 'المراجعة في وقتها تثبّت الكلمة.',
    };
  }
  if (s.cardsDue > 0) {
    return {
      kind: 'cards-due',
      count: s.cardsDue,
      title: 'راجع الكاردات',
      sub: `${arCount(s.cardsDue, CARD_FORMS)} من قوائمك تنتظرك.`,
    };
  }
  return { kind: 'new-words', level, title: `ذاكر كلمات ${level} جديدة`, sub: 'خلصت مراجعتك. 10 كلمات جديدة على مستواك.' };
}
