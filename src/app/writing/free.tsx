import { router } from 'expo-router';
import { useMemo, useRef, useState } from 'react';
import { ScrollView, StyleSheet, TextInput, View, type ScrollViewInstance } from 'react-native';

import { AText, Button, Card, Chip, EText, LevelBadge, Row, Screen, FontText } from '@/components/ui';
import { WRITING_PROMPTS, type WritingPrompt } from '@/content/writing-prompts';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { AIError, hasApiKey, reviewWriting, type IssueType, type WritingReview } from '@/lib/ai';
import { LEVELS, type Level } from '@/lib/placement';
import { speak } from '@/lib/speech';
import { saveWriting, useAppState } from '@/lib/store';

const ISSUE: Record<IssueType, { label: string; color: string }> = {
  spelling: { label: 'إملاء', color: Palette.coral },
  grammar: { label: 'قواعد', color: Palette.orange },
  word_choice: { label: 'اختيار كلمة', color: Palette.yellow },
  structure: { label: 'بناء الجملة', color: Palette.purple },
  punctuation: { label: 'ترقيم', color: Palette.lime },
};

const countWords = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;

export default function FreeWriting() {
  const userLevel = useAppState((s) => s.level) ?? 'B1';
  const [level, setLevel] = useState<Level>(userLevel);
  const [prompt, setPrompt] = useState<WritingPrompt | null>(null);
  const [ownTopic, setOwnTopic] = useState('');
  const [topicDraft, setTopicDraft] = useState('');
  const [text, setText] = useState('');
  const [review, setReview] = useState<WritingReview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<ScrollViewInstance>(null);

  const prompts = WRITING_PROMPTS.filter((p) => p.level === level);
  const topic = prompt ? prompt.topic : ownTopic.trim();
  const n = countWords(text);

  const submit = async () => {
    setError(null);
    setLoading(true);
    try {
      const r = await reviewWriting(text, topic || 'Free writing', level);
      setReview(r);
      saveWriting({ prompt: topic, text, review: r, score: r.score });
    } catch (e) {
      setError(e instanceof AIError ? e.message : 'صار خطأ في التصحيح.');
    } finally {
      setLoading(false);
    }
  };

  // Step 1: choose a topic
  if (!prompt && !ownTopic.trim() && !text) {
    return (
      <Screen>
        <AText style={styles.h2}>اختر موضوع</AText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {LEVELS.map((l) => (
            <Chip key={l} label={l === userLevel ? `${l} ★` : l} selected={l === level} onPress={() => setLevel(l)} />
          ))}
        </ScrollView>
        {prompts.length === 0 ? (
          <AText style={styles.muted}>ما فيه مواضيع لهذا المستوى بعد. اكتب موضوع من عندك تحت.</AText>
        ) : null}
        {prompts.map((p) => (
          <Card key={p.id} color={Palette.surface2}>
            <Row style={{ justifyContent: 'space-between' }}>
              <AText style={styles.topicAr}>{p.topicAr}</AText>
              <LevelBadge level={p.level} />
            </Row>
            <EText style={styles.topicEn}>{p.topic}</EText>
            <AText style={styles.muted}>
              {p.words[0]}–{p.words[1]} كلمة
            </AText>
            <Button small title="اكتب عن هذا ←" onPress={() => setPrompt(p)} style={{ alignSelf: 'flex-end' }} />
          </Card>
        ))}
        <AText style={styles.h2}>أو موضوع من عندك</AText>
        <Row style={{ flexWrap: 'nowrap' }}>
          <TextInput
            value={topicDraft}
            onChangeText={setTopicDraft}
            placeholder="My favourite food..."
            placeholderTextColor={Colors.muted}
            style={[styles.input, { flex: 1 }]}
            onSubmitEditing={() => setOwnTopic(topicDraft)}
            returnKeyType="go"
          />
          <Button small title="ابدأ" onPress={() => setOwnTopic(topicDraft)} disabled={!topicDraft.trim()} />
        </Row>
      </Screen>
    );
  }

  return (
    <Screen key="editor" scrollRef={scrollRef}>
      <Card color={Palette.coral}>
        <AText style={[styles.topicAr, { color: Palette.ink }]}>{prompt?.topicAr ?? 'موضوعك'}</AText>
        <EText style={[styles.topicEn, { color: Palette.ink }]}>{topic}</EText>
        {prompt ? (
          <>
            <AText style={{ color: Palette.ink, fontSize: 13 }}>كلمات تساعدك (اختياري، اضغط تسمعها):</AText>
            <Row>
              {prompt.helpers.map((h) => (
                <Button key={h.word} small variant="dark" title={`${h.word} · ${h.ar}`} onPress={() => speak(h.word)} />
              ))}
            </Row>
          </>
        ) : null}
      </Card>

      <TextInput
        value={text}
        onChangeText={(t) => {
          setText(t);
          if (review) setReview(null);
        }}
        multiline
        placeholder="Start writing here..."
        placeholderTextColor={Colors.muted}
        style={[styles.input, styles.editor]}
        textAlignVertical="top"
      />
      <Row style={{ justifyContent: 'space-between' }}>
        <AText style={styles.muted}>
          {n} كلمة
          {prompt ? ` · المطلوب ${prompt.words[0]}–${prompt.words[1]}` : ''}
        </AText>
        <Button
          small
          variant="ghost"
          title="غيّر الموضوع"
          onPress={() => {
            setPrompt(null);
            setOwnTopic('');
            setTopicDraft('');
            setText('');
            setReview(null);
          }}
        />
      </Row>

      {hasApiKey() ? (
        <Button title="✨ صحّح لي" onPress={submit} loading={loading} disabled={n < 5} />
      ) : (
        <Button variant="secondary" title="⚙️ أضف مفتاح Claude عشان يصحح" onPress={() => router.push('/settings')} />
      )}
      {error ? <AText style={{ color: Palette.coral }}>{error}</AText> : null}

      {review ? (
        <View
          onLayout={(e) => {
            const y = e.nativeEvent.layout.y - Spacing.lg;
            setTimeout(() => scrollRef.current?.scrollTo({ y, animated: true }), 150);
          }}>
          <ReviewView text={text} review={review} />
        </View>
      ) : null}
    </Screen>
  );
}

