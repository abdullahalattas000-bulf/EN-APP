// Tiny app-wide store persisted to AsyncStorage (localStorage on web).
// Everything lives on the device for now; a cloud database (Supabase) comes later.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

import type { ReadingText } from '../content/reading-texts';
import type { BackupData } from './backup';
import type { Level, PlacementResult } from './placement';
import { addActiveDay } from './progress';
import { review, type Grade, type StoredCard } from './srs';
import { normalizeWord } from './text';
import { answer, markKnown, unmaster, emptyProgress, type VocabProgress } from './vocab';
import type { Cue } from './youtube';

export interface WordList {
  id: string;
  name: string;
  createdAt: string;
}

export interface SavedWord {
  id: string;
  listId: string;
  word: string;
  translation: string;
  /** The sentence the word was found in. */
  sentence: string;
  /** Arabic translation of that sentence, when known. */
  sentenceAr?: string;
  /** Spaced-repetition state; missing = new card. */
  card?: StoredCard;
  /** Where it came from, e.g. a reading text id. */
  sourceId?: string;
  sourceTitle?: string;
  addedAt: string;
}

export interface WritingSubmission {
  id: string;
  prompt: string;
  text: string;
  review?: unknown;
  score?: number;
  date: string;
}

export interface StudyVideo {
  id: string;
  videoId: string;
  title: string;
  level: Level;
  cues: Cue[];
  addedAt: string;
}

export interface AppState {
  level: Level | null;
  placementHistory: PlacementResult[];
  lists: WordList[];
  words: SavedWord[];
  myTexts: ReadingText[];
  translationCache: Record<string, string>;
  /** Claude API key, stored only on this device. */
  apiKey: string;
  writing: WritingSubmission[];
  lastPopQuiz: string | null;
  dictationBest: Record<string, number>;
  /** Best grammar quiz score per lesson id (0-1). */
  grammarDone: Record<string, number>;
  videos: StudyVideo[];
  /** Finished speaking sessions count per scenario id. */
  speakingDone: Record<string, number>;
  /** Completed reading text ids mapped to ISO completion timestamp. */
  readingDone: Record<string, string>;
  /** Completed listening item ids mapped to ISO completion timestamp. */
  listeningDone: Record<string, string>;
  /** Preferred text size in reading and listening screens. */
  readerFontSize: ReaderFontSize;
  /** Words section progress, by vocab word id ("A1:apple"). */
  vocab: Record<string, VocabProgress>;
  /** Local days ("2026-12-14") with any study, for the home screen streak. */
  activeDays: string[];
  /** When the last backup file was saved, for the settings screen. */
  lastBackup: string | null;
  /** When the last cloud sync with Supabase succeeded (local-only). */
  lastSyncedAt: string | null;
}

export type ReaderFontSize = 'sm' | 'md' | 'lg';

const STORAGE_KEY = 'enapp-state-v1';
export const DEFAULT_LIST_ID = 'default';

const initial: AppState = {
  level: null,
  placementHistory: [],
  lists: [{ id: DEFAULT_LIST_ID, name: 'كلماتي', createdAt: new Date(0).toISOString() }],
  words: [],
  myTexts: [],
  translationCache: {},
  apiKey: '',
  writing: [],
  lastPopQuiz: null,
  dictationBest: {},
  grammarDone: {},
  videos: [],
  speakingDone: {},
  readingDone: {},
  listeningDone: {},
  readerFontSize: 'md',
  vocab: {},
  activeDays: [],
  lastBackup: null,
  lastSyncedAt: null,
};

let state: AppState = initial;
let loaded = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

let saveTimer: ReturnType<typeof setTimeout> | null = null;
function persist() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {});
  }, 200);
}

function setState(update: (s: AppState) => AppState) {
  state = update(state);
  emit();
  persist();
}

/** Like setState, and also counts today as a study day. */
function study(update: (s: AppState) => AppState) {
  state = update(state);
  const days = addActiveDay(state.activeDays);
  if (days !== state.activeDays) state = { ...state, activeDays: days };
  emit();
  persist();
}

export async function loadStore() {
  if (loaded) return;
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw) state = { ...initial, ...(JSON.parse(raw) as Partial<AppState>) };
  } catch {
    // Corrupt or unavailable storage: start fresh.
  }
  loaded = true;
  emit();
}

