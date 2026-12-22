/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { GRAMMAR } from '../src/content/grammar';
import { WRITING_PROMPTS } from '../src/content/writing-prompts';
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

test('every level has grammar lessons and at least four writing topics', () => {
  for (const level of LEVELS) {
    assert.ok(GRAMMAR.some((g) => g.level === level), `grammar ${level}`);
    assert.ok(WRITING_PROMPTS.filter((p) => p.level === level).length >= 4, `writing ${level}`);
  }
});

test('writing topics are well formed', () => {
  assert.equal(new Set(WRITING_PROMPTS.map((p) => p.id)).size, WRITING_PROMPTS.length);
  for (const p of WRITING_PROMPTS) {
    assert.ok(p.topic && p.topicAr && p.helpers.length >= 4, p.id);
    assert.ok(p.words[0] < p.words[1], p.id);
  }
});
