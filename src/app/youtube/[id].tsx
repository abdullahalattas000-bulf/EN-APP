import { Stack, useLocalSearchParams } from 'expo-router';
import { useCallback, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import {
  InteractiveText,
  type WordSelection,
} from '@/components/interactive-text';
import { AText, Button, Card, Chip, EText, Row, Screen, NotFound } from '@/components/ui';
import { useTranslation, WordSheet } from '@/components/word-sheet';
import { YouTubePlayer } from '@/components/youtube-player';
import type { YouTubePlayerHandle } from '@/components/youtube-player.types';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { deleteVideo, useAppState } from '@/lib/store';
import { normalizeWord } from '@/lib/text';
import { cueAt, formatTime } from '@/lib/youtube';
import { goBack } from '@/lib/nav';

export default function VideoStudy() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const video = useAppState((s) => (s.videos ?? []).find((v) => v.id === id));
  const words = useAppState((s) => s.words);
  const savedWords = useMemo(
    () => new Set(words.map((w) => normalizeWord(w.word))),
    [words],
  );

  const player = useRef<YouTubePlayerHandle>(null);
  const [current, setCurrent] = useState(-1);
  const [loop, setLoop] = useState(false);
  const [rate, setRate] = useState(1);
  const [showAr, setShowAr] = useState(false);
  const [showList, setShowList] = useState(true);
  const [selection, setSelection] = useState<WordSelection | null>(null);
  const loopRef = useRef({ loop, current });
  loopRef.current = { loop, current };

  const cues = useMemo(() => video?.cues ?? [], [video]);
  const onTime = useCallback(
    (t: number) => {
      const { loop, current } = loopRef.current;
      const next = cues[current + 1];
      if (loop && current >= 0 && next && t >= next.start - 0.05) {
        player.current?.seekTo(cues[current].start);
        return;
      }
      const i = cueAt(cues, t);
      setCurrent((c) => (c === i ? c : i));
    },
    [cues],
  );

  const line = current >= 0 ? cues[current] : null;
  const lineAr = useTranslation(
    line?.text ?? '',
    'sentence',
    showAr && !!line,
    {},
  );

  if (!video) {
    return <NotFound message="ما لقينا الفيديو." listHref="/youtube" listTitle="كل الفيديوهات" />;
  }

  const go = (i: number) => {
    if (i < 0 || i >= cues.length) return;
    setCurrent(i);
    player.current?.seekTo(cues[i].start);
  };

  return (
    <>
      <Stack.Screen options={{ title: 'يوتيوب' }} />
      <Screen>
        <YouTubePlayer ref={player} videoId={video.videoId} onTime={onTime} />
        <EText style={styles.title}>{video.title}</EText>

        {cues.length ? (
          <>
            <View style={styles.subtitle}>
              {line ? (
                <InteractiveText
                  paragraphs={[[{ en: line.text }]]}
                  savedWords={savedWords}
                  selection={
                    selection && selection.paragraph === current
                      ? { ...selection, paragraph: 0 }
                      : null
                  }
                  onWordPress={(sel) =>
                    setSelection({ ...sel, paragraph: current })
                  }
                  spoken={{ paragraph: 0, sentence: 0, charIndex: -1 }}
                  fontSize={20}
                />
              ) : (
                <AText style={styles.muted}>
                  شغّل الفيديو وتطلع الجملة هنا. اضغط أي كلمة تترجمها.
                </AText>
              )}
              {showAr && line ? (
                <AText style={styles.ar}>
                  {lineAr.loading
                    ? '...'
                    : (lineAr.value ?? lineAr.error ?? '')}
                </AText>
              ) : null}
            </View>

            <Row style={styles.controls}>
              <Button
                small
                variant="secondary"
                icon="skip-forward"
                title="السابق"
                onPress={() => go(current - 1)}
              />
              <Button
                small
                variant="secondary"
                icon="rotate-ccw"
                title="أعد"
                onPress={() => go(Math.max(current, 0))}
              />
              <Button
                small
                variant="secondary"
                icon="skip-back"
                title="التالي"
                onPress={() => go(current + 1)}
              />
            </Row>
            <Row style={styles.controls}>
              <Chip
                icon="repeat"
                label="كرر الجملة"
                selected={loop}
                onPress={() => setLoop((l) => !l)}
                selectedColor={Palette.lime}
              />
              <Chip
                label="ترجمة"
                selected={showAr}
                onPress={() => setShowAr((s) => !s)}
                selectedColor={Palette.yellow}
              />
              {[0.75, 1].map((r) => (
                <Chip
                  key={r}
                  label={`${r}x`}
                  selected={rate === r}
                  onPress={() => {
                    setRate(r);
                    player.current?.setRate(r);
                  }}
                />
              ))}
            </Row>

            <Pressable onPress={() => setShowList((s) => !s)}>
              <AText style={[styles.section, { color: Palette.lavender }]}>
                {showList ? 'أخفِ' : 'اعرض'} النص كامل ({cues.length} سطر)
              </AText>
            </Pressable>
            {showList ? (
              <Card style={{ gap: 2, padding: Spacing.sm }}>
                {cues.map((c, i) => (
                  <Pressable
                    key={i}
                    onPress={() => go(i)}
                    style={[styles.cue, i === current && styles.cueActive]}
                  >
                    <EText
                      style={[
                        styles.time,
                        i === current && { color: Palette.ink },
                      ]}
                    >
                      {formatTime(c.start)}
                    </EText>
                    <EText
                      style={[
                        styles.cueText,
                        i === current && { color: Palette.ink },
                      ]}
                    >
                      {c.text}
                    </EText>
                  </Pressable>
                ))}
              </Card>
            ) : null}
          </>
        ) : (
          <AText style={styles.muted}>
            ما أضفت نص لهذا الفيديو. احذفه وأضفه مرة ثانية مع النص عشان تشتغل
            الترجمة المتزامنة.
          </AText>
        )}

        <Button
          variant="danger"
          small
          title="حذف الفيديو"
          onPress={() => {
            deleteVideo(video.id);
            goBack('/youtube');
          }}
        />
      </Screen>

      <WordSheet
        visible={!!selection}
        word={selection?.word ?? ''}
        sentence={selection ? (cues[selection.paragraph]?.text ?? '') : ''}
        sourceId={video.id}
        sourceTitle={video.title}
        onClose={() => setSelection(null)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 17, fontWeight: '700' },
  muted: { color: Colors.muted, fontSize: 14 },
  subtitle: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    minHeight: 90,
    gap: Spacing.sm,
    borderWidth: 2,
    borderColor: Palette.lime,
  },
  ar: { color: Palette.yellow, fontSize: 16 },
  controls: { gap: Spacing.sm, flexWrap: 'wrap', justifyContent: 'center' },
  section: { fontSize: 17, fontWeight: '600' },
  cue: {
    flexDirection: 'row',
    gap: Spacing.md,
    padding: Spacing.sm,
    borderRadius: Radius.md,
  },
  cueActive: { backgroundColor: Palette.lime },
  time: {
    color: Palette.lavender,
    fontWeight: '700',
    fontSize: 13,
    width: 44,
    paddingTop: 2,
  },
  cueText: { flex: 1, fontSize: 15 },
});
