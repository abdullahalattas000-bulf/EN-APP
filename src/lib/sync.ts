// Cloud sync with Supabase.
// Top-level imports stay pure (no React / Expo / AsyncStorage runtime imports)
// so pure helpers can be unit-tested directly with Node (`node:test`).
import { BackupError, extractBackupData, validateBackupData, type BackupData } from './backup';
import type { AppState } from './store';

const PROGRESS_TABLE = 'user_progress';

export class SyncError extends Error {}

export interface SyncUser {
  id: string;
  email: string;
}

export interface SignUpResult {
  user: SyncUser | null;
  needsEmailConfirmation: boolean;
}

export interface PushResult {
  direction: 'push';
  syncedAt: string;
}

export interface PullResult {
  direction: 'pull';
  syncedAt: string;
  data: BackupData;
}

/**
 * Pure helper: builds the cloud payload from AppState.
 * Uses extractBackupData so apiKey, lastBackup, and lastSyncedAt are NEVER uploaded.
 */
export function buildSyncPayload(state: AppState): BackupData {
  return extractBackupData(state);
}

/**
 * Pure helper: validates an untrusted JSON payload pulled from Supabase.
 * Throws SyncError with a clear Arabic message if malformed or incomplete.
 */
export function parseRemotePayload(raw: unknown): BackupData {
  try {
    return validateBackupData(raw);
  } catch (e) {
    if (e instanceof BackupError) {
      throw new SyncError('البيانات المحفوظة في السحابة غير صالحة أو ناقصة، فما استبدلنا تقدمك الحالي.');
    }
    throw new SyncError('ما قدرنا نتحقق من البيانات المسترجعة من السحابة.');
  }
}

function toArabicError(message: string | undefined, fallback: string): string {
  const m = (message ?? '').toLowerCase();
  if (!m) return fallback;
  if (m.includes('invalid login credentials')) return 'البريد الإلكتروني أو كلمة المرور غير صحيحة.';
  if (m.includes('email not confirmed')) return 'فعّل حسابك أولاً من الرابط اللي وصلك على بريدك الإلكتروني.';
  if (m.includes('user already registered')) return 'هذا البريد مسجّل من قبل. جرّب تسجيل الدخول.';
  if (m.includes('password') && (m.includes('6') || m.includes('short') || m.includes('weak'))) {
    return 'كلمة المرور قصيرة جدًا. لازم تكون 6 أحرف على الأقل.';
  }
  if (m.includes('invalid email') || m.includes('unable to validate email')) {
    return 'صيغة البريد الإلكتروني غير صحيحة.';
  }
  if (m.includes('rate limit') || m.includes('too many requests')) {
    return 'محاولات كثيرة خلال وقت قصير. انتظر شوي وجرّب مرة ثانية.';
  }
  if (m.includes('network') || m.includes('fetch') || m.includes('failed to fetch')) {
    return 'تعذّر الاتصال بالسحابة. تأكد من الإنترنت ومن رابط Supabase.';
  }
  if (m.includes('relation') && m.includes('user_progress')) {
    return 'جدول user_progress غير موجود في Supabase. شغّل ملف supabase/schema.sql في SQL Editor أولاً.';
  }
  if (m.includes('row-level security') || m.includes('permission denied')) {
    return 'ما عندك صلاحية للوصول للبيانات. تأكد من تفعيل سياسات RLS من ملف supabase/schema.sql.';
  }
  return fallback;
}

async function requireClient() {
  const { getSupabase } = await import('./supabase');
  const client = await getSupabase();
  if (!client) {
    throw new SyncError('خدمة المزامنة السحابية غير مُعدّة للحين. أضف بيانات Supabase من الإعدادات.');
  }
  return client;
}

function toSyncUser(user: { id: string; email?: string | null } | null | undefined): SyncUser | null {
  if (!user) return null;
  return { id: user.id, email: user.email ?? '' };
}

/** Returns the currently signed-in Supabase user, or null if not configured / signed out. */
export async function getSyncUser(): Promise<SyncUser | null> {
  const { getSupabase } = await import('./supabase');
  const client = await getSupabase();
  if (!client) return null;
  try {
    const { data, error } = await client.auth.getUser();
    if (error) return null;
    return toSyncUser(data.user);
  } catch {
    return null;
  }
}

