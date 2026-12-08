/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { containsWord, diffLetters, diffWords, spellingCorrect, wordAccuracy } from '../src/lib/compare';
import { formatInterval, isDue, newStoredCard, pickExercise, preview, Rating, review } from '../src/lib/srs';

test('a new card is due and gets longer intervals as it is answered Good', () => {
  const t0 = new Date('2026-01-01T00:00:00Z');
  let card = newStoredCard(t0);
  assert.ok(isDue(card, t0));
  let now = t0;
  let last = 0;
  for (let i = 0; i < 5; i++) {
    card = review(card, Rating.Good, now);
    const due = new Date(card.due);
    const gap = due.getTime() - now.getTime();
    if (i >= 2) assert.ok(gap >= last, `interval should grow (step ${i})`);
    last = gap;
    now = due;
  }
  assert.ok(last > 3 * 24 * 3600 * 1000, 'after several Good answers the gap is days');
  assert.equal(card.reps, 5);
});

test('Again brings a card back sooner than Easy', () => {
  const now = new Date('2026-01-01T00:00:00Z');
  const p = preview(undefined, now);
  assert.ok(p[Rating.Again] < p[Rating.Easy]);
  assert.ok(p[Rating.Again] <= p[Rating.Hard] && p[Rating.Hard] <= p[Rating.Good]);
});

test('stored cards survive JSON round trips', () => {
  const now = new Date('2026-01-01T00:00:00Z');
  const c = JSON.parse(JSON.stringify(review(undefined, Rating.Good, now)));
  const next = review(c, Rating.Good, new Date(c.due));
  assert.ok(new Date(next.due) > new Date(c.due));
});

test('exercise path goes learn -> spell -> recall -> translate', () => {
  const base = newStoredCard();
  assert.equal(pickExercise(undefined, true), 'learn');
  assert.equal(pickExercise({ ...base, reps: 1, state: 1 }, true), 'spell');
  assert.equal(pickExercise({ ...base, reps: 2, state: 2 }, true), 'recall');
  assert.equal(pickExercise({ ...base, reps: 3, state: 2 }, true), 'translate');
  assert.equal(pickExercise({ ...base, reps: 3, state: 2 }, false), 'spell');
  assert.equal(pickExercise({ ...base, reps: 4, state: 2 }, true), 'own');
  assert.equal(pickExercise({ ...base, reps: 6, state: 3 }, true), 'recall');
});

test('formatInterval gives Arabic labels', () => {
  const now = new Date('2026-01-01T00:00:00Z');
  assert.equal(formatInterval(new Date('2026-01-01T00:10:00Z'), now), '10 دقايق');
  assert.equal(formatInterval(new Date('2026-01-04T00:00:00Z'), now), '3 أيام');
});

test('spelling diff marks wrong and missing letters', () => {
  assert.ok(spellingCorrect('Stressful', ' stressful '));
  const d = diffLetters('stressful', 'stresful');
  assert.equal(d.filter((p) => p.kind === 'missing').length, 1);
  assert.equal(d.filter((p) => p.kind === 'wrong').length, 0);
});

test('word diff ignores case and punctuation', () => {
  assert.equal(wordAccuracy('I am arriving at my home.', 'i am arriving at my home'), 1);
  const d = diffWords('I arrive at my home', 'I arrived at home');
  assert.deepEqual(
    d.map((p) => p.kind),
    ['ok', 'missing', 'wrong', 'ok', 'missing', 'ok'],
  );
});

test('containsWord accepts simple inflections', () => {
  assert.ok(containsWord('She was stressed and tired.', 'stress'));
  assert.ok(containsWord('He is reducing costs', 'reduce'));
  assert.ok(containsWord('Avoid screens.', 'avoid'));
  assert.ok(!containsWord('Nothing here', 'avoid'));
});
