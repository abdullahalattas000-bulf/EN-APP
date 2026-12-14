import { router } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, View, type ScrollViewInstance } from 'react-native';

import { AText, Button, Card, EText, LevelBadge, Row, Screen } from '@/components/ui';
import { PLACEMENT_QUESTIONS } from '@/content/placement-questions';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import {
  answerQuestion,
  computeResult,
  initialState,
  isFinished,
  LEVELS,
  nextQuestion,
  shuffle,
  TEST_LENGTH,
  type PlacementQuestion,
  type PlacementResult,
  type PlacementState,
  type Skill,
} from '@/lib/placement';
import { speak } from '@/lib/speech';
import { savePlacementResult } from '@/lib/store';

const SKILL_AR: Record<Skill, string> = {
  grammar: 'القواعد',
  vocabulary: 'المفردات',
  reading: 'القراءة',
  listening: 'الاستماع',
};

const LEVEL_AR: Record<string, string> = {
  A1: 'مبتدئ',
  A2: 'أساسي',
  B1: 'متوسط',
  B2: 'فوق المتوسط',
  C1: 'متقدم',
  C2: 'متمكّن',
};

export default function PlacementScreen() {
  const [phase, setPhase] = useState<'intro' | 'test' | 'result'>('intro');
  const [state, setState] = useState<PlacementState>(initialState);
  const [question, setQuestion] = useState<PlacementQuestion | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [result, setResult] = useState<PlacementResult | null>(null);
  const [mistakes, setMistakes] = useState<{ question: PlacementQuestion; picked: string }[]>([]);
  const scrollRef = useRef<ScrollViewInstance>(null);

  // Every new question and the result page start at the top, not where the last one was scrolled.
  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [question, phase]);

  const options = useMemo(() => (question ? shuffle(question.options) : []), [question]);

  const start = () => {
    const s = initialState();
    setState(s);
    setQuestion(nextQuestion(s, PLACEMENT_QUESTIONS));
    setPicked(null);
    setMistakes([]);
    setPhase('test');
  };

  const submit = () => {
    if (!question || !picked) return;
    const correct = picked === question.options[0];
    if (!correct) setMistakes((m) => [...m, { question, picked }]);
    const s = answerQuestion(state, question, correct);
    setState(s);
    setPicked(null);
    const next = isFinished(s, PLACEMENT_QUESTIONS) ? null : nextQuestion(s, PLACEMENT_QUESTIONS);
    if (!next) {
      const r = computeResult(s);
      savePlacementResult(r);
      setResult(r);
      setPhase('result');
    } else {
      setQuestion(next);
    }
  };

  if (phase === 'intro') {
    return (
      <Screen scrollRef={scrollRef}>
        <Card color={Palette.yellow} style={{ padding: Spacing.xl }}>
          <AText style={[styles.h1, styles.ink]}>اختبار تحديد المستوى</AText>
          <AText style={styles.ink}>
            {TEST_LENGTH} سؤال في القواعد والمفردات والقراءة والاستماع. الاختبار تكيّفي: إذا جاوبت صح تصعب الأسئلة،
            وإذا غلطت تسهل، مثل اختبارات EF SET و British Council.
          </AText>
          <AText style={styles.ink}>
            في الآخر تطلع لك درجتك من 100 ومستواك من A1 إلى C2، ويصير هو المستوى المقترح لك. ياخذ تقريبًا 10 دقايق.
          </AText>
          <AText style={[styles.ink, { opacity: 0.7, fontSize: 14 }]}>لا تستخدم الترجمة ولا تخمّن كثير، عشان تطلع النتيجة دقيقة. أسئلة الاستماع تحتاج صوت.</AText>
          <Button variant="dark" title="ابدأ" onPress={start} style={{ marginTop: Spacing.sm }} />
        </Card>
      </Screen>
    );
  }

  if (phase === 'result' && result) {
    return (
      <Screen scrollRef={scrollRef}>
        <Card color={Palette.purple} style={{ alignItems: 'center', padding: Spacing.xl }}>
          <AText style={{ color: '#E4DBFF' }}>مستواك</AText>
          <EText style={styles.bigLevel}>{result.level}</EText>
          <AText style={[styles.h2, { color: Palette.white }]}>{LEVEL_AR[result.level]}</AText>
          <AText style={[styles.score, { color: Palette.white }]}>الدرجة: {result.score} / 100</AText>
          <LevelScale current={result.level} />
        </Card>
        <Card>
          <AText style={styles.h2}>تفاصيل الإجابات</AText>
          {(Object.keys(result.bySkill) as Skill[]).map((k) =>
            result.bySkill[k].total ? (
              <Row key={k} style={{ justifyContent: 'space-between' }}>
                <AText>{SKILL_AR[k]}</AText>
                <AText style={styles.muted}>
                  {result.bySkill[k].correct} من {result.bySkill[k].total}
                </AText>
              </Row>
            ) : null,
          )}
          <AText style={styles.muted}>
            النتيجة تقديرية من {result.total} سؤال. تقدر تعيد الاختبار متى ما بغيت.
          </AText>
        </Card>
        {mistakes.length ? (
          <Card>
            <AText style={styles.h2}>راجع أخطاءك ({mistakes.length})</AText>
            {mistakes.map(({ question: q, picked: p }) => (
              <View key={q.id} style={styles.mistake}>
                {q.passage ? <EText style={styles.mistakePassage} numberOfLines={3}>{q.passage}</EText> : null}
                {q.audio ? <EText style={styles.mistakePassage}>🔊 {q.audio}</EText> : null}
                <EText style={styles.mistakePrompt}>{q.prompt}</EText>
                <EText style={styles.wrong}>✗ {p}</EText>
                <EText style={styles.right}>✓ {q.options[0]}</EText>
              </View>
            ))}
          </Card>
        ) : null}
        <Button
          title="ذاكر كلمات مستواك"
          onPress={() => router.replace({ pathname: '/words/review', params: { level: result.level } })}
        />
        <Button variant="secondary" title="ابدأ القراءة على مستواك" onPress={() => router.replace('/reading')} />
        <Button variant="ghost" title="أعد الاختبار" onPress={start} />
      </Screen>
    );
  }

  if (!question) return null;
  const n = state.answers.length + 1;

  return (
    <Screen scrollRef={scrollRef}>
      <Row style={{ justifyContent: 'space-between' }}>
        <AText style={styles.muted}>
          سؤال {n} من {TEST_LENGTH}
        </AText>
        <AText style={styles.muted}>{SKILL_AR[question.skill]}</AText>
      </Row>
      <View style={styles.progress}>
        <View style={[styles.progressFill, { width: `${((n - 1) / TEST_LENGTH) * 100}%` }]} />
      </View>

      <Card>
        {question.passage ? (
          <View style={styles.passage}>
            <EText>{question.passage}</EText>
          </View>
        ) : null}
        {question.audio ? (
          <Row>
            <Button variant="light" title="🔊 اسمع" onPress={() => speak(question.audio!, { rate: 0.9 })} />
            <Button variant="ghost" small title="أبطأ" onPress={() => speak(question.audio!, { rate: 0.7 })} />
          </Row>
        ) : null}
        <EText style={styles.prompt}>{question.prompt}</EText>
        <View style={{ gap: Spacing.sm }}>
          {options.map((o) => (
            <Pressable
              key={o}
              onPress={() => setPicked(o)}
              style={[styles.option, picked === o && styles.optionPicked]}
              accessibilityRole="radio"
              accessibilityState={{ selected: picked === o }}>
              <EText style={styles.optionText}>{o}</EText>
            </Pressable>
          ))}
        </View>
      </Card>
      <Button title={n === TEST_LENGTH ? 'اعرض النتيجة' : 'التالي'} onPress={submit} disabled={!picked} />
    </Screen>
  );
}

