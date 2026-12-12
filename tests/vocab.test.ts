/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { LEVELS } from '../src/lib/placement';
import { answer, buildQueue, isHard, levelStats, markKnown, requeue, statusOf, studyOrder, type VocabProgress } from '../src/lib/vocab';
import { parseVocab } from '../src/content/vocab';
import A1 from '../src/content/vocab/a1';
import A2 from '../src/content/vocab/a2';
import B1 from '../src/content/vocab/b1';
import B2 from '../src/content/vocab/b2';
import C1 from '../src/content/vocab/c1';
import C2 from '../src/content/vocab/c2';

const DAY = 24 * 3600 * 1000;

test('every level has words, no word appears in two levels, written lines are complete', () => {
  const raw = { A1, A2, B1, B2, C1, C2 };
  const seen = new Map<string, string>();
  for (const level of LEVELS) {
    const words = parseVocab(level, raw[level]);
    assert.ok(words.length > 500, `${level} has ${words.length} words`);
    for (const w of words) {
      const key = w.word; // "may" (A1) and "May" (A2) are different words
      assert.ok(!seen.has(key), `${w.word} is in ${seen.get(key)} and ${level}`);
      seen.set(key, level);
      assert.ok(w.pos.length > 0, `${w.word} has a part of speech`);
      if (w.ar) assert.equal(w.examples.length, 3, `${level} ${w.word} has 3 examples`);
    }
  }
});

test('a word answered right again and again over days becomes mastered and leaves the queue', () => {
  let p: VocabProgress | undefined;
  let now = new Date('2026-01-01T00:00:00Z');
  for (let i = 0; i < 12 && !p?.mastered; i++) {
    p = answer(p, true, now);
    now = new Date(p.card!.due);
  }
  assert.ok(p?.mastered, 'mastered after a streak of correct answers');
  assert.equal(statusOf(p), 'mastered');
  assert.deepEqual(buildQueue(['x'], { x: p }, { now: new Date('2030-01-01') }), []);
});

test('five right answers in one sitting is not enough to master a word', () => {
  let p: VocabProgress | undefined;
  const now = new Date('2026-01-01T00:00:00Z');
  for (let i = 0; i < 6; i++) p = answer(p, true, new Date(now.getTime() + i * 60000));
  assert.ok(!p?.mastered);
});

test('a word missed often is hard, comes back within a day, and goes first', () => {
  let p: VocabProgress | undefined;
  const t = new Date('2026-01-01T00:00:00Z');
  p = answer(p, false, t);
  p = answer(p, true, t);
  p = answer(p, false, t);
  assert.ok(isHard(p));
  const later = new Date(t.getTime() + 3 * 3600 * 1000);
  p = answer(p, true, later);
  assert.ok(new Date(p.card!.due).getTime() - later.getTime() <= DAY, 'hard word due within a day');

  const easy = answer(undefined, true, t);
  const q = buildQueue(['easy', 'hard'], { easy, hard: p }, { now: new Date(t.getTime() + 30 * DAY) });
  assert.deepEqual(q, ['hard', 'easy']);
});

test('a hard word stops being hard after 3 right answers in a row', () => {
  let p: VocabProgress = { right: 1, wrong: 3, streak: 0, mine: [] };
  const t = new Date('2026-01-01T00:00:00Z');
  for (let i = 0; i < 3; i++) p = answer(p, true, new Date(t.getTime() + i * DAY));
  assert.ok(!isHard(p));
});

test('queue: due before new, new words capped, known words skipped', () => {
  const t = new Date('2026-01-01T00:00:00Z');
  const ids = Array.from({ length: 20 }, (_, i) => `w${i}`);
  const progress: Record<string, VocabProgress> = { w5: answer(undefined, true, t), w6: markKnown(undefined) };
  const q = buildQueue(ids, progress, { maxNew: 3, now: new Date(t.getTime() + 10 * DAY) });
  assert.deepEqual(q, ['w5', 'w0', 'w1', 'w2']);
});

test('a missed card comes back a few cards later in the session', () => {
  assert.deepEqual(requeue(['a', 'b', 'c', 'd', 'e'], 'a', false), ['b', 'c', 'd', 'a', 'e']);
  assert.deepEqual(requeue(['a', 'b'], 'a', false), ['b', 'a']);
  assert.deepEqual(requeue(['a', 'b'], 'a', true), ['b']);
});

test('level stats and study order', () => {
  const t = new Date('2026-01-01T00:00:00Z');
  const s = levelStats(['a', 'b', 'c'], { a: markKnown(undefined), b: answer(undefined, false, t) }, t);
  assert.deepEqual(s, { total: 3, fresh: 1, learning: 1, hard: 0, mastered: 1, due: 0 });
  const order = studyOrder([{ id: 'A1:a' }, { id: 'A1:about' }, { id: 'A1:above' }]);
  assert.equal(order.length, 3);
});