function ReviewView({ text, review }: { text: string; review: WritingReview }) {
  // Highlight each issue's "original" text inside the learner's writing.
  const parts = useMemo(
    () =>
      highlight(
        text,
        review.issues.map((i) => i.original),
      ),
    [text, review],
  );
  return (
    <>
      <Card color={Palette.purple} style={{ alignItems: 'center' }}>
        <EText style={styles.score}>{review.score}</EText>
        <AText style={{ color: '#E4DBFF' }}>من 100 · كتابتك تبين مستوى {review.level_estimate}</AText>
        <AText style={{ color: Palette.white, textAlign: 'center' }}>{review.overall_ar}</AText>
      </Card>

      <Card>
        <AText style={styles.h2}>نصك مع الأخطاء</AText>
        <FontText script="en" style={styles.marked}>
          {parts.map((p, i) =>
            p.issue >= 0 ? (
              <FontText script="en"
                key={i}
                style={{
                  backgroundColor: ISSUE[review.issues[p.issue].type].color,
                  color: Palette.ink,
                }}>
                {p.text}
              </FontText>
            ) : (
              <FontText script="en" key={i}>{p.text}</FontText>
            ),
          )}
        </FontText>
      </Card>

      {review.issues.length ? (
        <Card>
          <AText style={styles.h2}>التصحيحات ({review.issues.length})</AText>
          {review.issues.map((iss, i) => (
            <View key={i} style={styles.issue}>
              <Row>
                <View style={[styles.tag, { backgroundColor: ISSUE[iss.type].color }]}>
                  <AText style={styles.tagText}>{ISSUE[iss.type].label}</AText>
                </View>
              </Row>
              <EText style={styles.issueLine}>
                <FontText script="en" style={styles.strike}>{iss.original}</FontText>
                {'  →  '}
                <FontText script="en" style={styles.fixed}>{iss.correction}</FontText>
              </EText>
              <AText style={styles.explain}>{iss.explanation_ar}</AText>
            </View>
          ))}
        </Card>
      ) : (
        <AText style={{ color: Palette.lime }}>ما فيه أخطاء واضحة. ممتاز! 🎉</AText>
      )}

      {review.missing_ar.length ? (
        <Card color={Palette.yellow}>
          <AText style={[styles.h2, { color: Palette.ink }]}>أشياء نسيتها أو ما سويتها</AText>
          {review.missing_ar.map((m, i) => (
            <AText key={i} style={{ color: Palette.ink }}>
              • {m}
            </AText>
          ))}
        </Card>
      ) : null}

      <Card color={Palette.lime}>
        <Row style={{ justifyContent: 'space-between' }}>
          <AText style={[styles.h2, { color: Palette.ink }]}>أفضل لو كتبتها كذا</AText>
          <Button small variant="dark" title="🔊" onPress={() => speak(review.better_version, { rate: 0.9 })} />
        </Row>
        <EText style={{ color: Palette.ink, fontSize: 16, lineHeight: 26 }}>{review.better_version}</EText>
      </Card>

      {review.tips_ar.length ? (
        <Card>
          <AText style={styles.h2}>نصايح</AText>
          {review.tips_ar.map((t, i) => (
            <AText key={i} style={styles.explain}>
              • {t}
            </AText>
          ))}
        </Card>
      ) : null}
    </>
  );
}

