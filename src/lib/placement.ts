// Adaptive placement test engine (pure logic, no React).
//
// How it works (a simple "staircase" adaptive test, the same idea used by
// EF SET / British Council style tests):
// - Ability `theta` lives on a 0..5 scale where 0 = A1 ... 5 = C2.
// - Start in the middle (between A2 and B1).
// - Each question is picked at the level closest to the current ability.
// - Correct answer -> ability goes up, wrong -> goes down. The step shrinks
//   after every answer so the estimate settles.
// - Final level = highest level answered mostly correctly (see levelFromAnswers).

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
export type Level = (typeof LEVELS)[number];
export type Skill = 'grammar' | 'vocabulary' | 'reading' | 'listening';

export interface PlacementQuestion {
  id: string;
  level: Level;
  skill: Skill;
  /** Optional passage shown above the question (reading). */
  passage?: string;
  /** Optional sentence spoken aloud with text-to-speech (listening). */
  audio?: string;
  prompt: string;
  /** First option is the correct one; the UI shuffles them. */
  options: [string, string, string, string];
}

export interface Answer {
  questionId: string;
  level: Level;
  skill: Skill;
  correct: boolean;
  thetaAfter: number;
}

export interface PlacementState {
  theta: number;
  step: number;
  answers: Answer[];
}

export const TEST_LENGTH = 20;
const START_THETA = 1.5;
const START_STEP = 1;
const MIN_STEP = 0.3;
const STEP_DECAY = 0.8;
const MIN_THETA = -0.5;
const MAX_THETA = 5.5;
const AVERAGE_OVER = 6;

export function initialState(): PlacementState {
  return { theta: START_THETA, step: START_STEP, answers: [] };
}

export function levelIndex(level: Level): number {
  return LEVELS.indexOf(level);
}

function clamp(x: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, x));
}

/** Pick the next unanswered question closest to the current ability. */
export function nextQuestion(
  state: PlacementState,
  bank: PlacementQuestion[],
  random: () => number = Math.random,
): PlacementQuestion | null {
  if (state.answers.length >= TEST_LENGTH) return null;
  const used = new Set(state.answers.map((a) => a.questionId));
  const available = bank.filter((q) => !used.has(q.id));
  if (available.length === 0) return null;

  const target = clamp(Math.round(state.theta), 0, LEVELS.length - 1);
  let bestDistance = Infinity;
  for (const q of available) bestDistance = Math.min(bestDistance, Math.abs(levelIndex(q.level) - target));
  let candidates = available.filter((q) => Math.abs(levelIndex(q.level) - target) === bestDistance);

  // Prefer a skill we have asked least, so the test mixes skills.
  const skillCount = (s: Skill) => state.answers.filter((a) => a.skill === s).length;
  const minSkill = Math.min(...candidates.map((q) => skillCount(q.skill)));
  candidates = candidates.filter((q) => skillCount(q.skill) === minSkill);

  return candidates[Math.floor(random() * candidates.length)];
}

export function answerQuestion(state: PlacementState, q: PlacementQuestion, correct: boolean): PlacementState {
  const theta = clamp(state.theta + (correct ? state.step : -state.step), MIN_THETA, MAX_THETA);
  const answer: Answer = { questionId: q.id, level: q.level, skill: q.skill, correct, thetaAfter: theta };
  return {
    theta,
    step: Math.max(MIN_STEP, state.step * STEP_DECAY),
    answers: [...state.answers, answer],
  };
}

export function isFinished(state: PlacementState, bank: PlacementQuestion[]): boolean {
  return state.answers.length >= Math.min(TEST_LENGTH, bank.length);
}

export interface PlacementResult {
  level: Level;
  /** 0-100 score with EF SET style bands: A1 1-30, A2 31-40, B1 41-50, B2 51-60, C1 61-70, C2 71-100. */
  score: number;
  estimate: number;
  correct: number;
  total: number;
  bySkill: Record<Skill, { correct: number; total: number }>;
  date: string;
}

const BANDS: Record<Level, [number, number]> = {
  A1: [1, 30],
  A2: [31, 40],
  B1: [41, 50],
  B2: [51, 60],
  C1: [61, 70],
  C2: [71, 100],
};

/**
 * Final level = the highest level where the learner answered at least 2 questions
 * and got at least 60% of them right. (The adaptive steps make sure most questions
 * are asked around the learner's real level, so this is well-supported.)
 */
export function levelFromAnswers(answers: Answer[]): Level {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    const atLevel = answers.filter((a) => a.level === LEVELS[i]);
    const correct = atLevel.filter((a) => a.correct).length;
    if (atLevel.length >= 2 && correct / atLevel.length >= 0.6) return LEVELS[i];
  }
  return 'A1';
}

/** Score 0-100 inside the level's band, placed by the ability estimate. */
export function scoreFor(level: Level, estimate: number): number {
  const idx = levelIndex(level);
  const frac = clamp(estimate - (idx - 0.5), 0, 1);
  const [lo, hi] = BANDS[level];
  return Math.round(lo + frac * (hi - lo));
}

export function computeResult(state: PlacementState, now: Date = new Date()): PlacementResult {
  const tail = state.answers.slice(-AVERAGE_OVER);
  const estimate = tail.length ? tail.reduce((s, a) => s + a.thetaAfter, 0) / tail.length : state.theta;
  const level = levelFromAnswers(state.answers);
  const score = scoreFor(level, estimate);
  const bySkill = {
    grammar: { correct: 0, total: 0 },
    vocabulary: { correct: 0, total: 0 },
    reading: { correct: 0, total: 0 },
    listening: { correct: 0, total: 0 },
  } as Record<Skill, { correct: number; total: number }>;
  for (const a of state.answers) {
    bySkill[a.skill].total++;
    if (a.correct) bySkill[a.skill].correct++;
  }
  return {
    level,
    score,
    estimate,
    correct: state.answers.filter((a) => a.correct).length,
    total: state.answers.length,
    bySkill,
    date: now.toISOString(),
  };
}

/** Fisher-Yates shuffle (returns a new array). */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
