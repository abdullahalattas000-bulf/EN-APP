/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { addActiveDay, arCount, dayKey, greeting, hasProgress, homeStats, nextStep, streak, WORD_FORMS } from '../src/lib/progress';
import { newStoredCard, review, Rating } from '../src/lib/srs';

const at = (s: string) => new Date(`${s}T10:00:00`);

test('streak counts days in a row, and a streak that ended yesterday still counts', () => {
  const days = ['2026-12-10', '2026-12-12', '2026-12-13', '2026-12-14'];
  assert.equal(streak(days, at('2026-12-14')), 3);
  assert.equal(streak(days, at('2026-12-15')), 3);
  assert.equal(streak(days, at('2026-12-16')), 0);
  assert.equal(streak([], at('2026-12-14')), 0);
  assert.equal(streak(undefined, at('2026-12-14')), 0);
});

test('addActiveDay adds today once', () => {
  const now = at('2026-12-14');
  const once = addActiveDay(['2026-12-13'], now);
  assert.deepEqual(once, ['2026-12-13', '2026-12-14']);
  assert.equal(addActiveDay(once, now), once);
  assert.equal(dayKey(now), '2026-12-14');
});

test('Arabic counts use the right form', () => {
  assert.equal(arCount(1, WORD_FORMS), 'كلمة وحدة');
  assert.equal(arCount(2, WORD_FORMS), 'كلمتين');
  assert.equal(arCount(7, WORD_FORMS), '7 كلمات');
  assert.equal(arCount(10, WORD_FORMS), '10 كلمات');
  assert.equal(arCount(11, WORD_FORMS), '11 كلمة');
  assert.equal(arCount(250, WORD_FORMS), '250 كلمة');
});

test('greeting follows the time of day', () => {
  assert.equal(greeting(new Date(2026, 11, 14, 8)), 'صباح الخير');
  assert.equal(greeting(new Date(2026, 11, 14, 19)), 'مساء الخير');
  assert.equal(greeting(new Date(2026, 11, 14, 2)), 'مساء الخير');
});

test('homeStats counts mastered and due words, and due (not new) cards', () => {
  const now = new Date('2026-12-14T10:00:00Z');
  const past = review(undefined, Rating.Good, new Date('2026-11-01T10:00:00Z'));
  const s = homeStats(
    {
      vocab: {
        'A1:a': { right: 5, wrong: 0, streak: 5, mine: [], mastered: true },
        'A1:b': { right: 1, wrong: 0, streak: 1, mine: [], card: past },
        'A1:c': { right: 0, wrong: 0, streak: 0, mine: [] },
      },
      words: [{ card: past }, { card: newStoredCard(now) }, {}],
      activeDays: [],
    },
    now,
  );
  assert.deepEqual(s, { streak: 0, mastered: 1, saved: 3, wordsDue: 1, cardsDue: 1 });
  assert.equal(hasProgress(s), true);
  assert.equal(hasProgress({ streak: 0, mastered: 0, saved: 0, wordsDue: 0, cardsDue: 0 }), false);
});

test('next step: placement, then due words, then due cards, then new words', () => {
  const base = { streak: 0, mastered: 0, saved: 0, wordsDue: 0, cardsDue: 0 };
  assert.equal(nextStep(null, { ...base, wordsDue: 4 }).kind, 'placement');
  const words = nextStep('A2', { ...base, wordsDue: 7, cardsDue: 3 });
  assert.equal(words.kind, 'words-due');
  assert.equal(words.title, 'راجع 7 كلمات اليوم');
  assert.equal(nextStep('A2', { ...base, cardsDue: 3 }).kind, 'cards-due');
  const fresh = nextStep('A2', base);
  assert.equal(fresh.kind, 'new-words');
  assert.equal(fresh.title, 'ذاكر كلمات A2 جديدة');
});
