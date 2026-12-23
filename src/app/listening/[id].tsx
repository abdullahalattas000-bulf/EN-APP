import { Stack, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { InteractiveText, type WordSelection } from '@/components/interactive-text';
import { Quiz } from '@/components/quiz';
import { AText, Button, Card, Chip, EText, FontText, IconButton, Row, Screen, TitleRow, NotFound, AudioWarning } from '@/components/ui';
import { WordSheet } from '@/components/word-sheet';
import { LISTENING } from '@/content/listening';
import { Colors, Palette, Radius, Spacing, tint } from '@/constants/theme';
import { setReaderFontSize, toggleListeningDone, useAppState, type ReaderFontSize } from '@/lib/store';
import { normalizeWord } from '@/lib/text';
import { translate, TranslationError } from '@/lib/translate';
import { usePlayer, type Segment } from '@/lib/use-player';

const SPEEDS = [0.75, 1, 1.25];
const SPEAKER_COLORS = [Palette.yellow, Palette.sky, Palette.coral, Palette.lime];
const FONT_OPTIONS: { key: ReaderFontSize; label: string; a11y: string }[] = [
  { key: 'sm', label: 'A-', a11y: 'خط صغير' },
  { key: 'md', label: 'A', a11y: 'خط متوسط' },
  { key: 'lg', label: 'A+', a11y: 'خط كبير' },
];

export default function ListeningPlayer() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const item = LISTENING.find((l) => l.id === id);
  const words = useAppState((s) => s.words);
  const readerFontSize = useAppState((s) => s.readerFontSize);
  const listeningDone = useAppState((s) => s.listeningDone);
  const savedWords = useMemo(() => new Set(words.map((w) => normalizeWord(w.word))), [words]);

  const [rate, setRate] = useState(1);
  const [hidden, setHidden] = useState(false);
  const [showTr, setShowTr] = useState(false);
  const [lineTr, setLineTr] = useState<(string | null)[]>([]);
  const [trLoading, setTrLoading] = useState(false);
  const [trError, setTrError] = useState<string | null>(null);
  /** Changes when a running translation should stop (hidden again, or left the screen). */
  const trRun = useRef(0);
  useEffect(
    () => () => {
      trRun.current++;
    },
    [],
  );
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
    return <NotFound message="ما لقينا هذا المقطع." listHref="/listening" listTitle="كل مقاطع الاستماع" />;
  }

  const isDone = !!listeningDone?.[item.id];

  const toggleTranslation = async () => {
    const run = ++trRun.current;
    setTrError(null);
    setTrLoading(false);
    if (showTr) {
      setShowTr(false);
      return;
    }
    setShowTr(true);
    const out = item.lines.map((_, i) => lineTr[i] ?? null);
    if (out.every(Boolean)) return;
    setTrLoading(true);
    try {
      // One line at a time: each shows as soon as it is ready, and what arrived stays if a later one fails.
      for (const [i, { sentences }] of item.lines.entries()) {
        if (out[i]) continue;
        const ready = sentences.every((s) => s.ar) ? sentences.map((s) => s.ar).join(' ') : undefined;
        const en = sentences.map((s) => s.en);
        out[i] = await translate(en.join(' '), en.length > 1 ? 'text' : 'sentence', { ready, sentences: en });
        if (run !== trRun.current) return;
        setLineTr([...out]);
      }
    } catch (e) {
      if (run === trRun.current) setTrError(e instanceof TranslationError ? e.message : 'صار خطأ في الترجمة.');
    } finally {
      if (run === trRun.current) setTrLoading(false);
    }
  };

  const speakerKeys = Object.keys(item.speakers ?? {});
  const current = where[player.index];
  const firstSegOfLine = (line: number) => where.findIndex((w) => w.line === line);
  const selLine = selection ? item.lines[selection.paragraph] : null;
  const selSentence = selLine ? selLine.sentences[selection!.sentence] : null;

  return (
    <>
      <Stack.Screen options={{ title: item.titleAr }} />
      <Screen>
        <TitleRow title={item.title} level={item.level} />

        <Card color={Palette.purple} style={{ gap: Spacing.md }}>
          {/* Fixed left-to-right so previous sits on the left and next on the right. */}
          <Row style={{ justifyContent: 'center', flexWrap: 'nowrap', flexDirection: 'row', gap: Spacing.lg }}>
            <IconButton variant="dark" size={48} icon="skip-back" label="الجملة السابقة" onPress={() => player.playFrom(Math.max(0, player.index - 1))} />
            <IconButton
              variant="light"
              size={72}
              icon={player.playing ? 'pause' : 'play'}
              label={player.playing ? 'إيقاف' : player.index > 0 ? 'كمّل' : 'شغّل'}
              onPress={player.toggle}
            />
            <IconButton
              variant="dark"
              size={48}
              icon="skip-forward"
              label="الجملة التالية"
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
            <Chip icon={hidden ? 'eye' : 'eye-off'} label={hidden ? 'اكشف النص' : 'تحدي: أخفِ النص'} selected={hidden} selectedColor={Palette.yellow} onPress={() => setHidden((h) => !h)} />
            <Chip
              icon="languages"
              label={trLoading ? 'جاري الترجمة...' : showTr ? 'إخفاء الترجمة' : 'ترجمة الكل'}
              selected={showTr}
              selectedColor={Palette.yellow}
              onPress={toggleTranslation}
            />
            <View style={styles.fontToggle} accessibilityRole="radiogroup" accessibilityLabel="حجم الخط">
              {FONT_OPTIONS.map((opt) => {
                const selected = readerFontSize === opt.key;
                return (
                  <Pressable
                    key={opt.key}
                    onPress={() => setReaderFontSize(opt.key)}
                    accessibilityRole="radio"
                    accessibilityLabel={opt.a11y}
                    accessibilityState={{ checked: selected }}
                    style={[styles.fontBtn, selected && styles.fontBtnActive]}>
                    <FontText style={[styles.fontBtnText, selected && styles.fontBtnTextActive]}>{opt.label}</FontText>
                  </Pressable>
                );
              })}
            </View>
          </Row>
          {trError ? (
            <View accessibilityRole="alert" style={styles.trError}>
              <AText style={{ color: Palette.coral, fontSize: 15 }}>{trError}</AText>
            </View>
          ) : null}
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
                  <View style={[styles.speaker, { backgroundColor: tint(color!) }]}>
                    <EText style={[styles.speakerText, { color: color! }]}>{item.speakers![spk]}</EText>
                  </View>
                ) : (
                  <View />
                )}
                <IconButton icon="rotate-ccw" label="أعد السطر" size={38} onPress={() => player.playFrom(firstSegOfLine(li), false)} />
              </Row>
              <InteractiveText
                paragraphs={[line.sentences]}
                paragraphTranslations={showTr ? [lineTr[li] ?? null] : null}
                savedWords={savedWords}
                selection={selection && selection.paragraph === li ? { ...selection, paragraph: 0 } : null}
                onWordPress={(sel) => onWordPress({ ...sel, paragraph: li })}
                spoken={active ? { paragraph: 0, sentence: current.sentence, charIndex: player.charIndex } : null}
                hidden={hidden}
                fontSize={readerFontSize}
              />
            </View>
          );
        })}

        <Quiz questions={item.questions} />

        <Button
          icon="circle-check"
          title={isDone ? 'تم الاستماع ✓' : 'علّم كمكتمل'}
          variant={isDone ? 'accent' : 'secondary'}
          onPress={() => toggleListeningDone(item.id)}
        />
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
  progress: { color: Colors.onPrimarySoft, fontSize: 13, textAlign: 'center' },
  trError: { backgroundColor: Colors.dangerSoft, borderRadius: Radius.md, padding: Spacing.md },
  line: { backgroundColor: Colors.card, borderRadius: Radius.lg, padding: Spacing.lg, gap: Spacing.sm, borderWidth: 2, borderColor: Colors.card },
  lineActive: { borderColor: Palette.lime },
  speaker: { borderRadius: Radius.pill, paddingHorizontal: 12, paddingVertical: 2 },
  speakerText: { fontWeight: '600', fontSize: 14, lineHeight: 22 },
  fontToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.surface2,
    borderRadius: Radius.pill,
    padding: 3,
    gap: 2,
  },
  fontBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fontBtnActive: { backgroundColor: Palette.ink },
  fontBtnText: { fontSize: 13, lineHeight: 20, fontWeight: '600', color: Palette.white },
  fontBtnTextActive: { color: Palette.white },
});