function LevelScale({ current }: { current: string }) {
  return (
    <Row style={{ justifyContent: 'center', marginTop: Spacing.sm }}>
      {[...LEVELS].reverse().map((l) =>
        l === current ? (
          <LevelBadge key={l} level={l} inverted />
        ) : (
          <EText key={l} style={{ color: '#CFC3FF', fontSize: 14, paddingHorizontal: 6 }}>
            {l}
          </EText>
        ),
      )}
    </Row>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 22, fontWeight: '700' },
  h2: { fontSize: 18, fontWeight: '700' },
  muted: { color: Colors.muted, fontSize: 14 },
  bigLevel: { fontSize: 72, lineHeight: 84, fontWeight: '900', color: Palette.white, textAlign: 'center' },
  ink: { color: Palette.ink },
  score: { fontSize: 18 },
  progress: { height: 8, backgroundColor: Colors.border, borderRadius: 4, overflow: 'hidden', transform: [{ scaleX: -1 }] },
  progressFill: { height: 8, backgroundColor: Palette.lime, borderRadius: 4 },
  passage: { backgroundColor: Palette.surface2, borderRadius: Radius.md, padding: Spacing.md },
  prompt: { fontSize: 20, fontWeight: '600', marginVertical: Spacing.sm },
  option: {
    borderWidth: 1.5,
    borderColor: Palette.surface2,
    borderRadius: Radius.pill,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    backgroundColor: Palette.surface2,
  },
  optionPicked: { borderColor: Palette.purple, backgroundColor: Palette.purple },
  optionText: { fontSize: 17 },
  mistake: { backgroundColor: Palette.surface2, borderRadius: Radius.md, padding: Spacing.md, gap: 2 },
  mistakePassage: { fontSize: 14, lineHeight: 22, color: Colors.muted },
  mistakePrompt: { fontSize: 16, lineHeight: 24, fontWeight: '600' },
  wrong: { fontSize: 15, lineHeight: 24, color: Palette.coral },
  right: { fontSize: 15, lineHeight: 24, color: Palette.lime },
});
