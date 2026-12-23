import { Stack, useLocalSearchParams } from 'expo-router';
import { useCallback } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/icon';
import { Quiz } from '@/components/quiz';
import { AText, Card, CardTitle, EText, Mark, Row, Screen, TitleRow } from '@/components/ui';
import { GRAMMAR } from '@/content/grammar';
import {
  Colors,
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

  return (
    <Screen>
      <Stack.Screen options={{ title: lesson.titleAr }} />
      <TitleRow title={lesson.title} level={lesson.level} />

      <Card>
        <CardTitle icon="lightbulb" color={Palette.yellow}>الفكرة</CardTitle>
        {lesson.explain.map((e, i) => (
          <AText key={i} style={styles.body}>
            {e}
          </AText>
        ))}
      </Card>

      <Card>
        <CardTitle icon="puzzle" color={Palette.sky}>التركيب</CardTitle>
        {lesson.form.map(([label, pattern], i) => (
          <View key={i} style={styles.formRow}>
            <AText style={styles.formLabel}>{label}</AText>
            <EText style={styles.formPattern}>{pattern}</EText>
          </View>
        ))}
      </Card>

      <Card>
        <CardTitle icon="notebook-pen" color={Palette.lime}>أمثلة</CardTitle>
        {lesson.examples.map((ex, i) => (
          <Pressable
            key={i}
            onPress={() => speak(ex.en)}
            accessibilityRole="button"
            style={styles.example}
          >
            <Row
              style={{
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: Spacing.sm,
              }}
            >
              <Icon name="volume-2" size={18} color={Colors.muted} />
              <View style={{ flex: 1 }}>
                <EText style={styles.exEn}>{ex.en}</EText>
                <AText style={styles.exAr}>{ex.ar}</AText>
              </View>
            </Row>
          </Pressable>
        ))}
      </Card>

      {lesson.mistakes.length ? (
        <Card>
          <CardTitle icon="triangle-alert" color={Palette.coral}>أخطاء شائعة</CardTitle>
          {lesson.mistakes.map((m, i) => (
            <View key={i} style={{ gap: 2, marginTop: Spacing.xs }}>
              <Mark ok={false} text={m.wrong} />
              <Mark ok text={m.right} />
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
  body: { fontSize: 16, lineHeight: 28, color: Colors.body },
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
  exEn: { fontSize: 16, fontWeight: '600' },
  exAr: { fontSize: 14, color: Colors.muted },
  note: { fontSize: 14, color: Colors.muted },
});
