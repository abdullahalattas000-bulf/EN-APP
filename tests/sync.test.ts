/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { Rating, review } from '../src/lib/srs';
import type { AppState } from '../src/lib/store';
import { buildSyncPayload, parseRemotePayload, SyncError } from '../src/lib/sync';

const sampleState: AppState = {
  level: 'B1',
  placementHistory: [],
  lists: [{ id: 'default', name: 'كلماتي', createdAt: '2026-12-01T00:00:00.000Z' }],
  words: [
    {
      id: 'w1',
      listId: 'default',
      word: 'horizon',
      translation: 'أفق',
      sentence: 'The sun rose above the horizon.',
      addedAt: '2026-12-02T00:00:00.000Z',
      card: review(undefined, Rating.Good, new Date('2026-12-02T10:00:00Z')),
    },
  ],
  myTexts: [
    {
      id: 't1',
      title: 'Morning Walk',
      titleAr: 'مشي الصباح',
      level: 'A2',
      category: 'daily',
      paragraphs: [[{ en: 'I walk every morning.' }]],
      glossary: {},
    },
  ],
  translationCache: { 'word:horizon': 'أفق' },
  apiKey: 'sk-ant-top-secret-key',
  writing: [{ id: 'wr1', prompt: 'Describe your day', text: 'It was productive.', date: '2026-12-02T00:00:00.000Z' }],
  lastPopQuiz: null,
  dictationBest: { d1: 0.9 },
  grammarDone: { 'g-a1-be': 1 },
  videos: [
    {
      id: 'v1',
      videoId: 'abc123',
      title: 'Intro',
      level: 'B1',
      cues: [{ start: 0, text: 'Welcome!' }],
      addedAt: '2026-12-02T00:00:00.000Z',
    },
  ],
  speakingDone: { cafe: 1 },
  readingDone: { 'r-a1-1': '2026-12-02T12:00:00.000Z' },
  listeningDone: { 'l-a1-1': '2026-12-02T13:00:00.000Z' },
  readerFontSize: 'lg',
  vocab: { 'A1:apple': { right: 2, wrong: 0, streak: 2, mine: ['An apple a day.'] } },
  activeDays: ['2026-12-02'],
  lastBackup: '2026-12-20T08:00:00.000Z',
  lastSyncedAt: '2026-12-21T09:00:00.000Z',
};

test('buildSyncPayload strips apiKey, lastBackup, and lastSyncedAt', () => {
  const payload = buildSyncPayload(sampleState);
  const serialized = JSON.stringify(payload);

  assert.ok(!serialized.includes('sk-ant-top-secret-key'));
  assert.equal('apiKey' in payload, false);
  assert.equal('lastBackup' in payload, false);
  assert.equal('lastSyncedAt' in payload, false);

  const { apiKey: _k, lastBackup: _b, lastSyncedAt: _s, ...expected } = sampleState;
  assert.deepEqual(payload, expected);
});

test('parseRemotePayload accepts valid cloud payload and applies optional defaults', () => {
  const raw = JSON.parse(JSON.stringify(buildSyncPayload(sampleState))) as Record<string, unknown>;
  const parsed = parseRemotePayload(raw);
  assert.equal(parsed.level, 'B1');
  assert.equal(parsed.words.length, 1);

  delete raw.readingDone;
  delete raw.listeningDone;
  delete raw.readerFontSize;
  const legacy = parseRemotePayload(raw);
  assert.deepEqual(legacy.readingDone, {});
  assert.deepEqual(legacy.listeningDone, {});
  assert.equal(legacy.readerFontSize, 'md');
});

test('parseRemotePayload rejects malformed cloud payloads with SyncError', () => {
  const valid = () => JSON.parse(JSON.stringify(buildSyncPayload(sampleState))) as Record<string, any>;

  const badPayloads: unknown[] = [
    null,
    undefined,
    'not-an-object',
    [],
    {},
    (() => {
      const p = valid();
      p.level = 'INVALID';
      return p;
    })(),
    (() => {
      const p = valid();
      delete p.words;
      return p;
    })(),
    (() => {
      const p = valid();
      p.words = [{ id: 'broken' }];
      return p;
    })(),
    (() => {
      const p = valid();
      p.dictationBest = { d1: 'not-a-number' };
      return p;
    })(),
  ];

  for (const bad of badPayloads) {
    assert.throws(() => parseRemotePayload(bad), SyncError);
  }
});
