/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { backupFileName, BackupError, backupSummary, makeBackup, parseBackup } from '../src/lib/backup';
import { Rating, review } from '../src/lib/srs';
import type { AppState } from '../src/lib/store';

const state: AppState = {
  level: 'B1',
  placementHistory: [],
  lists: [{ id: 'default', name: 'كلماتي', createdAt: '2026-12-01T00:00:00.000Z' }],
  words: [
    {
      id: '1', listId: 'default', word: 'gate', translation: 'بوابة', sentence: 'Go to gate 12.',
      addedAt: '2026-12-02T00:00:00.000Z', card: review(undefined, Rating.Good, new Date('2026-12-02T10:00:00Z')),
    },
  ],
  myTexts: [
    { id: 't', title: 'T', titleAr: 'ن', level: 'A2', category: 'daily', paragraphs: [[{ en: 'Hello.' }]], glossary: {} },
  ],
  translationCache: { 'word:gate': 'بوابة' },
  apiKey: 'sk-ant-secret',
  writing: [{ id: 'w', prompt: 'p', text: 'text', date: '2026-12-02T00:00:00.000Z' }],
  lastPopQuiz: null,
  dictationBest: { a: 0.5 },
  grammarDone: { 'g-a1-be': 1 },
  videos: [{ id: 'v', videoId: 'x', title: 'V', level: 'B1', cues: [{ start: 0, text: 'Hi' }], addedAt: '2026-12-02T00:00:00.000Z' }],
  speakingDone: { cafe: 2 },
  readingDone: { 'r-a1-1': '2026-12-02T12:00:00.000Z' },
  listeningDone: { 'l-a1-1': '2026-12-02T13:00:00.000Z' },
  readerFontSize: 'lg',
  vocab: { 'A1:apple': { right: 1, wrong: 0, streak: 1, mine: [] } },
  activeDays: ['2026-12-02'],
  lastBackup: null,
  lastSyncedAt: null,
};

test('a backup brings back everything except the Claude key', () => {
  const now = new Date('2026-12-22T10:00:00Z');
  const raw = makeBackup(state, now);
  assert.ok(!raw.includes('sk-ant-secret'));
  const back = parseBackup(raw);
  const { apiKey: _key, lastBackup: _last, lastSyncedAt: _sync, ...rest } = state;
  assert.deepEqual(back.data, JSON.parse(JSON.stringify(rest)));
  assert.equal(back.date, now.toISOString());
  assert.deepEqual(backupSummary(back.data), { level: 'B1', saved: 1, studied: 1, grammar: 1, writing: 1, days: 1 });
});

test('older v1 backups without readingDone/listeningDone/readerFontSize restore with defaults', () => {
  const obj = JSON.parse(makeBackup(state));
  delete obj.data.readingDone;
  delete obj.data.listeningDone;
  delete obj.data.readerFontSize;
  const back = parseBackup(JSON.stringify(obj));
  assert.deepEqual(back.data.readingDone, {});
  assert.deepEqual(back.data.listeningDone, {});
  assert.equal(back.data.readerFontSize, 'md');
});

test('files that are not a usable backup are refused', () => {
  const edit = (fn: (f: any) => void) => {
    const f = JSON.parse(makeBackup(state));
    fn(f);
    return JSON.stringify(f);
  };
  const bad = [
    'not json',
    '[]',
    '{"some":"file"}',
    edit((f) => (f.version = 99)),
    edit((f) => delete f.data.words),
    edit((f) => (f.data.words = [{ id: '1' }])),
    edit((f) => (f.data.words[0].card.due = 'nope')),
    edit((f) => (f.data.myTexts[0].paragraphs = 'x')),
    edit((f) => (f.data.level = 'Z9')),
  ];
  for (const raw of bad) assert.throws(() => parseBackup(raw), BackupError, raw.slice(0, 40));
});

test('file name carries the date', () => {
  assert.equal(backupFileName(new Date(2026, 11, 5)), 'en-app-backup-2026-12-05.json');
});
