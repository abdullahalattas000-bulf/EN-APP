import { useEffect, useState } from 'react';
import { ActivityIndicator, Modal, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Colors, MaxContentWidth, Palette, Radius, Spacing, tint } from '@/constants/theme';
import { speak } from '@/lib/speech';
import { addWord, createList, DEFAULT_LIST_ID, useAppState } from '@/lib/store';
import { normalizeWord } from '@/lib/text';
import { translate, TranslationError } from '@/lib/translate';

import { AText, Button, Chip, EText, IconButton, Row } from './ui';

interface Props {
  visible: boolean;
  word: string;
  sentence: string;
  sentenceAr?: string;
  glossary?: Record<string, string>;
  sourceId?: string;
  sourceTitle?: string;
  onClose: () => void;
}

export function useTranslation(
  text: string,
  kind: 'word' | 'sentence',
  enabled: boolean,
  opts: Parameters<typeof translate>[2],
) {
  const [value, setValue] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!enabled || !text) return;
    let cancelled = false;
    setValue(null);
    setError(null);
    setLoading(true);
    translate(text, kind, opts)
      .then((v) => !cancelled && setValue(v))
      .catch((e) => !cancelled && setError(e instanceof TranslationError ? e.message : 'صار خطأ في الترجمة.'))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, kind, enabled]);
  return { value, error, loading };
}

/** Bottom sheet for a tapped word: translation, pronunciation, sentence translation, add to list. */
export function WordSheet({ visible, word, sentence, sentenceAr, glossary, sourceId, sourceTitle, onClose }: Props) {
  const lists = useAppState((s) => s.lists);
  const words = useAppState((s) => s.words);
  const [listId, setListId] = useState(DEFAULT_LIST_ID);
  const [showSentence, setShowSentence] = useState(false);
  const [newListName, setNewListName] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    setShowSentence(false);
    setCreating(false);
  }, [word, sentence]);

  const wordTr = useTranslation(word, 'word', visible, { glossary });
  const sentenceTr = useTranslation(sentence, 'sentence', visible && showSentence, { ready: sentenceAr });

  const alreadyIn = words.find((w) => w.listId === listId && normalizeWord(w.word) === normalizeWord(word));

  const onAdd = () => {
    if (!wordTr.value) return;
    addWord({
      listId,
      word: normalizeWord(word),
      translation: wordTr.value,
      sentence,
      sentenceAr: sentenceAr ?? sentenceTr.value ?? undefined,
      sourceId,
      sourceTitle,
    });
  };

  const onCreateList = () => {
    if (!newListName.trim()) return;
    const id = createList(newListName);
    setListId(id);
    setNewListName('');
    setCreating(false);
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.root}>
        <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="إغلاق" />
        <View style={styles.sheet}>
          <View style={styles.sheetInner}>
            <Row style={{ justifyContent: 'space-between' }}>
              <Row>
                <EText style={styles.word}>{word}</EText>
                <IconButton icon="volume-2" label="اسمع" onPress={() => speak(word)} />
              </Row>
              <IconButton variant="ghost" icon="x" label="إغلاق" onPress={onClose} />
            </Row>

            <View style={[styles.box, styles.wordBox]}>
              {wordTr.loading ? <ActivityIndicator color={Palette.yellow} /> : null}
              {wordTr.value ? <AText style={styles.translation}>{wordTr.value}</AText> : null}
              {wordTr.error ? <AText style={styles.error}>{wordTr.error}</AText> : null}
            </View>

            <View style={styles.box}>
              <EText style={styles.sentence}>{sentence}</EText>
              <Row>
                <Button small variant="ghost" icon="volume-2" title="اسمع الجملة" onPress={() => speak(sentence, { rate: 0.85 })} />
                {!showSentence ? (
                  <Button small variant="primary" title="ترجمة الجملة" onPress={() => setShowSentence(true)} />
                ) : null}
              </Row>
              {showSentence && sentenceTr.loading ? <ActivityIndicator color={Colors.primary} /> : null}
              {showSentence && sentenceTr.value ? <AText>{sentenceTr.value}</AText> : null}
              {showSentence && sentenceTr.error ? <AText style={styles.error}>{sentenceTr.error}</AText> : null}
            </View>

            <AText style={styles.label}>أضف إلى قائمة:</AText>
            <Row>
              {lists.map((l) => (
                <Chip key={l.id} label={l.name} selected={l.id === listId} onPress={() => setListId(l.id)} />
              ))}
              <Chip icon="plus" label="قائمة جديدة" onPress={() => setCreating((c) => !c)} />
            </Row>
            {creating ? (
              <Row>
                <TextInput
                  value={newListName}
                  onChangeText={setNewListName}
                  placeholder="اسم القائمة"
                 placeholderTextColor={Colors.muted}
                 style={styles.input}
                  onSubmitEditing={onCreateList}
                  autoFocus
                />
                <Button small title="إنشاء" onPress={onCreateList} disabled={!newListName.trim()} />
              </Row>
            ) : null}

            <Button
              icon={alreadyIn ? 'check' : 'plus'}
              title={alreadyIn ? 'محفوظة في هذي القائمة' : 'أضف لقائمتي'}
              onPress={onAdd}
              disabled={!!alreadyIn || !wordTr.value}
              variant={alreadyIn ? 'secondary' : 'primary'}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end' },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  sheet: {
    backgroundColor: Colors.card,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    borderTopWidth: 1,
    borderColor: Palette.line,
    paddingBottom: Spacing.xl,
    width: '100%',
    maxWidth: MaxContentWidth + 40,
    alignSelf: 'center',
  },
  sheetInner: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  word: { fontSize: 26, fontWeight: '700' },
  box: {
    backgroundColor: Palette.surface2,
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  wordBox: { backgroundColor: tint(Palette.yellow) },
  translation: { fontSize: 22, lineHeight: 34, fontWeight: '600', color: Palette.yellow },
  sentence: { fontSize: 16, lineHeight: 26 },
  error: { color: Colors.danger },
  label: { color: Colors.muted, fontSize: 14 },
  input: {
    flex: 1,
    minWidth: 160,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Palette.surface2,
    color: Colors.text,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    textAlign: 'right',
    fontSize: 16,
  },
});
