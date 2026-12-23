import { useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';

import { BackupCard } from '@/components/backup-card';
import { SyncCard } from '@/components/sync-card';
import { AText, Button, Card, CardTitle, Row, Screen } from '@/components/ui';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { AIError, checkSentence } from '@/lib/ai';
import { setApiKey, useAppState } from '@/lib/store';

export default function Settings() {
  const apiKey = useAppState((s) => s.apiKey);
  const [value, setValue] = useState(apiKey);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [testing, setTesting] = useState(false);

  const test = async () => {
    setApiKey(value);
    setTesting(true);
    setStatus(null);
    try {
      await checkSentence('test', 'اختبار', 'This is a test.');
      setStatus({ ok: true, msg: 'المفتاح شغّال' });
    } catch (e) {
      setStatus({ ok: false, msg: e instanceof AIError ? e.message : 'صار خطأ.' });
    } finally {
      setTesting(false);
    }
  };

  return (
    <Screen>
      <Card>
        <CardTitle icon="key-round" color={Palette.yellow}>مفتاح Claude (للتصحيح بالذكاء الاصطناعي)</CardTitle>
        <AText style={{ color: Colors.body }}>
          تصحيح الكتابة وجمل الفلاش كاردز يستخدم Claude. اشتراك Claude أو ChatGPT العادي ما يغطيه، يحتاج مفتاح API من
          console.anthropic.com (تدفع حسب الاستخدام، وتكلفة تصحيح نص قصير أقل من سنت تقريبًا).
        </AText>
        <AText style={{ color: Colors.muted, fontSize: 14 }}>
          المفتاح ينحفظ على جهازك بس، ويروح مباشرة لـ Anthropic. لا تشارك التطبيق مع أحد وهو فيه مفتاحك.
        </AText>
      </Card>
      <TextInput
        value={value}
        onChangeText={setValue}
        placeholder="sk-ant-..."
        placeholderTextColor={Colors.muted}
        autoCapitalize="none"
        autoCorrect={false}
        secureTextEntry
        style={styles.input}
      />
      <Row>
        <Button title="احفظ وجرّب" onPress={test} loading={testing} disabled={!value.trim()} />
        {apiKey ? (
          <Button
            variant="danger"
            title="احذف المفتاح"
            onPress={() => {
              setApiKey('');
              setValue('');
              setStatus(null);
            }}
          />
        ) : null}
      </Row>
      {status ? <AText style={{ color: status.ok ? Palette.lime : Palette.coral }}>{status.msg}</AText> : null}
      <SyncCard />
      <BackupCard />
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: Palette.surface,
    color: Colors.text,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Palette.line,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    fontSize: 16,
    textAlign: 'left',
  },
});