/** Split text into parts, marking the first occurrence of each issue snippet (in order). */
function highlight(text: string, snippets: string[]): { text: string; issue: number }[] {
  const ranges: { start: number; end: number; issue: number }[] = [];
  snippets.forEach((s, i) => {
    if (!s) return;
    let from = 0;
    while (from < text.length) {
      const at = text.indexOf(s, from);
      if (at < 0) return;
      const overlaps = ranges.some((r) => at < r.end && at + s.length > r.start);
      if (!overlaps) {
        ranges.push({ start: at, end: at + s.length, issue: i });
        return;
      }
      from = at + 1;
    }
  });
  ranges.sort((a, b) => a.start - b.start);
  const out: { text: string; issue: number }[] = [];
  let pos = 0;
  for (const r of ranges) {
    if (r.start > pos) out.push({ text: text.slice(pos, r.start), issue: -1 });
    out.push({ text: text.slice(r.start, r.end), issue: r.issue });
    pos = r.end;
  }
  if (pos < text.length) out.push({ text: text.slice(pos), issue: -1 });
  return out;
}

const styles = StyleSheet.create({
  h2: { fontSize: 18, fontWeight: '800' },
  muted: { color: Colors.muted, fontSize: 14 },
  chips: {
    flexDirection: 'row-reverse',
    gap: Spacing.sm,
    paddingVertical: 2,
    flexGrow: 1,
  },
  topicAr: { fontSize: 18, fontWeight: '800', flex: 1 },
  topicEn: { fontSize: 15, opacity: 0.85 },
  input: {
    backgroundColor: Palette.surface,
    color: Colors.text,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Palette.line,
    padding: Spacing.lg,
    fontSize: 17,
    textAlign: 'left',
    writingDirection: 'ltr',
  },
  editor: { minHeight: 220, lineHeight: 28 },
  score: {
    fontSize: 56,
    lineHeight: 64,
    fontWeight: '900',
    color: Palette.white,
    textAlign: 'center',
  },
  marked: {
    fontSize: 17,
    lineHeight: 30,
    color: Colors.text,
    textAlign: 'left',
    writingDirection: 'ltr',
  },
  issue: {
    backgroundColor: Palette.surface2,
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: 4,
  },
  tag: { borderRadius: Radius.pill, paddingHorizontal: 10, paddingVertical: 1 },
  tagText: { fontSize: 12, fontWeight: '800', color: Palette.ink },
  issueLine: { fontSize: 16 },
  strike: { color: Palette.coral, textDecorationLine: 'line-through' },
  fixed: { color: Palette.lime, fontWeight: '700' },
  explain: { fontSize: 14, color: Colors.muted },
});
