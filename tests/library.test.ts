/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { LISTENING } from '../src/content/listening';
import { CATEGORIES, READING_TEXTS } from '../src/content/reading-texts';
import { LEVELS } from '../src/lib/placement';

const TARGET = Number(process.env.LIBRARY_TARGET ?? 30);

test('ids are unique', () => {
  const ids = [...READING_TEXTS, ...LISTENING].map((t) => t.id);
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  assert.deepEqual(dup, []);
});

test('reading texts are well formed', () => {
  for (const t of READING_TEXTS) {
    assert.ok(t.title && t.titleAr && CATEGORIES[t.category], `${t.id}: title/category`);
    assert.ok(t.paragraphs.length >= 2, `${t.id}: paragraphs`);
    for (const p of t.paragraphs) for (const s of p) assert.ok(s.en.trim().length > 1, `${t.id}: empty sentence`);
    assert.ok(Object.keys(t.glossary).length >= 4, `${t.id}: glossary`);
  }
});

test('listening items are well formed', () => {
  for (const l of LISTENING) {
    assert.ok(l.title && l.titleAr && CATEGORIES[l.category], `${l.id}: title/category`);
    assert.ok(l.lines.length >= 3, `${l.id}: lines`);
    for (const line of l.lines) {
      assert.ok(line.sentences.length > 0, `${l.id}: empty line`);
      if (l.kind === 'dialogue') assert.ok(line.speaker && l.speakers?.[line.speaker], `${l.id}: unknown speaker ${line.speaker}`);
    }
    assert.ok(l.questions.length >= 3, `${l.id}: questions`);
    for (const q of l.questions) {
      assert.equal(q.options.length, 4, `${l.id}: ${q.prompt}`);
      assert.equal(new Set(q.options).size, 4, `${l.id}: duplicate option in ${q.prompt}`);
    }
  }
});

test(`${TARGET} reading texts and ${TARGET} listening items per level`, () => {
  for (const level of LEVELS) {
    assert.equal(READING_TEXTS.filter((t) => t.level === level).length, TARGET, `reading ${level}`);
    assert.equal(LISTENING.filter((t) => t.level === level).length, TARGET, `listening ${level}`);
  }
});
