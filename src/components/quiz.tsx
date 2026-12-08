import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Palette, Radius, Spacing } from '@/constants/theme';
import { shuffle } from '@/lib/placement';

import { AText, Card, EText } from './ui';

export interface QuizQuestion {
  prompt: string;
  /** First option is correct. */
  options: readonly string[];
  explanation?: string;
}

/** Multiple-choice questions with instant feedback (green = right, red = your wrong pick). */
export function Quiz({
  questions,
  title = 'أسئلة الفهم',
  onFinish,
}: {
  questions: QuizQuestion[];
  title?: string;
  onFinish?: (correct: number, total: number) => void;
}) {
  const shuffled = useMemo(() => questions.map((q) => shuffle(q.options)), [questions]);
  const [picked, setPicked] = useState<(string | null)[]>(() => questions.map(() => null));
  const answered = picked.filter(Boolean).length;
  const correct = picked.filter((p, i) => p === questions[i].options[0]).length;
  const reported = useRef(false);
  useEffect(() => {
    if (!reported.current && answered === questions.length && questions.length) {
      reported.current = true;
      onFinish?.(correct, questions.length);
    }
  }, [answered, correct, questions.length, onFinish]);

  return (
    <Card>
      <AText style={styles.title}>
        {title} {answered === questions.length ? `· ${correct} من ${questions.length}` : ''}
      </AText>
      {questions.map((q, i) => (
        <View key={i} style={{ gap: Spacing.sm }}>
          <EText style={styles.prompt}>
            {i + 1}. {q.prompt}
          </EText>
          {shuffled[i].map((o) => {
            const chosen = picked[i];
            const isRight = o === q.options[0];
            const style =
              chosen && isRight ? styles.right : chosen === o && !isRight ? styles.wrong : chosen ? styles.dim : null;
            return (
              <Pressable
                key={o}
                disabled={!!chosen}
                onPress={() => setPicked((p) => p.map((x, j) => (j === i ? o : x)))}
                style={[styles.option, style]}>
                {/[\u0600-\u06FF]/.test(o) ? (
                  <AText style={[styles.optionText, (chosen && isRight) || chosen === o ? { color: Palette.ink } : null]}>
                    {o}
                  </AText>
                ) : (
                  <EText style={[styles.optionText, (chosen && isRight) || chosen === o ? { color: Palette.ink } : null]}>
                    {o}
                  </EText>
                )}
              </Pressable>
            );
          })}
          {picked[i] && q.explanation ? <AText style={styles.explanation}>{q.explanation}</AText> : null}
        </View>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '800' },
  prompt: { fontSize: 17, fontWeight: '700', marginTop: Spacing.sm },
  option: {
    backgroundColor: Palette.surface2,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.sm + 2,
    paddingHorizontal: Spacing.lg,
  },
  optionText: { fontSize: 16 },
  right: { backgroundColor: Palette.lime },
  wrong: { backgroundColor: Palette.coral },
  dim: { opacity: 0.5 },
  explanation: { fontSize: 14, color: Palette.grey },
});
