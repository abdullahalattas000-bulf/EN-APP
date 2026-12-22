import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AText, Button, Card, EText, LevelBadge, IconButton, Row, Screen, NotFound } from '@/components/ui';
import { ExampleSentence, MySentences, STATUS_COLOR, STATUS_LABEL, useWordContent } from '@/components/vocab-parts';
import { Colors, Palette, Spacing } from '@/constants/theme';
import { POS_AR, vocabById } from '@/content/vocab';
import { speak } from '@/lib/speech';
import { formatInterval } from '@/lib/srs';
import { setVocabKnown, useAppState } from '@/lib/store';
import { statusOf } from '@/lib/vocab';

export default function WordDetail() {
  const { id = '' } = useLocalSearchParams<{ id: string }>();
  const w = vocabById(id);
  const p = useAppState((s) => s.vocab?.[id]);
  const { ar, arError, examples } = useWordContent(w);

  if (!w) {
    return <NotFound message="ما لقينا الكلمة." listHref="/words" listTitle="كل المستويات" />;
  }
  const st = statusOf(p);
  const due = p?.card && !p.mastered ? new Date(p.card.due) : null;

  return (
    <Screen>
      <Stack.Screen options={{ title: w.word }} />
      <Card style={{ padding: Spacing.xl }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <Row>
            <LevelBadge level={w.level} />
            <View style={[styles.status, { borderColor: STATUS_COLOR[st] }]}>
              <AText style={[styles.statusText, { color: st === 'new' ? Colors.muted : STATUS_COLOR[st] }]}>{STATUS_LABEL[st]}</AText>
            </View>
          </Row>
          <IconButton variant="secondary" icon="volume-2" label="اسمع" onPress={() => speak(w.word)} />
        </Row>
        <EText style={styles.word}>{w.word}</EText>
        <AText style={styles.pos}>{w.pos.map((x) => POS_AR[x] ?? x).join('، ')}</AText>
        <AText style={styles.ar}>{ar || arError || '...'}</AText>
        {p && p.right + p.wrong > 0 ? (
          <AText style={styles.meta}>
            صح {p.right}، غلط {p.wrong}
            {due ? `، المراجعة الجاية بعد ${formatInterval(due)}` : ''}
          </AText>
        ) : null}
      </Card>

      <View style={{ gap: Spacing.sm }}>
        <AText style={styles.h3}>أمثلة</AText>
        {examples.length ? (
          examples.map((e, i) => <ExampleSentence key={e} text={e} word={w.word} index={i} />)
        ) : (
          <AText style={styles.meta}>ما عندنا أمثلة لهالكلمة للحين. اكتب أنت جملة تحت.</AText>
        )}
      </View>

      <Card>
        <MySentences w={w} meaning={ar} />
      </Card>

      {st === 'mastered' ? (
        <Button variant="secondary" title="رجّعها للمراجعة" onPress={() => setVocabKnown(w.id, false)} />
      ) : (
        <Button variant="ghost" icon="check" title="أعرفها زين، لا تكررها" onPress={() => setVocabKnown(w.id, true)} />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  word: { fontSize: 40, lineHeight: 50, fontWeight: '700', marginTop: Spacing.sm },
  pos: { color: Colors.muted, fontSize: 14 },
  ar: { fontSize: 24, lineHeight: 36, fontWeight: '600', color: Palette.yellow, marginTop: Spacing.sm },
  meta: { color: Colors.muted, fontSize: 14 },
  h3: { fontSize: 18, fontWeight: '600' },
  status: { borderWidth: 1.5, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 1 },
  statusText: { fontSize: 13, fontWeight: '700' },
});
