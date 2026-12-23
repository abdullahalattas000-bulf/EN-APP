import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';

import { AText, Button, Chip, Row, Screen } from '@/components/ui';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { LEVELS, type Level } from '@/lib/placement';
import { addVideo, newId, useAppState } from '@/lib/store';
import { parseTranscript, youtubeId } from '@/lib/youtube';

export default function AddVideo() {
  const userLevel = useAppState((s) => s.level);
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [transcript, setTranscript] = useState('');
  const [level, setLevel] = useState<Level>(userLevel ?? 'B1');

  const videoId = youtubeId(url);
  const cues = parseTranscript(transcript);

  const save = () => {
    if (!videoId) return;
    const id = `yt-${newId()}`;
    addVideo({
      id,
      videoId,
      title: title.trim() || cues[0]?.text.slice(0, 60) || 'YouTube video',
      level,
      cues,
      addedAt: new Date().toISOString(),
    });
    router.replace({ pathname: '/youtube/[id]', params: { id } });
  };

  return (
    <Screen>
      <AText style={styles.label}>رابط الفيديو</AText>
      <TextInput
        value={url}
        onChangeText={setUrl}
        placeholder="https://www.youtube.com/watch?v=..."
        autoCapitalize="none"
       placeholderTextColor={Colors.muted}
       style={[styles.input, styles.ltr]}
      />
      {url && !videoId ? (
        <AText style={styles.error}>الرابط مو رابط يوتيوب صحيح.</AText>
      ) : null}

      <AText style={styles.label}>العنوان (اختياري)</AText>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Video title"
       placeholderTextColor={Colors.muted}
       style={[styles.input, styles.ltr]}
      />

      <AText style={styles.label}>النص (Transcript)</AText>
      <AText style={styles.muted}>
        من يوتيوب: «...المزيد» ثم «عرض النص»، حدد الكل وانسخ. ويقبل كمان ملفات
        ترجمة SRT و VTT.
      </AText>
      <TextInput
        value={transcript}
        onChangeText={setTranscript}
        placeholder={'0:00\nHello everyone\n0:03\nWelcome back...'}
       placeholderTextColor={Colors.muted}
       style={[styles.input, styles.ltr, { minHeight: 180 }]}
        multiline
        textAlignVertical="top"
      />
      {transcript ? (
        <AText
          style={[
            styles.muted,
            { color: cues.length ? Palette.lime : Palette.coral },
          ]}
        >
          {cues.length
            ? `لقينا ${cues.length} سطر بتوقيتها`
            : 'ما قدرنا نقرأ التوقيت. تأكد إنك نسخت الأرقام مع النص.'}
        </AText>
      ) : null}

      <AText style={styles.label}>مستوى الفيديو تقريبًا</AText>
      <Row>
        {LEVELS.map((l) => (
          <Chip
            key={l}
            label={l}
            selected={l === level}
            onPress={() => setLevel(l)}
          />
        ))}
      </Row>
      <Button
        title={cues.length ? 'احفظ وابدأ' : 'احفظ بدون نص'}
        onPress={save}
        disabled={!videoId}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: { fontWeight: '700', fontSize: 16 },
  muted: { color: Colors.muted, fontSize: 14 },
  error: { color: Palette.coral, fontSize: 14 },
  input: {
    backgroundColor: Colors.card,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: Spacing.md,
    fontSize: 16,
  },
  ltr: { textAlign: 'left', writingDirection: 'ltr' },
});
