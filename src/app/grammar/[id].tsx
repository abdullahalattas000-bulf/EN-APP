import { Stack, useLocalSearchParams } from 'expo-router';
import { useCallback } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Quiz } from '@/components/quiz';
import { AText, Card, EText, LevelBadge, Row, Screen } from '@/components/ui';
import { GRAMMAR } from '@/content/grammar';
import {
  Colors,
  LevelColors,
  Palette,
  Radius,
  Spacing,
} from '@/constants/theme';
import { speak } from '@/lib/speech';
import { saveGrammarScore } from '@/lib/store';

export default function GrammarLesson() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = GRAMMAR.find((g) => g.id === id);
  const onFinish = useCallback(
    (correct: number, total: number) => {
      if (lesson) saveGrammarScore(lesson.id, correct / total);
    },
    [lesson],
  );

  if (!lesson) {
    return (
      <Screen>
        <AText>الدرس غير موجود.</AText>
      </Screen>
    );
  }
  const c = LevelColors[lesson.level];

  return (
    <Screen>
      <Stack.Screen options={{ title: lesson.titleAr }} />
      <View style={[styles.hero, { backgroundColor: c.bg }]}>
        <LevelBadge level={lesson.level} inverted />
        <AText style={[styles.heroTitle, { color: c.fg }]}>
          {lesson.titleAr}
        </AText>
        <EText style={{ color: c.fg, opacity: 0.8 }}>{lesson.title}</EText>
      </View>

      <Card>
        <AText style={styles.section}>💡 الفكرة</AText>
        {lesson.explain.map((e, i) => (
          <AText key={i} style={styles.body}>
            {e}
          </AText>
        ))}
      </Card>

      <Card>
        <AText style={styles.section}>🧩 التركيب</AText>
        {lesson.form.map(([label, pattern], i) => (
          <View key={i} style={styles.formRow}>
            <AText style={styles.formLabel}>{label}</AText>
            <EText style={styles.formPattern}>{pattern}</EText>
          </View>
        ))}
      </Card>

      <Card>
        <AText style={styles.section}>📝 أمثلة</AText>
        {lesson.examples.map((ex, i) => (
          <Pressable
            key={i}
            onPress={() => speak(ex.en)}
            style={styles.example}
          >
            <Row
              style={{
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: Spacing.sm,
              }}
            >
              <AText style={styles.speaker}>🔊</AText>
              <View style={{ flex: 1 }}>
                <EText style={styles.exEn}>{ex.en}</EText>
                <AText style={styles.exAr}>{ex.ar}</AText>
              </View>
            </Row>
          </Pressable>
        ))}
      </Card>

      {lesson.mistakes.length ? (
        <Card color={Palette.surface}>
          <AText style={styles.section}>⚠️ أخطاء شائعة</AText>
          {lesson.mistakes.map((m, i) => (
            <View key={i} style={{ gap: 2, marginTop: Spacing.xs }}>
              <EText style={styles.wrong}>✗ {m.wrong}</EText>
              <EText style={styles.right}>✓ {m.right}</EText>
              <AText style={styles.note}>{m.note}</AText>
            </View>
          ))}
        </Card>
      ) : null}

      <Quiz
        key={lesson.id}
        title="اختبر نفسك"
        questions={lesson.questions}
        onFinish={onFinish}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    gap: 4,
    alignItems: 'flex-end',
  },
  heroTitle: { fontSize: 24, fontWeight: '800', marginTop: Spacing.sm },
  section: { fontSize: 18, fontWeight: '800' },
  body: { fontSize: 16, lineHeight: 26 },
  formRow: {
    backgroundColor: Palette.surface2,
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: 2,
  },
  formLabel: { fontSize: 13, color: Colors.muted },
  formPattern: { fontSize: 16, fontWeight: '700', color: Palette.yellow },
  example: {
    backgroundColor: Palette.surface2,
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  speaker: { fontSize: 18 },
  exEn: { fontSize: 16, fontWeight: '600' },
  exAr: { fontSize: 14, color: Colors.muted },
  wrong: { color: Palette.coral, textDecorationLine: 'line-through' },
  right: { color: Palette.lime, fontWeight: '700' },
  note: { fontSize: 14, color: Colors.muted },
});
