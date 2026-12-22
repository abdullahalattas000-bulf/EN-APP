import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon } from '@/components/icon';
import { AText, Button, Card, EText, LevelBadge, ProgressBar, IconButton, Row, Screen } from '@/components/ui';
import { ExampleSentence, MySentences, useWordContent } from '@/components/vocab-parts';
import { Colors, Palette, Spacing } from '@/constants/theme';
import { POS_AR, vocabById, vocabFor, type VocabWord } from '@/content/vocab';
import { LEVELS, type Level } from '@/lib/placement';
import { speak } from '@/lib/speech';
import { answerVocab, getState, setVocabKnown } from '@/lib/store';
import { buildQueue, isHard, MASTER_STREAK, requeue, studyOrder } from '@/lib/vocab';
import { goBack } from '@/lib/nav';

function idsFor(level: string): string[] {
  const levels = (LEVELS as readonly string[]).includes(level) ? [level as Level] : [...LEVELS];
  return levels.flatMap((l) => studyOrder(vocabFor(l)).map((w) => w.id));
}

export default function WordsReview() {
  const { level = 'all' } = useLocalSearchParams<{ level?: string }>();
  const [queue, setQueue] = useState<string[]>(() =>
    buildQueue(idsFor(level), getState().vocab ?? {}, level === 'all' ? { maxNew: 0 } : {}),
  );
  const [done, setDone] = useState(0);
  const [right, setRight] = useState(0);
  const [mastered, setMastered] = useState<string[]>([]);

  const current = queue[0] ? vocabById(queue[0]) : undefined;

  if (!current) {
    return (
      <Screen>
        <Stack.Screen options={{ title: 'مذاكرة الكلمات' }} />
        <Card color={Palette.lime} style={{ alignItems: 'center', padding: Spacing.xxl }}>
          <Icon name="party-popper" size={56} color={Palette.ink} />
          <AText style={[styles.h1, { color: Palette.ink, textAlign: 'center' }]}>
            {done ? 'خلصت!' : 'ما عليك شي الحين'}
          </AText>
          {done ? (
            <AText style={{ color: Palette.ink, textAlign: 'center' }}>
              جاوبت {done} مرة، {right} منها صح.
              {mastered.length ? `\nحفظت نهائيًا: ${mastered.join('، ')}` : ''}
            </AText>
          ) : null}
        </Card>
        <Button title="رجوع" onPress={() => goBack('/words')} />
      </Screen>
    );
  }

  const onAnswer = (correct: boolean) => {
    answerVocab(current.id, correct);
    setDone((d) => d + 1);
    if (correct) setRight((r) => r + 1);
    if (getState().vocab[current.id]?.mastered) setMastered((m) => [...m, current.word]);
    setQueue((q) => requeue(q, current.id, correct));
  };
  const onKnown = () => {
    setVocabKnown(current.id, true);
    setMastered((m) => [...m, current.word]);
    setQueue((q) => q.filter((x) => x !== current.id));
  };

  return (
    <Screen>
      <Stack.Screen options={{ title: level === 'all' ? 'مراجعة الكلمات' : `كلمات ${level}` }} />
      <ProgressBar value={done / (done + queue.length)} color={Palette.lime} />
      <Row style={{ justifyContent: 'space-between' }}>
        <AText style={styles.muted}>باقي {queue.length}</AText>
        <AText style={styles.muted}>جاوبت {done}</AText>
      </Row>
      <FlashCard key={`${current.id}-${done}`} w={current} onAnswer={onAnswer} onKnown={onKnown} />
    </Screen>
  );
}

function FlashCard({ w, onAnswer, onKnown }: { w: VocabWord; onAnswer: (correct: boolean) => void; onKnown: () => void }) {
  const [revealed, setRevealed] = useState(false);
  const progress = useMemo(() => getState().vocab?.[w.id], [w.id]);
  const { ar, arError, examples } = useWordContent(w);
  const isNew = !progress?.card;
  const hard = isHard(progress);

  useEffect(() => {
    speak(w.word);
  }, [w.word]);

  return (
    <>
      <Card color={hard ? Palette.coral : isNew ? Palette.purple : Palette.yellow} style={{ padding: Spacing.xl, minHeight: 200 }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <Row>
            <LevelBadge level={w.level} inverted />
            <AText style={[styles.tag, { color: isNew ? Palette.white : Palette.ink }]}>
              {hard ? 'كلمة صعبة' : isNew ? 'كلمة جديدة' : `صح ${progress?.streak ?? 0} من ${MASTER_STREAK} ورا بعض`}
            </AText>
          </Row>
          <IconButton variant="dark" icon="volume-2" label="اسمع" onPress={() => speak(w.word)} />
        </Row>
        <EText style={[styles.word, { color: isNew ? Palette.white : Palette.ink }]}>{w.word}</EText>
        <AText style={{ color: isNew ? Colors.onPrimarySoft : Palette.ink, opacity: 0.8 }}>{w.pos.map((x) => POS_AR[x] ?? x).join('، ')}</AText>
        {!revealed ? (
          <AText style={{ color: isNew ? Colors.onPrimarySoft : Palette.ink, marginTop: Spacing.md }}>وش معناها؟ فكّر وبعدين اكشف.</AText>
        ) : (
          <AText style={[styles.ar, { color: isNew ? Palette.yellow : Palette.ink }]}>{ar || arError || '...'}</AText>
        )}
      </Card>

      {!revealed ? (
        <>
          <Button title="اكشف المعنى" onPress={() => setRevealed(true)} />
          <Button variant="ghost" small icon="check" title="أعرفها زين، لا تكررها" onPress={onKnown} />
        </>
      ) : (
        <>
          <Row style={{ gap: Spacing.md }}>
            <Button variant="light" icon="check" title="عرفتها" onPress={() => onAnswer(true)} style={{ flex: 1 }} />
            <Button variant="danger" icon="x" title="ما عرفتها" onPress={() => onAnswer(false)} style={{ flex: 1 }} />
          </Row>
          <View style={{ gap: Spacing.sm }}>
            {examples.map((e, i) => (
              <ExampleSentence key={e} text={e} word={w.word} index={i} />
            ))}
          </View>
          <Card>
            <MySentences w={w} meaning={ar} />
          </Card>
        </>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 26, fontWeight: '700' },
  muted: { color: Colors.muted },
  tag: { fontSize: 13, fontWeight: '700' },
  word: { fontSize: 44, lineHeight: 54, fontWeight: '700', marginTop: Spacing.md },
  ar: { fontSize: 26, lineHeight: 38, fontWeight: '600', marginTop: Spacing.md },
});
