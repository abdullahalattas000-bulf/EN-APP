import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';

import { AText, Button, Chip, Row, Screen } from '@/components/ui';
import { Colors, Radius, Spacing } from '@/constants/theme';
import { LEVELS, type Level } from '@/lib/placement';
import { addMyText, newId, useAppState } from '@/lib/store';
import { textToParagraphs } from '@/lib/text';

export default function PasteText() {
  const userLevel = useAppState((s) => s.level);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [level, setLevel] = useState<Level>(userLevel ?? 'B1');

  const paragraphs = textToParagraphs(body);
  const canSave = paragraphs.length > 0;

  const save = () => {
    const id = `mine-${newId()}`;
    const t = title.trim() || body.trim().split(/\s+/).slice(0, 5).join(' ');
    addMyText({
      id,
      title: t,
      titleAr: t,
      level,
      category: 'mine',
      paragraphs: paragraphs.map((p) => p.map((en) => ({ en }))),
      glossary: {},
    });
    router.replace({ pathname: '/reading/[id]', params: { id } });
  };

  return (
    <Screen>
      <AText style={styles.muted}>
        الصق أي نص إنقليزي (مقال، خبر، إيميل…) ويصير درس قراءة فيه ترجمة الكلمات والجمل وإضافتها لقوائمك.
      </AText>
      <TextInput value={title} onChangeText={setTitle} placeholder="العنوان (اختياري)" placeholderTextColor={Colors.muted} style={styles.input} />
      <TextInput
        value={body}
        onChangeText={setBody}
        placeholder="Paste your English text here..."
       placeholderTextColor={Colors.muted}
       style={[styles.input, styles.body]}
        multiline
        textAlignVertical="top"
      />
      <AText style={styles.muted}>مستوى النص تقريبًا:</AText>
      <Row>
        {LEVELS.map((l) => (
          <Chip key={l} label={l} selected={l === level} onPress={() => setLevel(l)} />
        ))}
      </Row>
      <Button title="احفظ وابدأ القراءة" onPress={save} disabled={!canSave} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  muted: { color: Colors.muted, fontSize: 14 },
  input: {
    backgroundColor: Colors.card,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: Spacing.md,
    fontSize: 16,
  },
  body: { minHeight: 220, textAlign: 'left', writingDirection: 'ltr' },
});
