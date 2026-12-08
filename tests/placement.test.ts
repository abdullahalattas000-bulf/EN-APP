/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { PLACEMENT_QUESTIONS } from '../src/content/placement-questions';
import {
  answerQuestion,
  computeResult,
  initialState,
  isFinished,
  LEVELS,
  levelIndex,
  nextQuestion,
  scoreFor,
  TEST_LENGTH,
  type Level,
} from '../src/lib/placement';

/** Simulate a learner who answers correctly every question at or below their true level. */
function simulate(trueLevel: Level, seed = 1) {
  let s = initialState();
  let x = seed;
  const rand = () => {
    x = (x * 16807) % 2147483647;
    return x / 2147483647;
  };
  while (!isFinished(s, PLACEMENT_QUESTIONS)) {
    const q = nextQuestion(s, PLACEMENT_QUESTIONS, rand);
    if (!q) break;
    s = answerQuestion(s, q, levelIndex(q.level) <= levelIndex(trueLevel));
  }
  return computeResult(s);
}

test('question bank has 8 questions per level with unique ids and 4 distinct options', () => {
  for (const l of LEVELS) assert.equal(PLACEMENT_QUESTIONS.filter((q) => q.level === l).length, 8, l);
  assert.equal(new Set(PLACEMENT_QUESTIONS.map((q) => q.id)).size, PLACEMENT_QUESTIONS.length);
  for (const q of PLACEMENT_QUESTIONS) assert.equal(new Set(q.options).size, 4, q.id);
});

test('test asks exactly TEST_LENGTH questions without repeats', () => {
  let s = initialState();
  const seen = new Set<string>();
  while (!isFinished(s, PLACEMENT_QUESTIONS)) {
    const q = nextQuestion(s, PLACEMENT_QUESTIONS)!;
    assert.ok(!seen.has(q.id));
    seen.add(q.id);
    s = answerQuestion(s, q, true);
  }
  assert.equal(seen.size, TEST_LENGTH);
});

test('a consistent learner is placed at their true level', () => {
  for (const level of LEVELS) {
    for (const seed of [1, 7, 42]) {
      assert.equal(simulate(level, seed).level, level, `true level ${level}, seed ${seed}`);
    }
  }
});

test('scores stay inside EF SET style bands', () => {
  assert.equal(scoreFor('A1', -0.5), 1);
  assert.equal(scoreFor('C2', 5.5), 100);
  for (const l of LEVELS) {
    for (const e of [-1, 0, 1, 2, 3, 4, 5, 6]) {
      const s = scoreFor(l, e);
      const bands = { A1: [1, 30], A2: [31, 40], B1: [41, 50], B2: [51, 60], C1: [61, 70], C2: [71, 100] }[l];
      assert.ok(s >= bands[0] && s <= bands[1], `${l} ${e} -> ${s}`);
    }
  }
});
