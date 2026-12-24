import { useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { Icon } from '@/components/icon';
import { AText, Button, Card, EText, IconButton, ProgressBar, Row, Screen, FontText } from '@/components/ui';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { containsWord, diffLetters, diffWords, spellingCorrect, wordAccuracy, type DiffPart } from '@/lib/compare';
import { findExamples } from '@/lib/examples';
import { speak } from '@/lib/speech';
import { formatInterval, isDue, isNew, pickExercise, preview, Rating, type Exercise, type Grade } from '@/lib/srs';
import { AIError, checkSentence, hasApiKey, type SentenceCheck } from '@/lib/ai';
import { getState, reviewWord, setSentenceAr, useAppState, type SavedWord } from '@/lib/store';
import { translate } from '@/lib/translate';
import { goBack } from '@/lib/nav';

const MAX_NEW = 15;
const MAX_TOTAL = 40;

const EXERCISE_TITLE: Record<Exercise, string> = {
  learn: 'كلمة جديدة',
  recall: 'تتذكر معناها؟',
  spell: 'اكتب الكلمة',
  translate: 'ترجم الجملة للإنقليزي',
  own: 'اكتب جملة من عندك',
};

/** Build the session queue once: due reviews first (oldest due first), then new words. */
function buildQueue(words: SavedWord[], listId: string): string[] {
  const now = new Date();
  const pool = listId === 'all' ? words : words.filter((w) => w.listId === listId);
  const due = pool
    .filter((w) => !isNew(w.card) && isDue(w.card, now))
    .sort((a, b) => new Date(a.card!.due).getTime() - new Date(b.card!.due).getTime());
  const fresh = pool
    .filter((w) => isNew(w.card))
    .sort((a, b) => a.addedAt.localeCompare(b.addedAt))
    .slice(0, MAX_NEW);
  return [...due, ...fresh].slice(0, MAX_TOTAL).map((w) => w.id);
}

export default function Review() {
  const { list = 'all' } = useLocalSearchParams<{ list?: string }>();
  const words = useAppState((s) => s.words);
  const myTexts = useAppState((s) => s.myTexts);
  const [queue, setQueue] = useState<string[]>(() => buildQueue(getState().words, list));
  const [done, setDone] = useState(0);
  const [again, setAgain] = useState(0);

  // Best-effort: fetch Arabic translations of sentences we don't have yet (for "translate" cards).
  useEffect(() => {
    let cancelled = false;
    (async () => {
      for (const id of queue) {
        const w = getState().words.find((x) => x.id === id);
        if (cancelled || !w || !w.sentence.trim() || w.sentenceAr) continue;
        try {
          setSentenceAr(w.id, await translate(w.sentence, 'sentence'));
        } catch {
          return; // offline or quota reached: those cards just use other exercises
        }
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const current = words.find((w) => w.id === queue[0]);

  if (!current) {
    return (
      <Screen>
        <Card color={Palette.lime} style={{ alignItems: 'center', padding: Spacing.xxl }}>
          <Icon name="party-popper" size={56} color={Palette.ink} />
          <AText style={[styles.h1, { color: Palette.ink, textAlign: 'center' }]}>خلصت المراجعة!</AText>
          <AText style={{ color: Palette.ink, textAlign: 'center' }}>
            راجعت {done} كارد{again ? `، و ${again} منها بترجع لك قريب` : ''}.
          </AText>
        </Card>
        <Button title="رجوع" onPress={() => goBack('/cards')} />
      </Screen>
    );
  }

  const onGrade = (grade: Grade) => {
    reviewWord(current.id, grade);
    setDone((d) => d + 1);
    setQueue((q) => {
      const rest = q.slice(1);
      // "Again" comes back at the end of this session too.
      if (grade === Rating.Again) {
        setAgain((a) => a + 1);
        return [...rest, current.id];
      }
      return rest;
    });
  };

  return (
    <Screen>
      <ProgressBar value={done / (done + queue.length)} color={Palette.lime} />
      <Row style={{ justifyContent: 'space-between' }}>
        <AText style={styles.muted}>باقي {queue.length}</AText>
        <AText style={styles.muted}>راجعت {done}</AText>
      </Row>
      <CardView key={`${current.id}-${done}`} word={current} myTexts={myTexts} onGrade={onGrade} />
    </Screen>
  );
}

function CardView({
  word,
  myTexts,
  onGrade,
}: {
  word: SavedWord;
  myTexts: ReturnType<typeof getState>['myTexts'];
  onGrade: (g: Grade) => void;
}) {
  const exercise = useMemo(() => pickExercise(word.card, !!word.sentenceAr), [word.card, word.sentenceAr]);
  const [revealed, setRevealed] = useState(false);
  const [typed, setTyped] = useState('');
  const examples = useMemo(() => findExamples(word.word, word.sentence, myTexts), [word, myTexts]);

  useEffect(() => {
    if (exercise === 'learn' || exercise === 'recall' || exercise === 'spell') speak(word.word);
  }, [exercise, word.word]);

  let suggested: Grade | null = null;
  let feedback: ReactNode = null;

  if (revealed && exercise === 'spell') {
    const ok = spellingCorrect(word.word, typed);
    suggested = ok ? Rating.Good : Rating.Again;
    feedback = (
      <View style={styles.feedback}>
        <AText style={[styles.fbTitle, { color: ok ? Palette.lime : Palette.coral }]}>{ok ? 'صح' : 'قريب، شوف الفرق:'}</AText>
        {!ok ? (
          <>
            <AText style={styles.mutedSmall}>الصحيح (الأحرف اللي فاتتك بالأحمر):</AText>
            <DiffLine parts={diffLetters(word.word, typed).filter((p) => p.kind !== 'wrong')} joiner="" />
            <AText style={styles.mutedSmall}>كتبت: {typed.trim()}</AText>
          </>
        ) : null}
      </View>
    );
  }
  if (revealed && exercise === 'translate') {
    const acc = wordAccuracy(word.sentence, typed);
    const used = containsWord(typed, word.word);
    suggested = acc >= 0.8 && used ? Rating.Good : acc >= 0.5 && used ? Rating.Hard : Rating.Again;
    feedback = (
      <View style={styles.feedback}>
        <AText style={styles.fbTitle}>
          {used ? 'استخدمت الكلمة' : `ما استخدمت كلمة ${word.word}`}، تطابق {Math.round(acc * 100)}%
        </AText>
        <AText style={styles.mutedSmall}>الجملة الأصلية، والكلمات اللي فاتتك بالأحمر:</AText>
        <DiffLine parts={diffWords(word.sentence, typed).filter((p) => p.kind !== 'wrong')} joiner=" " />
        <AText style={styles.mutedSmall}>ترجمتك مو لازم تطابق حرفيًا. لو معناها صح، قيّم نفسك «تمام».</AText>
      </View>
    );
  }
  if (revealed && exercise === 'own') {
    const used = containsWord(typed, word.word);
    suggested = used ? Rating.Good : Rating.Hard;
    feedback = (
      <View style={styles.feedback}>
        <AText style={[styles.fbTitle, { color: used ? Palette.lime : Palette.coral }]}>
          {used ? 'استخدمت الكلمة في جملتك' : `جملتك ما فيها كلمة ${word.word}`}
        </AText>
        {hasApiKey() ? (
          <AICheck word={word} sentence={typed} />
        ) : (
          <AText style={styles.mutedSmall}>أضف مفتاح Claude من الإعدادات عشان يصحح جملتك. قارنها الحين مع المثال تحت.</AText>
        )}
      </View>
    );
  }

  const needsInput = exercise === 'spell' || exercise === 'translate' || exercise === 'own';

  return (
    <>
      <Card color={exerciseColor[exercise]} style={{ padding: Spacing.xl, minHeight: 220 }}>
        <View style={styles.tag}>
          <AText style={[styles.tagText, { color: exerciseFg[exercise] }]}>{EXERCISE_TITLE[exercise]}</AText>
        </View>

        {exercise === 'learn' || exercise === 'recall' || exercise === 'own' ? (
          <Row style={{ justifyContent: 'space-between', marginTop: Spacing.md }}>
            <IconButton variant="dark" icon="volume-2" label="اسمع" onPress={() => speak(word.word)} />
            <EText style={[styles.word, { color: exerciseFg[exercise] }]}>{word.word}</EText>
          </Row>
        ) : null}

        {exercise === 'spell' ? (
          <>
            <AText style={[styles.prompt, { color: exerciseFg[exercise] }]}>{word.translation}</AText>
            <Button small variant="dark" icon="volume-2" title="اسمع الكلمة" onPress={() => speak(word.word, { rate: 0.8 })} style={{ alignSelf: 'flex-end' }} />
          </>
        ) : null}

        {exercise === 'translate' ? (
          <>
            <AText style={[styles.prompt, { color: exerciseFg[exercise] }]}>{word.sentenceAr}</AText>
            <AText style={[styles.hint, { color: exerciseFg[exercise] }]}>
              استخدم كلمة تعني «{word.translation}»
            </AText>
          </>
        ) : null}

        {exercise === 'own' ? (
          <AText style={[styles.hint, { color: exerciseFg[exercise] }]}>{word.translation}</AText>
        ) : null}
      </Card>

      {needsInput ? (
        <TextInput
          value={typed}
          onChangeText={setTyped}
          editable={!revealed}
          placeholder={exercise === 'spell' ? 'Type the word...' : 'Write in English...'}
          placeholderTextColor={Colors.muted}
          autoCapitalize="none"
          autoCorrect={false}
          spellCheck={false}
          multiline={exercise !== 'spell'}
          style={[styles.input, exercise !== 'spell' && { minHeight: 90 }]}
          onSubmitEditing={() => exercise === 'spell' && typed.trim() && setRevealed(true)}
        />
      ) : null}

      {!revealed ? (
        <Button
          title={needsInput ? 'تحقق' : exercise === 'learn' ? 'اعرض المعنى' : 'اعرض الجواب'}
          onPress={() => setRevealed(true)}
          disabled={needsInput && !typed.trim()}
        />
      ) : (
        <>
          {feedback}
          <Card>
            <Row style={{ justifyContent: 'space-between' }}>
              <IconButton variant="secondary" icon="volume-2" label="اسمع" onPress={() => speak(word.word)} />
              <EText style={styles.backWord}>{word.word}</EText>
            </Row>
            <AText style={styles.backTr}>{word.translation}</AText>
            {word.sentence.trim() ? (
              <SentenceBox en={word.sentence} ar={word.sentenceAr} label="الجملة اللي لقيتها فيها" />
            ) : null}
            {examples.map((e) => (
              <SentenceBox key={e.en} en={e.en} ar={e.ar} label="مثال ثاني" />
            ))}
          </Card>
          <GradeButtons word={word} suggested={suggested} onGrade={onGrade} />
        </>
      )}
      {!revealed ? (
        <Button variant="ghost" small title="ما أعرفها" onPress={() => setRevealed(true)} />
      ) : null}
    </>
  );
}

function AICheck({ word, sentence }: { word: SavedWord; sentence: string }) {
  const [res, setRes] = useState<SentenceCheck | null>(null);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    checkSentence(word.word, word.translation, sentence)
      .then((r) => !cancelled && setRes(r))
      .catch((e) => !cancelled && setErr(e instanceof AIError ? e.message : 'ما قدرنا نصحح الجملة.'));
    return () => {
      cancelled = true;
    };
  }, [word, sentence]);
  if (err) return <AText style={{ color: Palette.coral }}>{err}</AText>;
  if (!res) return <AText style={styles.mutedSmall}>Claude يراجع جملتك…</AText>;
  const good = res.correct && res.uses_word_correctly;
  return (
    <View style={{ gap: 4 }}>
      <AText style={{ color: good ? Palette.lime : Palette.yellow, fontWeight: '600' }}>
        {good ? 'جملتك صحيحة' : 'تصحيح:'}
      </AText>
      {!good ? <EText style={{ color: Palette.lime }}>{res.corrected}</EText> : null}
      <AText style={styles.mutedSmall}>{res.explanation_ar}</AText>
    </View>
  );
}

function SentenceBox({ en, ar, label }: { en: string; ar?: string; label: string }) {
  return (
    <View style={styles.sentenceBox}>
      <AText style={styles.mutedSmall}>{label}</AText>
      <Row style={{ justifyContent: 'space-between', flexWrap: 'nowrap', alignItems: 'flex-start' }}>
        <IconButton variant="secondary" icon="volume-2" label="اسمع" onPress={() => speak(en, { rate: 0.85 })} />
        <EText style={styles.sentence}>{en}</EText>
      </Row>
      {ar ? <AText style={styles.sentenceAr}>{ar}</AText> : null}
    </View>
  );
}

function DiffLine({ parts, joiner }: { parts: DiffPart[]; joiner: string }) {
  return (
    <FontText style={styles.diffLine}>
      {parts.map((p, i) => (
        <FontText key={i} style={p.kind === 'ok' ? styles.diffOk : p.kind === 'missing' ? styles.diffMissing : styles.diffWrong}>
          {p.text}
          {joiner && i < parts.length - 1 ? joiner : ''}
        </FontText>
      ))}
    </FontText>
  );
}

const GRADES: { grade: Grade; label: string; color: string; fg: string }[] = [
  { grade: Rating.Again, label: 'نسيت', color: Palette.coral, fg: Palette.ink },
  { grade: Rating.Hard, label: 'صعب', color: Palette.orange, fg: Palette.ink },
  { grade: Rating.Good, label: 'تمام', color: Palette.lime, fg: Palette.ink },
  { grade: Rating.Easy, label: 'سهل', color: Palette.sky, fg: Palette.ink },
];

function GradeButtons({ word, suggested, onGrade }: { word: SavedWord; suggested: Grade | null; onGrade: (g: Grade) => void }) {
  const p = useMemo(() => preview(word.card), [word.card]);
  return (
    <View style={{ gap: Spacing.sm }}>
      <AText style={styles.mutedSmall}>كيف كانت؟{suggested ? ' (المقترح عليه إطار)' : ''}</AText>
      <Row style={{ flexWrap: 'nowrap' }}>
        {GRADES.map((g) => (
          <View key={g.grade} style={{ flex: 1 }}>
            <Button
              variant="accent"
              title={g.label}
              onPress={() => onGrade(g.grade)}
              style={[
                { backgroundColor: g.color, borderColor: suggested === g.grade ? Palette.white : g.color, paddingHorizontal: 4 },
                suggested === g.grade && { borderWidth: 3 },
              ]}
              small
            />
            <AText style={styles.interval}>{formatInterval(p[g.grade])}</AText>
          </View>
        ))}
      </Row>
    </View>
  );
}

const exerciseColor: Record<Exercise, string> = {
  learn: Palette.purple,
  recall: Palette.yellow,
  spell: Palette.lime,
  translate: Palette.coral,
  own: Palette.orange,
};
const exerciseFg: Record<Exercise, string> = {
  learn: Palette.white,
  recall: Palette.ink,
  spell: Palette.ink,
  translate: Palette.ink,
  own: Palette.ink,
};

const styles = StyleSheet.create({
  h1: { fontSize: 26, fontWeight: '600' },
  muted: { color: Colors.muted, fontSize: 14 },
  mutedSmall: { color: Colors.muted, fontSize: 13 },
  tag: { alignSelf: 'flex-end', backgroundColor: 'rgba(0,0,0,0.18)', borderRadius: Radius.pill, paddingHorizontal: 12, paddingVertical: 3 },
  tagText: { fontSize: 13, fontWeight: '700', color: Palette.ink },
  word: { fontSize: 40, lineHeight: 50, fontWeight: '700' },
  prompt: { fontSize: 24, lineHeight: 38, fontWeight: '600', marginTop: Spacing.md },
  hint: { fontSize: 15, opacity: 0.8 },
  input: {
    backgroundColor: Palette.surface,
    color: Colors.text,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Palette.line,
    padding: Spacing.lg,
    fontSize: 20,
    textAlign: 'left',
    writingDirection: 'ltr',
  },
  feedback: { backgroundColor: Palette.surface, borderRadius: Radius.md, padding: Spacing.lg, gap: Spacing.sm },
  fbTitle: { fontSize: 17, fontWeight: '600' },
  diffLine: { fontSize: 22, lineHeight: 34, textAlign: 'left', writingDirection: 'ltr', color: Colors.text },
  diffOk: { color: Palette.lime },
  diffMissing: { color: Palette.ink, backgroundColor: Palette.coral, fontWeight: '600' },
  diffWrong: { color: Palette.coral, textDecorationLine: 'line-through' },
  backWord: { fontSize: 28, fontWeight: '700' },
  backTr: { fontSize: 20, fontWeight: '700', color: Palette.yellow },
  sentenceBox: { backgroundColor: Palette.surface2, borderRadius: Radius.md, padding: Spacing.md, gap: 4 },
  sentence: { fontSize: 16, lineHeight: 26, flex: 1 },
  sentenceAr: { fontSize: 15, color: Colors.muted },
  interval: { fontSize: 11, color: Colors.muted, textAlign: 'center', marginTop: 2 },
});
