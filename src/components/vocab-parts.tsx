// Pieces shared by the Words section screens: example sentences, the learner's own
// sentences box, and a hook that fills in a meaning/examples when a word has none yet.
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { AText, Button, CardTitle, EText, IconButton, Row, withFont } from '@/components/ui';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import type { VocabWord } from '@/content/vocab';
import { AIError, checkSentence, hasApiKey, type SentenceCheck } from '@/lib/ai';
import { findExamples } from '@/lib/examples';
import { speak } from '@/lib/speech';
import { addVocabSentence, removeVocabSentence, useAppState } from '@/lib/store';
import { translate, TranslationError } from '@/lib/translate';
import type { WordStatus } from '@/lib/vocab';

const NO_SENTENCES: string[] = [];

/** Meaning and examples for a word, falling back to online translation / the reading library. */
export function useWordContent(w: VocabWord | undefined) {
  const myTexts = useAppState((s) => s.myTexts);
  const [ar, setAr] = useState(w?.ar ?? '');
  const [arError, setArError] = useState('');

  useEffect(() => {
    setAr(w?.ar ?? '');
    setArError('');
    if (!w || w.ar) return;
    let cancelled = false;
    translate(w.word, 'word')
      .then((t) => !cancelled && setAr(t))
      .catch((e) => !cancelled && setArError(e instanceof TranslationError ? e.message : 'ما قدرنا نترجمها الحين.'));
    return () => {
      cancelled = true;
    };
  }, [w]);

  const examples = !w ? [] : w.examples.length ? w.examples : findExamples(w.word, '', myTexts).map((s) => s.en);
  return { ar, arError, examples };
}

function escapeRegExp(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** English sentence with the studied word (and its -s / -ed / -ing forms) highlighted. */
export function Highlighted({ text, word, style }: { text: string; word: string; style?: object }) {
  const stem = word.length > 3 && word.endsWith('e') ? word.slice(0, -1) : word;
  const re = new RegExp(`(\\b${escapeRegExp(stem)}[a-z]*\\b)`, 'gi');
  const parts = text.split(re);
  return (
    <Text style={withFont([stylesX.en, style])}>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <Text key={i} style={stylesX.hl}>
            {p}
          </Text>
        ) : (
          p
        ),
      )}
    </Text>
  );
}

