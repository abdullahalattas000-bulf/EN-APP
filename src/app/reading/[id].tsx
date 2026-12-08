import { Stack, useLocalSearchParams } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { StyleSheet } from 'react-native';

import { InteractiveText, type WordSelection } from '@/components/interactive-text';
import { AText, Button, Card, EText, LevelBadge, Row, Screen } from '@/components/ui';
import { WordSheet } from '@/components/word-sheet';
import { READING_TEXTS } from '@/content/reading-texts';
import { Colors, Palette } from '@/constants/theme';
import { speak, stopSpeaking } from '@/lib/speech';
import { deleteMyText, useAppState } from '@/lib/store';
import { normalizeWord } from '@/lib/text';
import { translate, TranslationError } from '@/lib/translate';
import { router } from 'expo-router';

export default function Reader() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const myTexts = useAppState((s) => s.myTexts);
  const words = useAppState((s) => s.words);
  const text = useMemo(() => READING_TEXTS.find((t) => t.id === id) ?? myTexts.find((t) => t.id === id), [id, myTexts]);
  const isMine = !!myTexts.find((t) => t.id === id);

  const [selection, setSelection] = useState<WordSelection | null>(null);
  const [fullTr, setFullTr] = useState<(string | null)[] | null>(null);
  const [fullLoading, setFullLoading] = useState(false);
  const [fullError, setFullError] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState(false);

  const savedWords = useMemo(() => new Set(words.map((w) => normalizeWord(w.word))), [words]);
  const onWordPress = useCallback((sel: WordSelection) => setSelection(sel), []);

  if (!text) {
    return (
      <Screen>
        <AText>ما لقينا هذا النص.</AText>
      </Screen>
    );
  }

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

  const toggleSpeak = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    const all = text.paragraphs.map((p) => p.map((s) => s.en).join(' ')).join('\n');
    setSpeaking(true);
    speak(all, { rate: 0.9, onDone: () => setSpeaking(false) });
  };

  const selSentence = selection ? text.paragraphs[selection.paragraph][selection.sentence] : null;

  return (
    <>
      <Stack.Screen options={{ title: text.titleAr }} />
      <Screen>
        <Row style={{ justifyContent: 'space-between' }}>
          <EText style={styles.title}>{text.title}</EText>
          <LevelBadge level={text.level} />
        </Row>
        <AText style={styles.hint}>اضغط على أي كلمة عشان تشوف ترجمتها وتترجم جملتها وتضيفها لقائمتك.</AText>
        <Row>
          <Button small variant={fullTr ? 'light' : 'secondary'} title={fullTr ? 'إخفاء الترجمة' : 'ترجمة النص كامل'} onPress={toggleFull} loading={fullLoading} />
          <Button small variant="secondary" title={speaking ? '⏹ إيقاف' : '🔊 اسمع النص'} onPress={toggleSpeak} />
        </Row>
        {fullError ? <AText style={{ color: Colors.danger }}>{fullError}</AText> : null}

        <Card>
          <InteractiveText
            paragraphs={text.paragraphs}
            paragraphTranslations={fullTr}
            savedWords={savedWords}
            selection={selection}
            onWordPress={onWordPress}
          />
        </Card>
        {text.source ? <AText style={styles.hint}>المصدر: {text.source}</AText> : null}
        {isMine ? (
          <Button
            variant="danger"
            title="حذف النص"
            onPress={() => {
              deleteMyText(text.id);
              router.back();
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
  title: { fontSize: 28, lineHeight: 36, fontWeight: '800', color: Palette.white },
  hint: { color: Colors.muted, fontSize: 14 },
});