export function isStoreLoaded() {
  return loaded;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getState() {
  return state;
}

export function useAppState<T>(selector: (s: AppState) => T): T {
  return useSyncExternalStore(subscribe, () => selector(state), () => selector(state));
}

export function useStoreLoaded() {
  return useSyncExternalStore(subscribe, () => loaded, () => loaded);
}

const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

// ---------- actions ----------

export function setLevel(level: Level) {
  setState((s) => ({ ...s, level }));
}

export function savePlacementResult(result: PlacementResult) {
  study((s) => ({ ...s, level: result.level, placementHistory: [...s.placementHistory, result] }));
}

export function createList(name: string): string {
  const id = newId();
  setState((s) => ({ ...s, lists: [...s.lists, { id, name: name.trim(), createdAt: new Date().toISOString() }] }));
  return id;
}

export function renameList(id: string, name: string) {
  setState((s) => ({ ...s, lists: s.lists.map((l) => (l.id === id ? { ...l, name: name.trim() } : l)) }));
}

export function deleteList(id: string) {
  if (id === DEFAULT_LIST_ID) return;
  setState((s) => ({
    ...s,
    lists: s.lists.filter((l) => l.id !== id),
    words: s.words.filter((w) => w.listId !== id),
  }));
}

export function addWord(input: Omit<SavedWord, 'id' | 'addedAt'>) {
  study((s) => {
    const exists = s.words.some(
      (w) => w.listId === input.listId && normalizeWord(w.word) === normalizeWord(input.word),
    );
    if (exists) return s;
    return { ...s, words: [{ ...input, id: newId(), addedAt: new Date().toISOString() }, ...s.words] };
  });
}

export function reviewWord(id: string, grade: Grade, now = new Date()) {
  study((s) => ({
    ...s,
    words: s.words.map((w) => (w.id === id ? { ...w, card: review(w.card, grade, now) } : w)),
  }));
}

export function setSentenceAr(id: string, sentenceAr: string) {
  setState((s) => ({ ...s, words: s.words.map((w) => (w.id === id ? { ...w, sentenceAr } : w)) }));
}

export function removeWord(id: string) {
  setState((s) => ({ ...s, words: s.words.filter((w) => w.id !== id) }));
}

export function moveWord(id: string, listId: string) {
  setState((s) => ({ ...s, words: s.words.map((w) => (w.id === id ? { ...w, listId } : w)) }));
}

export function addMyText(text: ReadingText) {
  setState((s) => ({ ...s, myTexts: [text, ...s.myTexts.filter((t) => t.id !== text.id)] }));
}

export function deleteMyText(id: string) {
  setState((s) => ({ ...s, myTexts: s.myTexts.filter((t) => t.id !== id) }));
}

export function setApiKey(apiKey: string) {
  setState((s) => ({ ...s, apiKey: apiKey.trim() }));
}

export function saveWriting(sub: Omit<WritingSubmission, 'id' | 'date'>) {
  study((s) => ({ ...s, writing: [{ ...sub, id: newId(), date: new Date().toISOString() }, ...s.writing].slice(0, 50) }));
}

export function markPopQuiz() {
  study((s) => ({ ...s, lastPopQuiz: new Date().toISOString() }));
}

export function saveDictationScore(id: string, accuracy: number) {
  study((s) => ({
    ...s,
    dictationBest: { ...s.dictationBest, [id]: Math.max(accuracy, s.dictationBest[id] ?? 0) },
  }));
}

export function saveGrammarScore(id: string, score: number) {
  study((s) => ({
    ...s,
    grammarDone: { ...s.grammarDone, [id]: Math.max(score, s.grammarDone?.[id] ?? 0) },
  }));
}

export function addVideo(v: StudyVideo) {
  setState((s) => ({ ...s, videos: [v, ...(s.videos ?? []).filter((x) => x.id !== v.id)] }));
}

export function deleteVideo(id: string) {
  setState((s) => ({ ...s, videos: (s.videos ?? []).filter((x) => x.id !== id) }));
}

export function markSpeaking(id: string) {
  study((s) => ({ ...s, speakingDone: { ...s.speakingDone, [id]: (s.speakingDone?.[id] ?? 0) + 1 } }));
}

// ---------- Words section ----------

function updateVocab(id: string, fn: (p: VocabProgress | undefined) => VocabProgress) {
  study((s) => ({ ...s, vocab: { ...s.vocab, [id]: fn(s.vocab?.[id]) } }));
}

export function answerVocab(id: string, correct: boolean, now = new Date()) {
  updateVocab(id, (p) => answer(p, correct, now));
}

export function setVocabKnown(id: string, known: boolean) {
  updateVocab(id, (p) => (known ? markKnown(p) : unmaster(p)));
}

export function addVocabSentence(id: string, sentence: string) {
  const t = sentence.trim();
  if (!t) return;
  updateVocab(id, (p) => {
    const base = p ?? emptyProgress();
    return { ...base, mine: [...(base.mine ?? []).filter((x) => x !== t), t] };
  });
}

export function removeVocabSentence(id: string, sentence: string) {
  updateVocab(id, (p) => {
    const base = p ?? emptyProgress();
    return { ...base, mine: (base.mine ?? []).filter((x) => x !== sentence) };
  });
}

export function cacheTranslation(key: string, value: string) {
  setState((s) => ({ ...s, translationCache: { ...s.translationCache, [key]: value } }));
}

export function updateWordTranslation(id: string, translation: string) {
  const clean = translation.trim();
  if (!clean) return;
  setState((s) => ({
    ...s,
    words: s.words.map((w) => (w.id === id ? { ...w, translation: clean } : w)),
  }));
}

export function toggleReadingDone(id: string, now = new Date()) {
  if (state.readingDone?.[id]) {
    setState((s) => {
      const next = { ...(s.readingDone ?? {}) };
      delete next[id];
      return { ...s, readingDone: next };
    });
    return;
  }
  study((s) => ({ ...s, readingDone: { ...(s.readingDone ?? {}), [id]: now.toISOString() } }));
}

export function toggleListeningDone(id: string, now = new Date()) {
  if (state.listeningDone?.[id]) {
    setState((s) => {
      const next = { ...(s.listeningDone ?? {}) };
      delete next[id];
      return { ...s, listeningDone: next };
    });
    return;
  }
  study((s) => ({ ...s, listeningDone: { ...(s.listeningDone ?? {}), [id]: now.toISOString() } }));
}

export function setReaderFontSize(readerFontSize: ReaderFontSize) {
  setState((s) => ({ ...s, readerFontSize }));
}

// ---------- Backup & Cloud Sync ----------

export function markBackup(now = new Date()) {
  setState((s) => ({ ...s, lastBackup: now.toISOString() }));
}

export function markSynced(now = new Date()) {
  setState((s) => ({ ...s, lastSyncedAt: now.toISOString() }));
}

/**
 * Replace all progress with a backup. The Claude key stays as it is on this device.
 * Written to storage right away; if that fails, nothing changes and the error is thrown.
 */
export async function restoreBackup(data: BackupData, backupDate: string | null) {
  const next: AppState = {
    ...initial,
    ...data,
    apiKey: state.apiKey,
    lastBackup: backupDate,
    lastSyncedAt: state.lastSyncedAt,
  };
  if (!next.lists.some((l) => l.id === DEFAULT_LIST_ID)) next.lists = [...initial.lists, ...next.lists];
  if (saveTimer) clearTimeout(saveTimer);
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch (e) {
    persist();
    throw e;
  }
  state = next;
  emit();
}

/**
 * Replace local progress with cloud-synced data from Supabase while keeping local secrets/backup date.
 */
export async function applyRemoteState(data: BackupData, syncedAt: string) {
  const next: AppState = {
    ...initial,
    ...data,
    apiKey: state.apiKey,
    lastBackup: state.lastBackup,
    lastSyncedAt: syncedAt,
  };
  if (!next.lists.some((l) => l.id === DEFAULT_LIST_ID)) next.lists = [...initial.lists, ...next.lists];
  if (saveTimer) clearTimeout(saveTimer);
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch (e) {
    persist();
    throw e;
  }
  state = next;
  emit();
}

export { newId, subscribe as subscribeStore };
