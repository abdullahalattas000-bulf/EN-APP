// Backup file format: everything the learner made or achieved, as one JSON file.
// Pure logic: no React / Expo imports, so it is unit-tested with Node.
import { LEVELS } from './placement';
import type { AppState } from './store';

/** The Claude key and local timestamps are left out on purpose: backups and cloud sync must not carry secrets. */
export type BackupData = Omit<AppState, 'apiKey' | 'lastBackup' | 'lastSyncedAt'>;

const APP = 'en-app';
const VERSION = 1;

export class BackupError extends Error {}

type Row = Record<string, unknown>;
const isObject = (v: unknown): v is Row => typeof v === 'object' && v !== null && !Array.isArray(v);
const isText = (v: unknown) => typeof v === 'string';
const isNumber = (v: unknown) => typeof v === 'number' && Number.isFinite(v);
const isLevel = (v: unknown) => (LEVELS as readonly unknown[]).includes(v);
const isDate = (v: unknown) => typeof v === 'string' && !Number.isNaN(Date.parse(v));
const isCard = (v: unknown) => isObject(v) && isDate(v.due) && isNumber(v.reps) && isNumber(v.state);
const listOf = (ok: (v: unknown) => boolean) => (v: unknown) => Array.isArray(v) && v.every(ok);
const recordOf = (ok: (v: unknown) => boolean) => (v: unknown) => isObject(v) && Object.values(v).every(ok);
const isSentence = (v: unknown) => isObject(v) && isText(v.en);
const isFontSize = (v: unknown) => v === 'sm' || v === 'md' || v === 'lg';

/** What each part must look like, so a damaged file is refused instead of breaking the app. */
const CHECKS: { [K in keyof BackupData]: (v: unknown) => boolean } = {
  level: (v) => v === null || isLevel(v),
  placementHistory: listOf((r) => isObject(r) && isLevel(r.level) && isNumber(r.score) && isObject(r.bySkill)),
  lists: listOf((l) => isObject(l) && isText(l.id) && isText(l.name)),
  words: listOf(
    (w) =>
      isObject(w) &&
      [w.id, w.listId, w.word, w.translation, w.sentence].every(isText) &&
      (w.card === undefined || isCard(w.card)),
  ),
  myTexts: listOf(
    (t) =>
      isObject(t) &&
      [t.id, t.title, t.titleAr].every(isText) &&
      isLevel(t.level) &&
      isObject(t.glossary) &&
      listOf(listOf(isSentence))(t.paragraphs),
  ),
  translationCache: recordOf(isText),
  writing: listOf((w) => isObject(w) && isText(w.id) && isText(w.text)),
  lastPopQuiz: (v) => v === null || isDate(v),
  dictationBest: recordOf(isNumber),
  grammarDone: recordOf(isNumber),
  videos: listOf(
    (v) =>
      isObject(v) &&
      [v.id, v.videoId, v.title].every(isText) &&
      isLevel(v.level) &&
      listOf((c) => isObject(c) && isNumber(c.start) && isText(c.text))(v.cues),
  ),
  speakingDone: recordOf(isNumber),
  readingDone: recordOf(isText),
  listeningDone: recordOf(isText),
  readerFontSize: isFontSize,
  vocab: recordOf(
    (p) =>
      isObject(p) &&
      [p.right, p.wrong, p.streak].every(isNumber) &&
      (p.mine === undefined || listOf(isText)(p.mine)) &&
      (p.card === undefined || isCard(p.card)),
  ),
  activeDays: listOf(isText),
};

/** Optional fields added after v1 launch: missing in older backup files, defaulted safely on restore. */
const OPTIONAL_DEFAULTS: Partial<BackupData> = {
  readingDone: {},
  listeningDone: {},
  readerFontSize: 'md',
};
const KEYS = Object.keys(CHECKS) as (keyof BackupData)[];

/** Returns a secret-free copy of progress suitable for backups and cloud sync. */
export function extractBackupData(state: AppState): BackupData {
  return Object.fromEntries(KEYS.map((k) => [k, state[k]])) as unknown as BackupData;
}

export function makeBackup(state: AppState, now = new Date()): string {
  const data = extractBackupData(state);
  return JSON.stringify({ app: APP, version: VERSION, date: now.toISOString(), data });
}

export function backupFileName(now = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `en-app-backup-${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}.json`;
}

export interface Backup {
  date: string | null;
  data: BackupData;
}

/** Validates a raw BackupData object (used for both backup files and cloud sync payloads). */
export function validateBackupData(raw: unknown): BackupData {
  if (!isObject(raw)) throw new BackupError('البيانات المسترجعة غير صالحة.');
  const data: Row = {};
  for (const k of KEYS) {
    const v = raw[k];
    if (v === undefined && k in OPTIONAL_DEFAULTS) {
      data[k] = OPTIONAL_DEFAULTS[k];
      continue;
    }
    if (v === undefined || !CHECKS[k](v)) throw new BackupError('ملف النسخة ناقص أو متغيّر، فما استرجعنا منه شي.');
    data[k] = v;
  }
  return data as unknown as BackupData;
}

/** Reads a backup file. Throws BackupError with a message for the learner when it can't be used. */
export function parseBackup(raw: string): Backup {
  let file: unknown;
  try {
    file = JSON.parse(raw.replace(/^\uFEFF/, ''));
  } catch {
    throw new BackupError('هذا مو ملف نسخة احتياطية، أو الملف خربان.');
  }
  if (!isObject(file) || file.app !== APP || !isObject(file.data)) {
    throw new BackupError('هذا الملف مو نسخة احتياطية من التطبيق.');
  }
  if (!isNumber(file.version) || (file.version as number) > VERSION) {
    throw new BackupError('النسخة من إصدار أحدث من التطبيق. حدّث التطبيق وجرّب مرة ثانية.');
  }
  const data = validateBackupData(file.data);
  return { date: isDate(file.date) ? (file.date as string) : null, data };
}

/** Numbers shown before replacing progress, so the learner can tell which copy is which. */
export function backupSummary(d: BackupData) {
  return {
    level: d.level,
    saved: d.words.length,
    studied: Object.keys(d.vocab ?? {}).length,
    grammar: Object.keys(d.grammarDone ?? {}).length,
    writing: d.writing.length,
    days: (d.activeDays ?? []).length,
  };
}
