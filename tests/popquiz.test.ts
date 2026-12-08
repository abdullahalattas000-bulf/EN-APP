/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { blankOut, buildPopQuiz, popQuizDue } from '../src/lib/popquiz';

const words = [
  { word: 'patient', translation: 'صبور', sentence: 'Finally, be patient with yourself.' },
  { word: 'avoid', translation: 'يتجنب', sentence: 'Avoid screens for an hour before sleeping.' },
  { word: 'reward', translation: 'مكافأة', sentence: 'Then give yourself a small reward.' },
  { word: 'habit', translation: 'عادة', sentence: 'It is hard to stick to a new habit.' },
  { word: 'stressful', translation: 'مرهق', sentence: 'It can also be stressful.' },
];

test('blankOut replaces the whole word only', () => {
  assert.equal(blankOut('Avoid screens.', 'avoid'), '_____ screens.');
  assert.equal(blankOut('He avoided it.', 'avoid'), null);
});

test('pop quiz builds questions with 4 distinct options, correct first', () => {
  let x = 3;
  const rand = () => ((x = (x * 16807) % 2147483647) / 2147483647);
  const qs = buildPopQuiz(words, [], 5, rand);
  assert.equal(qs.length, 5);
  for (const q of qs) {
    assert.equal(new Set(q.options).size, 4, q.prompt);
  }
  assert.ok(qs.some((q) => q.prompt.startsWith('Fill the gap')));
});

test('pop quiz needs at least 4 distinct words', () => {
  assert.deepEqual(buildPopQuiz(words.slice(0, 3)), []);
  assert.equal(buildPopQuiz(words.slice(0, 1), words.slice(1), 1).length, 1);
});

test('pop quiz is due once a day', () => {
  const now = new Date('2026-01-02T12:00:00Z');
  assert.ok(popQuizDue(null, 5, now));
  assert.ok(!popQuizDue(null, 3, now));
  assert.ok(!popQuizDue('2026-01-02T08:00:00Z', 5, now));
  assert.ok(popQuizDue('2026-01-01T08:00:00Z', 5, now));
});
