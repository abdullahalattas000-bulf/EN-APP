/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { GRAMMAR } from '../src/content/grammar';
import { LEVELS } from '../src/lib/placement';

test('grammar lessons have unique ids and valid levels', () => {
  const ids = new Set(GRAMMAR.map((g) => g.id));
  assert.equal(ids.size, GRAMMAR.length);
  for (const g of GRAMMAR) assert.ok(LEVELS.includes(g.level), g.id);
});

test('every lesson has content and well-formed questions', () => {
  for (const g of GRAMMAR) {
    assert.ok(g.title && g.titleAr && g.explain.length && g.form.length, g.id);
    assert.ok(g.examples.length >= 3, `${g.id} examples`);
    assert.ok(g.questions.length >= 4, `${g.id} questions`);
    for (const q of g.questions) {
      assert.equal(q.options.length, 4, q.prompt);
      assert.equal(
        new Set(q.options.map((o) => o.trim().toLowerCase())).size,
        4,
        `duplicate option: ${q.prompt}`,
      );
      assert.ok(q.prompt.trim() && q.explanation.trim(), q.prompt);
    }
  }
});
