import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AText, Button, Card, Row } from '@/components/ui';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { BackupError, backupFileName, backupSummary, makeBackup, parseBackup, type Backup, type BackupData } from '@/lib/backup';
import { pickBackupFile, saveBackupFile } from '@/lib/backup-file';
import { dayKey } from '@/lib/progress';
import { getState, markBackup, restoreBackup, useAppState } from '@/lib/store';

const day = (iso: string) => dayKey(new Date(iso));

function describe(data: BackupData) {
  const s = backupSummary(data);
  return [
    `المستوى: ${s.level ?? 'ما تحدد'}`,
    `كلمات في القوائم: ${s.saved}`,
    `كلمات ذاكرتها: ${s.studied}`,
    `دروس قواعد: ${s.grammar}`,
    `كتابات: ${s.writing}`,
    `أيام مذاكرة: ${s.days}`,
  ].join(' · ');
}

/** Settings: save all progress to a file, and bring it back on this or another device. */
export function BackupCard() {
  const lastBackup = useAppState((s) => s.lastBackup);
  const [pending, setPending] = useState<Backup | null>(null);
  const [restoring, setRestoring] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  const save = async () => {
    setStatus(null);
    try {
      if (await saveBackupFile(backupFileName(), makeBackup(getState()))) {
        markBackup();
        setStatus({ ok: true, msg: 'جهزنا ملف النسخة ✓ تأكد إنك حفظته في مكان آمن، مثل iCloud أو Google Drive.' });
      }
    } catch {
      setStatus({ ok: false, msg: 'ما قدرنا نحفظ النسخة. جرّب مرة ثانية.' });
    }
  };

  const pick = async () => {
    setStatus(null);
    setPending(null);
    try {
      const raw = await pickBackupFile();
      if (raw !== null) setPending(parseBackup(raw));
    } catch (e) {
      setStatus({ ok: false, msg: e instanceof BackupError ? e.message : 'ما قدرنا نقرأ الملف.' });
    }
  };

  const restore = async () => {
    if (!pending) return;
    setRestoring(true);
    try {
      await restoreBackup(pending.data, pending.date);
      setStatus({ ok: true, msg: 'رجع تقدمك من النسخة ✓' });
      setPending(null);
    } catch {
      setStatus({ ok: false, msg: 'ما فيه مساحة كافية على الجهاز، وتقدمك الحالي ما تغيّر.' });
    } finally {
      setRestoring(false);
    }
  };

  return (
    <Card>
      <AText style={styles.h2}>💾 نسخة احتياطية من تقدمك</AText>
      <AText style={styles.muted}>
        تقدمك محفوظ على هذا الجهاز بس، ولو مسحت بيانات المتصفح أو حذفت التطبيق يضيع. احفظ نسخة في ملف كل فترة، وترجعها
        هنا أو على جهاز ثاني. مفتاح Claude ما يدخل في النسخة.
      </AText>
      <AText style={styles.muted}>آخر نسخة: {lastBackup ? day(lastBackup) : 'ما سويت نسخة للحين'}</AText>
      <Row>
        <Button title="احفظ نسخة" onPress={save} />
        <Button variant="secondary" title="استرجع نسخة" onPress={pick} />
      </Row>
      {pending ? (
        <View style={styles.confirm}>
          <AText style={{ fontWeight: '800' }}>نستبدل تقدمك الحالي بهالنسخة؟</AText>
          <AText style={styles.muted}>
            النسخة{pending.date ? ` (${day(pending.date)})` : ''}: {describe(pending.data)}
          </AText>
          <AText style={styles.muted}>الحالي: {describe(getState())}</AText>
          <AText style={{ color: Palette.coral, fontSize: 14 }}>اللي على الجهاز الحين بينحذف وما يرجع.</AText>
          <Row>
            <Button small variant="danger" title="استبدل" onPress={restore} loading={restoring} />
            <Button small variant="ghost" title="إلغاء" onPress={() => setPending(null)} disabled={restoring} />
          </Row>
        </View>
      ) : null}
      {status ? <AText style={{ color: status.ok ? Palette.lime : Palette.coral }}>{status.msg}</AText> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  h2: { fontSize: 18, fontWeight: '800' },
  muted: { color: Colors.muted, fontSize: 14 },
  confirm: { backgroundColor: Palette.surface2, borderRadius: Radius.md, padding: Spacing.lg, gap: Spacing.sm },
});
