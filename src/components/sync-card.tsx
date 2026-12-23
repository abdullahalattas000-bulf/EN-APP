import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { AText, Button, Card, CardTitle, EText, Row } from '@/components/ui';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { dayKey } from '@/lib/progress';
import { useAppState } from '@/lib/store';
import {
  clearSupabaseConfig,
  getSupabaseConfig,
  hasEnvSupabaseConfig,
  saveSupabaseConfig,
  type SupabaseConfig,
} from '@/lib/supabase';
import {
  getSyncUser,
  signInWithPassword,
  signOutSync,
  signUpWithPassword,
  SyncError,
  syncNow,
  type SyncUser,
} from '@/lib/sync';

function formatSyncTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  return `${dayKey(date)} (${h}:${m})`;
}

/** Settings: optional Supabase cloud sync (auth + push/pull progress, never uploads Claude apiKey). */
export function SyncCard() {
  const lastSyncedAt = useAppState((s) => s.lastSyncedAt);

  const [loadingInit, setLoadingInit] = useState(true);
  const [config, setConfig] = useState<SupabaseConfig | null>(null);
  const [user, setUser] = useState<SyncUser | null>(null);

  const [showSetup, setShowSetup] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [keyInput, setKeyInput] = useState('');
  const [savingConfig, setSavingConfig] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState<'signin' | 'signup' | 'push' | 'pull' | 'signout' | null>(null);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  const refreshState = useCallback(async () => {
    setLoadingInit(true);
    try {
      const cfg = await getSupabaseConfig();
      setConfig(cfg);
      if (cfg && cfg.source === 'storage') {
        setUrlInput(cfg.url);
        setKeyInput(cfg.anonKey);
      }
      if (cfg) {
        const current = await getSyncUser();
        setUser(current);
      } else {
        setUser(null);
      }
    } finally {
      setLoadingInit(false);
    }
  }, []);

  useEffect(() => {
    void refreshState();
  }, [refreshState]);

  const onSaveConfig = async () => {
    setStatus(null);
    setSavingConfig(true);
    try {
      await saveSupabaseConfig(urlInput, keyInput);
      setShowSetup(false);
      await refreshState();
      setStatus({ ok: true, msg: 'تم حفظ إعدادات Supabase على هذا الجهاز.' });
    } catch (e) {
      setStatus({ ok: false, msg: e instanceof Error ? e.message : 'ما قدرنا نحفظ الإعدادات.' });
    } finally {
      setSavingConfig(false);
    }
  };

  const onClearConfig = async () => {
    setStatus(null);
    setSavingConfig(true);
    try {
      await clearSupabaseConfig();
      setUrlInput('');
      setKeyInput('');
      setUser(null);
      setConfig(null);
      setShowSetup(false);
      setStatus({ ok: true, msg: 'تم مسح إعدادات Supabase من هذا الجهاز.' });
    } catch {
      setStatus({ ok: false, msg: 'ما قدرنا نمسح الإعدادات.' });
    } finally {
      setSavingConfig(false);
    }
  };

  const onSignIn = async () => {
    setStatus(null);
    setBusy('signin');
    try {
      const signedIn = await signInWithPassword(email, password);
      setUser(signedIn);
      setPassword('');
      setStatus({ ok: true, msg: 'تم تسجيل الدخول بنجاح.' });
    } catch (e) {
      setStatus({ ok: false, msg: e instanceof SyncError ? e.message : 'تعذّر تسجيل الدخول.' });
    } finally {
      setBusy(null);
    }
  };

  const onSignUp = async () => {
    setStatus(null);
    setBusy('signup');
    try {
      const res = await signUpWithPassword(email, password);
      setPassword('');
      if (res.user) {
        setUser(res.user);
        setStatus({ ok: true, msg: 'تم إنشاء الحساب وتسجيل الدخول.' });
      } else if (res.needsEmailConfirmation) {
        setStatus({ ok: true, msg: 'تم إنشاء الحساب. افتح بريدك الإلكتروني لتأكيد الحساب ثم سجّل الدخول.' });
      }
    } catch (e) {
      setStatus({ ok: false, msg: e instanceof SyncError ? e.message : 'تعذّر إنشاء الحساب.' });
    } finally {
      setBusy(null);
    }
  };

  const onSync = async (direction: 'push' | 'pull') => {
    setStatus(null);
    setBusy(direction);
    try {
      await syncNow(direction);
      setStatus({
        ok: true,
        msg: direction === 'push' ? 'تم رفع تقدمك للسحابة بنجاح.' : 'تم استرجاع تقدمك من السحابة بنجاح.',
      });
    } catch (e) {
      setStatus({ ok: false, msg: e instanceof SyncError ? e.message : 'صار خطأ أثناء المزامنة.' });
    } finally {
      setBusy(null);
    }
  };

  const onSignOut = async () => {
    setStatus(null);
    setBusy('signout');
    try {
      await signOutSync();
      setUser(null);
      setStatus({ ok: true, msg: 'تم تسجيل الخروج.' });
    } catch (e) {
      setStatus({ ok: false, msg: e instanceof SyncError ? e.message : 'ما قدرنا نسجّل الخروج.' });
    } finally {
      setBusy(null);
    }
  };

  const isEnv = hasEnvSupabaseConfig();
  const isBusy = busy !== null || savingConfig;

  return (
    <Card>
      <CardTitle icon="repeat" color={Palette.lavender}>المزامنة السحابية (Supabase)</CardTitle>
      <AText style={styles.muted}>
        ارفع تقدمك واسترجعه على أي جهاز بحسابك. مفتاح Claude يبقى على جهازك فقط ولا يُرفع للسحابة.
      </AText>

      {loadingInit ? (
        <AText style={styles.muted}>جاري التحقق من إعدادات المزامنة…</AText>
      ) : !config ? (
        <View style={styles.section}>
          <AText style={styles.muted}>
            المزامنة السحابية غير مُعدّة بعد. يمكنك ضبط متغيرات البيئة EXPO_PUBLIC_SUPABASE_URL و
            EXPO_PUBLIC_SUPABASE_ANON_KEY أو إدخالها هنا مباشرة للتجربة.
          </AText>
          <Row>
            <Button
              small
              variant="secondary"
              icon="settings"
              title={showSetup ? 'إخفاء الإعدادات' : 'إعداد Supabase'}
              onPress={() => setShowSetup((v) => !v)}
            />
          </Row>
          {showSetup ? (
            <View style={styles.panel}>
              <AText style={styles.label}>Project URL</AText>
              <TextInput
                value={urlInput}
                onChangeText={setUrlInput}
                placeholder="https://your-project.supabase.co"
                placeholderTextColor={Colors.muted}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="url"
                style={styles.input}
              />
              <AText style={styles.label}>Anon Key</AText>
              <TextInput
                value={keyInput}
                onChangeText={setKeyInput}
                placeholder="eyJhbGciOi..."
                placeholderTextColor={Colors.muted}
                autoCapitalize="none"
                autoCorrect={false}
                secureTextEntry
                style={styles.input}
              />
              <Row>
                <Button
                  small
                  title="حفظ الإعدادات"
                  onPress={onSaveConfig}
                  loading={savingConfig}
                  disabled={!urlInput.trim() || !keyInput.trim()}
                />
              </Row>
            </View>
          ) : null}
        </View>
      ) : !user ? (
        <View style={styles.section}>
          <AText style={styles.label}>البريد الإلكتروني</AText>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderTextColor={Colors.muted}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            style={styles.input}
          />
          <AText style={styles.label}>كلمة المرور</AText>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            placeholderTextColor={Colors.muted}
            autoCapitalize="none"
            autoCorrect={false}
            secureTextEntry
            style={styles.input}
          />
          <Row>
            <Button
              title="تسجيل الدخول"
              onPress={onSignIn}
              loading={busy === 'signin'}
              disabled={isBusy || !email.trim() || !password}
            />
            <Button
              variant="secondary"
              title="إنشاء حساب"
              onPress={onSignUp}
              loading={busy === 'signup'}
              disabled={isBusy || !email.trim() || !password}
            />
          </Row>
          {!isEnv ? (
            <Row>
              <Button
                small
                variant="ghost"
                title={showSetup ? 'إخفاء إعدادات Supabase' : 'تعديل إعدادات Supabase'}
                onPress={() => setShowSetup((v) => !v)}
                disabled={isBusy}
              />
            </Row>
          ) : null}
          {!isEnv && showSetup ? (
            <View style={styles.panel}>
              <AText style={styles.label}>Project URL</AText>
              <TextInput
                value={urlInput}
                onChangeText={setUrlInput}
                placeholder="https://your-project.supabase.co"
                placeholderTextColor={Colors.muted}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="url"
                style={styles.input}
              />
              <AText style={styles.label}>Anon Key</AText>
              <TextInput
                value={keyInput}
                onChangeText={setKeyInput}
                placeholder="eyJhbGciOi..."
                placeholderTextColor={Colors.muted}
                autoCapitalize="none"
                autoCorrect={false}
                secureTextEntry
                style={styles.input}
              />
              <Row>
                <Button
                  small
                  title="تحديث"
                  onPress={onSaveConfig}
                  loading={savingConfig}
                  disabled={!urlInput.trim() || !keyInput.trim()}
                />
                <Button small variant="danger" title="مسح الإعدادات" onPress={onClearConfig} disabled={savingConfig} />
              </Row>
            </View>
          ) : null}
        </View>
      ) : (
        <View style={styles.section}>
          <View style={styles.accountBox}>
            <AText style={styles.muted}>الحساب المسجّل:</AText>
            <EText style={styles.email}>{user.email}</EText>
            <AText style={styles.muted}>
              آخر مزامنة: {lastSyncedAt ? formatSyncTime(lastSyncedAt) : 'ما تمت مزامنة للحين'}
            </AText>
          </View>
          <Row>
            <Button
              title="رفع تقدمي للسحابة"
              onPress={() => onSync('push')}
              loading={busy === 'push'}
              disabled={isBusy}
            />
            <Button
              variant="secondary"
              title="استرجاع من السحابة"
              onPress={() => onSync('pull')}
              loading={busy === 'pull'}
              disabled={isBusy}
            />
          </Row>
          <Row>
            <Button
              small
              variant="ghost"
              title="تسجيل الخروج"
              onPress={onSignOut}
              loading={busy === 'signout'}
              disabled={isBusy}
            />
          </Row>
        </View>
      )}

      {status ? <AText style={{ color: status.ok ? Palette.lime : Palette.coral }}>{status.msg}</AText> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  muted: { color: Colors.muted, fontSize: 14 },
  label: { color: Colors.body, fontSize: 14, fontWeight: '600' },
  section: { gap: Spacing.sm },
  panel: {
    backgroundColor: Palette.surface2,
    borderRadius: Radius.md,
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  accountBox: {
    backgroundColor: Palette.surface2,
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: 2,
  },
  email: {
    color: Colors.text,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'right',
  },
  input: {
    backgroundColor: Colors.bg,
    color: Colors.text,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Palette.line,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    fontSize: 15,
    textAlign: 'left',
  },
});