/** One example sentence: listen, and translate on demand. */
export function ExampleSentence({ text, word, index }: { text: string; word: string; index: number }) {
  const [ar, setAr] = useState('');
  const [busy, setBusy] = useState(false);
  const onTranslate = async () => {
    setBusy(true);
    try {
      setAr(await translate(text, 'sentence'));
    } catch (e) {
      setAr(e instanceof TranslationError ? e.message : 'ما قدرنا نترجمها الحين.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <View style={stylesX.example}>
      <Row style={{ justifyContent: 'space-between' }}>
        <Row>
          <IconButton variant="secondary" icon="volume-2" label="اسمع" onPress={() => speak(text)} />
          {!ar ? <Button small variant="ghost" title="ترجم" loading={busy} onPress={onTranslate} /> : null}
        </Row>
        <AText style={stylesX.exNum}>جملة {index + 1}</AText>
      </Row>
      <Highlighted text={text} word={word} />
      {ar ? <AText style={stylesX.exAr}>{ar}</AText> : null}
    </View>
  );
}

/** Box under the examples where the learner writes their own sentences with the word. */
export function MySentences({ w, meaning }: { w: VocabWord; meaning: string }) {
  const mine = useAppState((s) => s.vocab?.[w.id]?.mine) ?? NO_SENTENCES;
  const [draft, setDraft] = useState('');
  const usesWord = new RegExp(`\\b${escapeRegExp(w.word.length > 3 && w.word.endsWith('e') ? w.word.slice(0, -1) : w.word)}`, 'i').test(draft);

  return (
    <View style={{ gap: Spacing.sm }}>
      <CardTitle icon="pencil-line" color={Palette.lime}>جملك أنت</CardTitle>
      <AText style={stylesX.muted}>اكتب «{w.word}» في جملة من عندك. كل ما كتبت جمل أكثر، ثبتت الكلمة أكثر.</AText>
      {mine.map((s) => (
        <MySentence key={s} id={w.id} word={w.word} meaning={meaning} sentence={s} />
      ))}
      <TextInput
        value={draft}
        onChangeText={setDraft}
        placeholder={`Write a sentence with "${w.word}"...`}
        placeholderTextColor={Colors.muted}
        multiline
        autoCapitalize="sentences"
        style={stylesX.input}
      />
      {draft.trim() && !usesWord ? <AText style={stylesX.warn}>الجملة ما فيها كلمة «{w.word}».</AText> : null}
      <Button
        small
        title="أضف الجملة"
        disabled={!draft.trim()}
        onPress={() => {
          addVocabSentence(w.id, draft);
          setDraft('');
        }}
        style={{ alignSelf: 'flex-end' }}
      />
    </View>
  );
}

function MySentence({ id, word, meaning, sentence }: { id: string; word: string; meaning: string; sentence: string }) {
  const [check, setCheck] = useState<SentenceCheck | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const onCheck = async () => {
    setBusy(true);
    setErr('');
    try {
      setCheck(await checkSentence(word, meaning, sentence));
    } catch (e) {
      setErr(e instanceof AIError ? e.message : 'ما قدرنا نصححها الحين.');
    } finally {
      setBusy(false);
    }
  };
  const ok = check && check.correct && check.uses_word_correctly;
  return (
    <View style={stylesX.mine}>
      <Highlighted text={sentence} word={word} />
      {check ? (
        <View style={{ gap: 2 }}>
          <AText style={{ color: ok ? Palette.lime : Palette.coral, fontWeight: '700' }}>{ok ? 'صح' : 'فيها تعديل:'}</AText>
          {!ok ? <EText style={{ color: Palette.lime }}>{check.corrected}</EText> : null}
          <AText style={stylesX.muted}>{check.explanation_ar}</AText>
        </View>
      ) : null}
      {err ? <AText style={stylesX.warn}>{err}</AText> : null}
      <Row>
        <Pressable onPress={() => removeVocabSentence(id, sentence)} hitSlop={8}>
          <AText style={stylesX.link}>احذف</AText>
        </Pressable>
        {hasApiKey() && !check ? (
          <Pressable onPress={onCheck} disabled={busy} hitSlop={8}>
            <AText style={stylesX.link}>{busy ? 'يصحح...' : 'صحّحها مع Claude'}</AText>
          </Pressable>
        ) : null}
      </Row>
    </View>
  );
}

export const STATUS_COLOR: Record<WordStatus, string> = {
  new: Palette.line,
  learning: Palette.yellow,
  hard: Palette.coral,
  mastered: Palette.lime,
};

export const STATUS_LABEL: Record<WordStatus, string> = {
  new: 'جديدة',
  learning: 'تتعلمها',
  hard: 'صعبة',
  mastered: 'حفظتها',
};

export const stylesX = StyleSheet.create({
  en: { color: Colors.text, fontSize: 17, lineHeight: 28, textAlign: 'left', writingDirection: 'ltr' },
  hl: { color: Palette.yellow, fontWeight: '600' },
  example: { backgroundColor: Palette.surface2, borderRadius: Radius.md, padding: Spacing.md, gap: Spacing.xs },
  exNum: { color: Colors.muted, fontSize: 13 },
  exAr: { color: Colors.body, fontSize: 15 },
  h3: { fontSize: 18, fontWeight: '600' },
  muted: { color: Colors.muted, fontSize: 14, lineHeight: 22 },
  warn: { color: Palette.orange, fontSize: 13 },
  link: { color: Palette.yellow, fontSize: 14, fontWeight: '700' },
  input: {
    backgroundColor: Palette.surface2,
    color: Colors.text,
    borderRadius: Radius.md,
    padding: Spacing.md,
    minHeight: 80,
    fontSize: 17,
    textAlign: 'left',
    textAlignVertical: 'top',
  },
  mine: { borderRightWidth: 3, borderRightColor: Palette.lime, paddingRight: Spacing.md, gap: Spacing.xs },
});
