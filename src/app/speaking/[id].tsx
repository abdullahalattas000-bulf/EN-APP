import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  type ScrollViewInstance,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/icon';
import {
  InteractiveText,
  type WordSelection,
} from '@/components/interactive-text';
import { AText, Button, EText, Row } from '@/components/ui';
import { WordSheet } from '@/components/word-sheet';
import { SCENARIOS } from '@/content/speaking';
import {
  Colors,
  MaxContentWidth,
  Palette,
  Radius,
  Spacing,
} from '@/constants/theme';
import {
  AIError,
  conversationTurn,
  hasApiKey,
  type ConversationReply,
} from '@/lib/ai';
import { markSpeaking, useAppState } from '@/lib/store';
import { startListening, sttSupported } from '@/lib/stt';
import { normalizeWord } from '@/lib/text';
import { usePlayer } from '@/lib/use-player';
import { goBack } from '@/lib/nav';

type Msg =
  | { role: 'assistant'; text: string; ar: string; suggestions: string[] }
  | {
      role: 'user';
      text: string;
      correction?: ConversationReply['correction'];
    };

export default function Conversation() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const scenario = SCENARIOS.find((s) => s.id === id) ?? SCENARIOS[0];
  const level = useAppState((s) => s.level) ?? 'B1';
  const words = useAppState((s) => s.words);
  const savedWords = useMemo(
    () => new Set(words.map((w) => normalizeWord(w.word))),
    [words],
  );
  const insets = useSafeAreaInsets();

  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [draft, setDraft] = useState('');
  const [listening, setListening] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAr, setShowAr] = useState<Record<number, boolean>>({});
  const [selection, setSelection] = useState<WordSelection | null>(null);
  const stopRef = useRef<(() => void) | null>(null);
  const scroll = useRef<ScrollViewInstance>(null);

  // Assistant replies are spoken with the device voice and highlighted word by word (subtitles).
  const assistantIdx = useMemo(
    () => msgs.flatMap((m, i) => (m.role === 'assistant' ? [i] : [])),
    [msgs],
  );
  const segments = useMemo(
    () => assistantIdx.map((i) => ({ text: msgs[i].text })),
    [assistantIdx, msgs],
  );
  const player = usePlayer(segments, 0.95);
  const { playFrom, stop } = player;

  const ask = useCallback(
    async (history: Msg[]) => {
      setThinking(true);
      setError(null);
      try {
        const r = await conversationTurn(
          scenario.scenario,
          level,
          history.map((m) => ({ role: m.role, text: m.text })),
        );
        setMsgs((prev) => {
          const next = [...prev];
          const last = next[next.length - 1];
          if (last?.role === 'user' && r.correction.needed)
            next[next.length - 1] = { ...last, correction: r.correction };
          next.push({
            role: 'assistant',
            text: r.reply,
            ar: r.reply_ar,
            suggestions: r.suggestions.slice(0, 3),
          });
          return next;
        });
      } catch (e) {
        setError(e instanceof AIError ? e.message : 'صار خطأ. جرّب مرة ثانية.');
      } finally {
        setThinking(false);
      }
    },
    [scenario.scenario, level],
  );

  // Start: Claude opens the conversation.
  useEffect(() => {
    if (hasApiKey()) ask([]);
    return () => stopRef.current?.();
  }, [ask]);

  // Speak each new reply as it arrives.
  const spokenCount = useRef(0);
  useEffect(() => {
    if (segments.length > spokenCount.current) {
      spokenCount.current = segments.length;
      playFrom(segments.length - 1, true);
    }
    setTimeout(() => scroll.current?.scrollToEnd({ animated: true }), 50);
  }, [segments.length, playFrom, msgs.length]);

  const send = (text: string) => {
    const t = text.trim();
    if (!t || thinking) return;
    stop();
    const history: Msg[] = [...msgs, { role: 'user', text: t }];
    setMsgs(history);
    setDraft('');
    ask(history);
  };

  const toggleMic = () => {
    if (listening) {
      stopRef.current?.();
      return;
    }
    stop();
    setError(null);
    setDraft('');
    setListening(true);
    stopRef.current = startListening({
      onPartial: setDraft,
      onFinal: (t) => send(t),
      onError: setError,
      onEnd: () => setListening(false),
    });
  };

  const lastAssistant = [...msgs]
    .reverse()
    .find((m) => m.role === 'assistant') as
    | Extract<Msg, { role: 'assistant' }>
    | undefined;
  const playingMsg = player.playing ? assistantIdx[player.index] : -1;
  const selMsg = selection ? msgs[selection.paragraph] : null;

  return (
    <>
      <Stack.Screen options={{ title: scenario.titleAr }} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={90}
      >
        <ScrollView
          ref={scroll}
          style={{ flex: 1 }}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
        >
          {!hasApiKey() ? (
            <Pressable
              onPress={() => router.push('/settings')}
              style={styles.note}
            >
              <AText style={{ color: Palette.yellow }}>
                أضف مفتاح Claude من الإعدادات عشان تبدأ المحادثة.
              </AText>
            </Pressable>
          ) : null}

          {msgs.map((m, i) =>
            m.role === 'assistant' ? (
              <View key={i} style={[styles.bubble, styles.bot]}>
                <InteractiveText
                  paragraphs={[[{ en: m.text }]]}
                  savedWords={savedWords}
                  selection={
                    selection && selection.paragraph === i
                      ? { ...selection, paragraph: 0 }
                      : null
                  }
                  onWordPress={(sel) => {
                    stop();
                    setSelection({ ...sel, paragraph: i });
                  }}
                  spoken={
                    playingMsg === i
                      ? {
                          paragraph: 0,
                          sentence: 0,
                          charIndex: player.charIndex,
                        }
                      : null
                  }
                  fontSize={18}
                />
                {showAr[i] ? <AText style={styles.ar}>{m.ar}</AText> : null}
                <Row style={{ gap: Spacing.sm }}>
                  <Pressable
                    onPress={() => playFrom(assistantIdx.indexOf(i), true)}
                    style={styles.mini}
                  >
                    <AText style={styles.miniText}>أعد</AText>
                  </Pressable>
                  <Pressable
                    onPress={() => setShowAr((s) => ({ ...s, [i]: !s[i] }))}
                    style={styles.mini}
                  >
                    <AText style={styles.miniText}>
                      {showAr[i] ? 'إخفاء الترجمة' : 'ترجمة'}
                    </AText>
                  </Pressable>
                </Row>
              </View>
            ) : (
              <View key={i} style={{ gap: Spacing.xs }}>
                <View style={[styles.bubble, styles.me]}>
                  <EText style={styles.meText}>{m.text}</EText>
                </View>
                {m.correction?.needed ? (
                  <View style={styles.correction}>
                    <AText style={styles.corrTitle}>الأصح:</AText>
                    <EText style={styles.corrText}>
                      {m.correction.corrected}
                    </EText>
                    <AText style={styles.corrNote}>
                      {m.correction.explanation_ar}
                    </AText>
                  </View>
                ) : null}
              </View>
            ),
          )}
          {thinking ? <AText style={styles.muted}>Claude يكتب…</AText> : null}
          {error ? (
            <AText style={{ color: Palette.coral }}>{error}</AText>
          ) : null}
        </ScrollView>

        <View
          style={[styles.footer, { paddingBottom: insets.bottom + Spacing.md }]}
        >
          {lastAssistant?.suggestions.length && !listening ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: Spacing.sm }}
            >
              <AText style={[styles.muted, { alignSelf: 'center' }]}>
                جرّب تقول:
              </AText>
              {lastAssistant.suggestions.map((s) => (
                <Pressable
                  key={s}
                  onPress={() => setDraft(s)}
                  style={styles.suggestion}
                >
                  <EText style={styles.suggestionText}>{s}</EText>
                </Pressable>
              ))}
            </ScrollView>
          ) : null}
          <Row style={{ gap: Spacing.sm, alignItems: 'flex-end' }}>
            <Pressable
              onPress={toggleMic}
              accessibilityRole="button"
              accessibilityLabel={listening ? 'وقّف التسجيل' : 'تكلم'}
              disabled={!hasApiKey() || thinking}
              style={[
                styles.mic,
                listening && styles.micOn,
                (!hasApiKey() || thinking) && { opacity: 0.4 },
              ]}
            >
              <Icon name={listening ? 'square' : 'mic'} size={24} color={Palette.ink} />
            </Pressable>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              placeholder={
                listening
                  ? 'Listening…'
                  : sttSupported()
                    ? 'اضغط المايك وتكلم، أو اكتب هنا'
                    : 'Type your answer...'
              }
              placeholderTextColor={Colors.muted}
              style={styles.input}
              multiline
              onSubmitEditing={() => send(draft)}
            />
            <Button
              small
              title="أرسل"
              onPress={() => send(draft)}
              disabled={!draft.trim() || thinking || listening}
            />
          </Row>
          {msgs.length > 2 ? (
            <Pressable
              onPress={() => {
                stop();
                markSpeaking(scenario.id);
                goBack('/speaking');
              }}
            >
              <AText style={[styles.muted, { textAlign: 'center' }]}>
                إنهاء المحادثة
              </AText>
            </Pressable>
          ) : null}
        </View>
      </KeyboardAvoidingView>

      <WordSheet
        visible={!!selection}
        word={selection?.word ?? ''}
        sentence={selMsg?.text ?? ''}
        sentenceAr={selMsg?.role === 'assistant' ? selMsg.ar : undefined}
        sourceId={`speaking-${scenario.id}`}
        sourceTitle={scenario.titleAr}
        onClose={() => setSelection(null)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  list: {
    padding: Spacing.lg,
    gap: Spacing.md,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  note: {
    backgroundColor: Palette.surface,
    borderRadius: Radius.md,
    padding: Spacing.lg,
  },
  bubble: {
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    gap: Spacing.sm,
    maxWidth: '88%',
  },
  bot: {
    backgroundColor: Colors.card,
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 6,
  },
  me: {
    backgroundColor: Palette.purple,
    alignSelf: 'flex-end',
    borderBottomRightRadius: 6,
  },
  meText: { color: Palette.white, fontSize: 17 },
  ar: { color: Palette.yellow, fontSize: 15 },
  mini: {
    backgroundColor: Palette.surface2,
    borderRadius: Radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  miniText: { fontSize: 13 },
  correction: {
    alignSelf: 'flex-end',
    maxWidth: '88%',
    backgroundColor: Palette.lime,
    borderRadius: Radius.md,
    padding: Spacing.md,
    gap: 2,
  },
  corrTitle: { color: Palette.ink, fontWeight: '600', fontSize: 14 },
  corrText: { color: Palette.ink, fontSize: 16, fontWeight: '600' },
  corrNote: { color: Palette.ink, fontSize: 13, opacity: 0.8 },
  muted: { color: Colors.muted, fontSize: 14 },
  footer: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.bg,
    padding: Spacing.md,
    gap: Spacing.sm,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  suggestion: {
    backgroundColor: Palette.surface2,
    borderRadius: Radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  suggestionText: { fontSize: 14 },
  mic: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Palette.yellow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micOn: { backgroundColor: Palette.coral },
  input: {
    flex: 1,
    backgroundColor: Colors.card,
    color: Colors.text,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    fontSize: 16,
    minHeight: 48,
    maxHeight: 120,
    textAlign: 'left',
    writingDirection: 'ltr',
  },
});