export async function signInWithPassword(email: string, password: string): Promise<SyncUser> {
  const cleanEmail = email.trim();
  if (!cleanEmail || !password) {
    throw new SyncError('اكتب البريد الإلكتروني وكلمة المرور.');
  }
  const client = await requireClient();
  const { data, error } = await client.auth.signInWithPassword({ email: cleanEmail, password });
  if (error || !data.user) {
    throw new SyncError(toArabicError(error?.message, 'ما قدرنا نسجّل الدخول. تأكد من بياناتك وجرّب مرة ثانية.'));
  }
  return { id: data.user.id, email: data.user.email ?? cleanEmail };
}

export async function signUpWithPassword(email: string, password: string): Promise<SignUpResult> {
  const cleanEmail = email.trim();
  if (!cleanEmail || !password) {
    throw new SyncError('اكتب البريد الإلكتروني وكلمة المرور.');
  }
  if (password.length < 6) {
    throw new SyncError('كلمة المرور لازم تكون 6 أحرف على الأقل.');
  }
  const client = await requireClient();
  const { data, error } = await client.auth.signUp({ email: cleanEmail, password });
  if (error) {
    throw new SyncError(toArabicError(error.message, 'ما قدرنا ننشئ الحساب. جرّب مرة ثانية.'));
  }
  const user = data.session && data.user ? { id: data.user.id, email: data.user.email ?? cleanEmail } : null;
  return {
    user,
    needsEmailConfirmation: !data.session,
  };
}

export async function signOutSync(): Promise<void> {
  const { getSupabase } = await import('./supabase');
  const client = await getSupabase();
  if (!client) return;
  const { error } = await client.auth.signOut();
  if (error) {
    throw new SyncError(toArabicError(error.message, 'ما قدرنا نسجّل الخروج. جرّب مرة ثانية.'));
  }
}

/** Uploads the learner's progress (without apiKey or local timestamps) to Supabase. */
export async function pushProgressToCloud(): Promise<PushResult> {
  const client = await requireClient();
  const { data: authData, error: authError } = await client.auth.getUser();
  if (authError || !authData.user) {
    throw new SyncError('سجّل الدخول أولاً عشان ترفع تقدمك للسحابة.');
  }

  const { getState, markSynced } = await import('./store');
  const now = new Date();
  const nowIso = now.toISOString();
  const payload = buildSyncPayload(getState());

  const { error } = await client.from(PROGRESS_TABLE).upsert(
    {
      user_id: authData.user.id,
      data: payload,
      updated_at: nowIso,
    },
    { onConflict: 'user_id' },
  );

  if (error) {
    throw new SyncError(toArabicError(error.message, 'ما قدرنا نرفع تقدمك للسحابة. جرّب مرة ثانية.'));
  }

  markSynced(now);
  return { direction: 'push', syncedAt: nowIso };
}

/** Downloads and validates progress from Supabase, then replaces local progress while keeping apiKey. */
export async function pullProgressFromCloud(): Promise<PullResult> {
  const client = await requireClient();
  const { data: authData, error: authError } = await client.auth.getUser();
  if (authError || !authData.user) {
    throw new SyncError('سجّل الدخول أولاً عشان تسترجع تقدمك من السحابة.');
  }

  const { data: row, error } = await client
    .from(PROGRESS_TABLE)
    .select('data, updated_at')
    .eq('user_id', authData.user.id)
    .maybeSingle();

  if (error) {
    throw new SyncError(toArabicError(error.message, 'ما قدرنا نقرأ بياناتك من السحابة. جرّب مرة ثانية.'));
  }
  if (!row) {
    throw new SyncError('ما فيه بيانات مرفوعة في السحابة لهذا الحساب للحين.');
  }

  const validated = parseRemotePayload(row.data);
  const syncedAt =
    typeof row.updated_at === 'string' && !Number.isNaN(Date.parse(row.updated_at))
      ? row.updated_at
      : new Date().toISOString();

  const { applyRemoteState } = await import('./store');
  try {
    await applyRemoteState(validated, syncedAt);
  } catch {
    throw new SyncError('ما فيه مساحة كافية على الجهاز لحفظ البيانات المسترجعة، وتقدمك الحالي ما تغيّر.');
  }

  return { direction: 'pull', syncedAt, data: validated };
}

/** Runs either a cloud push or cloud pull. */
export async function syncNow(direction: 'push' | 'pull'): Promise<PushResult | PullResult> {
  return direction === 'push' ? pushProgressToCloud() : pullProgressFromCloud();
}
