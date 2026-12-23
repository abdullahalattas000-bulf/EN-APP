import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { AText, Button, Screen } from '@/components/ui';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { addMyText, newId } from '@/lib/store';
import { splitSentences } from '@/lib/text';
import { fetchVoaArticle, isVoaUrl, VoaError } from '@/lib/voa';

const VOA_HOME = 'https://learningenglish.voanews.com/';

export default function ImportVoa() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async () => {
    setLoading(true);
    setError(null);
    try {
      const a = await fetchVoaArticle(url);
      const id = `voa-${newId()}`;
      addMyText({
        id,
        title: a.title,
        titleAr: a.title,
        level: a.level,
        category: 'voa',
        paragraphs: a.paragraphs.map((p) =>
          splitSentences(p).map((en) => ({ en })),
        ),
        glossary: {},
        source: a.url,
        audioUrl: a.audioUrl,
      });
      router.replace({ pathname: '/reading/[id]', params: { id } });
    } catch (e) {
      setError(e instanceof VoaError ? e.message : 'صار خطأ أثناء الاستيراد.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <View style={styles.hero}>
        <AText style={styles.heroTitle}>مقالات VOA Learning English</AText>
        <AText style={styles.heroText}>
          أخبار وقصص مكتوبة لمتعلمي الإنقليزي، ومعها تسجيل صوتي. افتح الموقع،
          اختر مقال، انسخ رابطه والصقه هنا.
        </AText>
        <Button
          small
          variant="secondary"
          icon="external-link"
          title="افتح موقع VOA"
          onPress={() => WebBrowser.openBrowserAsync(VOA_HOME)}
        />
      </View>
      <TextInput
        value={url}
        onChangeText={setUrl}
        placeholder="https://learningenglish.voanews.com/a/..."
        autoCapitalize="none"
       placeholderTextColor={Colors.muted}
       style={styles.input}
      />
      {url && !isVoaUrl(url) ? (
        <AText style={styles.error}>الرابط لازم يكون من voanews.com</AText>
      ) : null}
      {error ? (
        <View style={{ gap: Spacing.sm }}>
          <AText style={styles.error}>{error}</AText>
          <Button small variant="secondary" icon="clipboard-paste" title="روح لـ «الصق نصك»" onPress={() => router.push('/reading/paste')} style={{ alignSelf: 'flex-end' }} />
        </View>
      ) : null}
      <Button
        title="استورد المقال"
        onPress={run}
        loading={loading}
        disabled={!isVoaUrl(url)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    gap: Spacing.sm,
  },
  heroTitle: { fontSize: 20, fontWeight: '600' },
  heroText: { color: Colors.body, fontSize: 15 },
  input: {
    backgroundColor: Colors.card,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: Spacing.md,
    fontSize: 16,
    textAlign: 'left',
    writingDirection: 'ltr',
  },
  error: { color: Palette.coral, fontSize: 14 },
});
