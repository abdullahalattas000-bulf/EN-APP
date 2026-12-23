import { Stack, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { InteractiveText, type WordSelection } from '@/components/interactive-text';
import { AText, Button, Card, EText, FontText, Row, Screen, TitleRow, NotFound, AudioWarning } from '@/components/ui';
import { WordSheet } from '@/components/word-sheet';
import { READING_TEXTS } from '@/content/reading-texts';
import { Colors, Palette, Radius } from '@/constants/theme';
import { deleteMyText, setReaderFontSize, toggleReadingDone, useAppState, type ReaderFontSize } from '@/lib/store';
import { normalizeWord } from '@/lib/text';
import { translate, TranslationError } from '@/lib/translate';
import { usePlayer } from '@/lib/use-player';
import { stopRemoteAudio, toggleRemoteAudio } from '@/lib/remote-audio';
import { goBack } from '@/lib/nav';

const FONT_OPTIONS: { key: ReaderFontSize; label: string; a11y: string }[] = [
  { key: 'sm', label: 'A-', a11y: 'خط صغير' },
  { key: 'md', label: 'A', a11y: 'خط متوسط' },
  { key: 'lg', label: 'A+', a11y: 'خط كبير' },
];

export default function Reader() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const myTexts = useAppState((s) => s.myTexts);
  const words = useAppState((s) => s.words);
  const readerFontSize = useAppState((s) => s.readerFontSize);
  const readingDone = useAppState((s) => s.readingDone);
  const text = useMemo(() => READING_TEXTS.find((t) => t.id === id) ?? myTexts.find((t) => t.id === id), [id, myTexts]);
  const isMine = !!myTexts.find((t) => t.id === id);

  const [selection, setSelection] = useState<WordSelection | null>(null);
  const [fullTr, setFullTr] = useState<(string | null)[] | null>(null);
  const [fullLoading, setFullLoading] = useState(false);
  const [fullError, setFullError] = useState<string | null>(null);
  const [origPlaying, setOrigPlaying] = useState(false);
  useEffect(() => () => stopRemoteAudio(), []);

  const savedWords = useMemo(() => new Set(words.map((w) => normalizeWord(w.word))), [words]);
  const { segments, where } = useMemo(() => {
    const where: { paragraph: number; sentence: number }[] = [];
    const segments = (text?.paragraphs ?? []).flatMap((p, pi) =>
      p.map((s, si) => {
        where.push({ paragraph: pi, sentence: si });
        return { text: s.en };
      }),
    );
    return { segments, where };
  }, [text]);
  const player = usePlayer(segments, 0.9);
  const { stop } = player;
  const onWordPress = useCallback(
    (sel: WordSelection) => {
      stop();
      setSelection(sel);
    },
    [stop],
  );

  if (!text) {
    return <NotFound message="ما لقينا هذا النص." listHref="/reading" listTitle="كل نصوص القراءة" />;
  }

  const isDone = !!readingDone?.[text.id];

  const toggleFull = async () => {
    if (fullTr) {
      setFullTr(null);
      return;
    }
    setFullError(null);
    setFullLoading(true);
    try {
      const out = await Promise.all(
        text.paragraphs.map((sentences) => {
          const en = sentences.map((s) => s.en).join(' ');
          const ready = sentences.every((s) => s.ar) ? sentences.map((s) => s.ar).join(' ') : undefined;
          return translate(en, 'text', { ready, sentences: sentences.map((s) => s.en) });
        }),
      );
      setFullTr(out);
    } catch (e) {
      setFullError(e instanceof TranslationError ? e.message : 'صار خطأ في الترجمة.');
    } finally {
      setFullLoading(false);
    }
  };

  const spokenAt = where[player.index];
  const spoken = player.playing && spokenAt ? { ...spokenAt, charIndex: player.charIndex } : null;

  const selSentence = selection ? text.paragraphs[selection.paragraph][selection.sentence] : null;

  return (
    <>
      <Stack.Screen options={{ title: text.titleAr }} />
      <Screen>
        <TitleRow title={text.title} level={text.level} />
        <AText style={styles.hint}>اضغط على أي كلمة عشان تشوف ترجمتها وتترجم جملتها وتضيفها لقائمتك.</AText>
        <Row>
          <Button small variant={fullTr ? 'light' : 'secondary'} icon="languages" title={fullTr ? 'إخفاء الترجمة' : 'ترجمة النص'} onPress={toggleFull} loading={fullLoading} />
          <Button small variant="secondary" icon={player.playing ? 'pause' : 'volume-2'} title={player.playing ? 'إيقاف' : player.index > 0 ? 'كمّل' : 'اسمع النص'} onPress={player.toggle} />
          {text.audioUrl ? (
            <Button
              small
              variant={origPlaying ? 'light' : 'secondary'}
              icon={origPlaying ? 'pause' : 'headphones'}
              title="الصوت الأصلي"
              onPress={() => {
                player.stop();
                toggleRemoteAudio(text.audioUrl!, setOrigPlaying);
              }}
            />
          ) : null}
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
        <AudioWarning message={player.audioError} />
        {fullError ? <AText style={{ color: Colors.danger }}>{fullError}</AText> : null}

        <Card>
          <InteractiveText
            paragraphs={text.paragraphs}
            paragraphTranslations={fullTr}
            savedWords={savedWords}
            selection={selection}
            onWordPress={onWordPress}
            spoken={spoken}
            fontSize={readerFontSize}
          />
        </Card>
        {text.source ? <EText style={styles.hint}>Source: {text.source}</EText> : null}
        <Button
          icon="circle-check"
          title={isDone ? 'تمت القراءة ✓' : 'علّم كمكتمل'}
          variant={isDone ? 'accent' : 'secondary'}
          onPress={() => toggleReadingDone(text.id)}
        />
        {isMine ? (
          <Button
            variant="danger"
            icon="trash-2"
            title="حذف النص"
            onPress={() => {
              deleteMyText(text.id);
              goBack('/reading');
            }}
          />
        ) : null}
      </Screen>

      <WordSheet
        visible={!!selection}
        word={selection?.word ?? ''}
        sentence={selSentence?.en ?? ''}
        sentenceAr={selSentence?.ar}
        glossary={text.glossary}
        sourceId={text.id}
        sourceTitle={text.title}
        onClose={() => setSelection(null)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  hint: { color: Colors.muted, fontSize: 14 },
  fontToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.surface2,
    borderRadius: Radius.sm + 2,
    padding: 3,
    gap: 2,
    minHeight: 40,
  },
  fontBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.sm - 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fontBtnActive: { backgroundColor: Palette.purple },
  fontBtnText: { fontSize: 13, lineHeight: 20, fontWeight: '600', color: Colors.muted },
  fontBtnTextActive: { color: Palette.white },
});
