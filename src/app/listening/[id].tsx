import { Stack, useLocalSearchParams } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { InteractiveText, type WordSelection } from '@/components/interactive-text';
import { Quiz } from '@/components/quiz';
import { AText, Button, Card, Chip, EText, LevelBadge, Row, Screen, NotFound, AudioWarning } from '@/components/ui';
import { WordSheet } from '@/components/word-sheet';
import { LISTENING } from '@/content/listening';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { useAppState } from '@/lib/store';
import { normalizeWord } from '@/lib/text';
import { usePlayer, type Segment } from '@/lib/use-player';

const SPEEDS = [0.75, 1, 1.25];
const SPEAKER_COLORS = [Palette.yellow, Palette.lime, Palette.coral, Palette.orange];

export default function ListeningPlayer() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = LISTENING.find((l) => l.id === id);
  const words = useAppState((s) => s.words);
  const savedWords = useMemo(() => new Set(words.map((w) => normalizeWord(w.word))), [words]);

  const [rate, setRate] = useState(1);
  const [hidden, setHidden] = useState(false);
  const [showTr, setShowTr] = useState(false);
  const [selection, setSelection] = useState<WordSelection | null>(null);

  // Flatten lines into spoken segments (one per sentence) and remember where each came from.
  const { segments, where } = useMemo(() => {
    const segs: Segment[] = [];
    const pos: { line: number; sentence: number }[] = [];
    item?.lines.forEach((l, li) =>
      l.sentences.forEach((s, si) => {
        segs.push({ text: s.en, speaker: l.speaker });
        pos.push({ line: li, sentence: si });
      }),
    );
    return { segments: segs, where: pos };
  }, [item]);

  const player = usePlayer(segments, rate);
  const { stop } = player;
  const onWordPress = useCallback(
    (sel: WordSelection) => {
      stop();
      setSelection(sel);
    },
    [stop],
  );

  if (!item) {
    return <NotFound message="ما لقينا هذا المقطع." listHref="/listening" listTitle="🎧 كل مقاطع الاستماع" />;
  }

  const speakerKeys = Object.keys(item.speakers ?? {});
  const current = where[player.index];
  const firstSegOfLine = (line: number) => where.findIndex((w) => w.line === line);
  const selLine = selection ? item.lines[selection.paragraph] : null;
  const selSentence = selLine ? selLine.sentences[selection!.sentence] : null;

  return (
    <>
      <Stack.Screen options={{ title: item.titleAr }} />
      <Screen>
        <Row style={{ justifyContent: 'space-between' }}>
          <EText style={styles.title}>{item.title}</EText>
          <LevelBadge level={item.level} />
        </Row>

        <Card color={Palette.purple} style={{ gap: Spacing.md }}>
          {/* Fixed left-to-right so ⏮ (previous) sits on the left and ⏭ (next) on the right. */}
          <Row style={{ justifyContent: 'center', flexWrap: 'nowrap', flexDirection: 'row' }}>
            <Button variant="dark" small title="⏮" onPress={() => player.playFrom(Math.max(0, player.index - 1))} />
            <Button
              variant="light"
              title={player.playing ? '⏸ إيقاف' : player.index > 0 ? '▶ كمّل' : '▶ شغّل'}
              onPress={player.toggle}
              style={{ minWidth: 140 }}
            />
            <Button
              variant="dark"
              small
              title="⏭"
              onPress={() => player.playFrom(Math.min(segments.length - 1, player.index + 1))}
            />
          </Row>
          <Row style={{ justifyContent: 'center' }}>
            {SPEEDS.map((s) => (
              <Chip
                key={s}
                label={`${s}x`}
                selected={rate === s}
                selectedColor={Palette.ink}
                onPress={() => {
                  setRate(s);
                  if (player.playing) stop();
                }}
              />
            ))}
          </Row>
          <Row style={{ justifyContent: 'center' }}>
            <Chip label={hidden ? '👁 اكشف النص' : '🙈 إخفاء النص (تحدي)'} selected={hidden} selectedColor={Palette.yellow} onPress={() => setHidden((h) => !h)} />
            <Chip label="ترجمة الكل" selected={showTr} selectedColor={Palette.yellow} onPress={() => setShowTr((t) => !t)} />
          </Row>
          <AudioWarning message={player.audioError} />
          <AText style={styles.progress}>
            الجملة {player.index + 1} من {segments.length}
          </AText>
        </Card>

        {item.lines.map((line, li) => {
          const spk = line.speaker;
          const color = spk ? SPEAKER_COLORS[speakerKeys.indexOf(spk) % SPEAKER_COLORS.length] : null;
          const active = current?.line === li && (player.playing || player.charIndex >= 0);
          return (
            <View key={li} style={[styles.line, active && styles.lineActive]}>
              <Row style={{ justifyContent: 'space-between' }}>
                {spk ? (
                  <View style={[styles.speaker, { backgroundColor: color! }]}>
                    <EText style={styles.speakerText}>{item.speakers![spk]}</EText>
                  </View>
                ) : (
                  <View />
                )}
                <Button small variant="secondary" title="↻ أعد السطر" onPress={() => player.playFrom(firstSegOfLine(li), false)} />
              </Row>
              <InteractiveText
                paragraphs={[line.sentences]}
                paragraphTranslations={showTr ? [line.sentences.map((s) => s.ar ?? '').join(' ')] : null}
                savedWords={savedWords}
                selection={selection && selection.paragraph === li ? { ...selection, paragraph: 0 } : null}
                onWordPress={(sel) => onWordPress({ ...sel, paragraph: li })}
                spoken={active ? { paragraph: 0, sentence: current.sentence, charIndex: player.charIndex } : null}
                hidden={hidden}
                fontSize={19}
              />
            </View>
          );
        })}

        <Quiz questions={item.questions} />
      </Screen>

      <WordSheet
        visible={!!selection}
        word={selection?.word ?? ''}
        sentence={selSentence?.en ?? ''}
        sentenceAr={selSentence?.ar}
        glossary={item.glossary}
        sourceId={item.id}
        sourceTitle={item.title}
        onClose={() => setSelection(null)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 26, lineHeight: 34, fontWeight: '800' },
  progress: { color: '#E4DBFF', fontSize: 13, textAlign: 'center' },
  line: { backgroundColor: Colors.card, borderRadius: Radius.lg, padding: Spacing.lg, gap: Spacing.sm, borderWidth: 2, borderColor: Colors.card },
  lineActive: { borderColor: Palette.lime },
  speaker: { borderRadius: Radius.pill, paddingHorizontal: 12, paddingVertical: 2 },
  speakerText: { color: Palette.ink, fontWeight: '800', fontSize: 14, lineHeight: 22 },
});
