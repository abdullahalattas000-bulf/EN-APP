import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { AText, Button, Card, Chip, EText, LevelBadge, Row, Screen } from '@/components/ui';
import { Colors, LevelColors, Palette, Radius, Spacing } from '@/constants/theme';
import { STATUS_COLOR } from '@/components/vocab-parts';
import { POS_AR, VOCAB_SOURCE, vocabFor } from '@/content/vocab';
import { LEVELS, type Level } from '@/lib/placement';
import { useAppState } from '@/lib/store';
import { levelStats, statusOf, type WordStatus } from '@/lib/vocab';

const PAGE = 60;

const FILTERS: { key: WordStatus | 'all'; label: string }[] = [
  { key: 'all', label: 'الكل' },
  { key: 'new', label: 'جديدة' },
  { key: 'learning', label: 'أتعلمها' },
  { key: 'hard', label: 'صعبة' },
  { key: 'mastered', label: 'حفظتها' },
];

const NO_PROGRESS = {};

export default function LevelWords() {
  const params = useLocalSearchParams<{ level: string }>();
  const level = (LEVELS as readonly string[]).includes(params.level) ? (params.level as Level) : 'A1';
  const words = vocabFor(level);
  const progress = useAppState((s) => s.vocab) ?? NO_PROGRESS;
  const [filter, setFilter] = useState<WordStatus | 'all'>('all');
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(PAGE);

  const stats = useMemo(() => levelStats(words.map((w) => w.id), progress), [words, progress]);
  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return words.filter(
      (w) =>
        (filter === 'all' || statusOf(progress[w.id]) === filter) &&
        (!q || w.word.toLowerCase().includes(q) || (w.ar && w.ar.includes(q))),
    );
  }, [words, progress, filter, query]);

  const c = LevelColors[level];
  const toStudy = stats.due + Math.min(stats.fresh, 10);

  return (
    <Screen>
      <Stack.Screen options={{ title: `كلمات ${level}` }} />
      <Card color={c.bg} style={{ padding: Spacing.xl }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <LevelBadge level={level} inverted />
          <EText style={[styles.big, { color: c.fg }]}>{stats.total.toLocaleString('en')}</EText>
        </Row>
        <AText style={[styles.title, { color: c.fg }]}>كلمات مستوى {level}</AText>
        <AText style={{ color: c.fg, opacity: 0.85 }}>
          {VOCAB_SOURCE[level]} · حفظت {stats.mastered} · صعبة {stats.hard}
        </AText>
        <Button
          variant={c.fg === Palette.white ? 'light' : 'dark'}
          title={stats.due ? `ذاكر (${stats.due} مراجعة + جديدة) ←` : 'ذاكر كلمات جديدة ←'}
          disabled={!toStudy}
          onPress={() => router.push({ pathname: '/words/review', params: { level } })}
          style={{ alignSelf: 'flex-end', marginTop: Spacing.sm }}
        />
      </Card>

      <TextInput
        value={query}
        onChangeText={(t) => {
          setQuery(t);
          setShown(PAGE);
        }}
        placeholder="ابحث عن كلمة / Search"
        placeholderTextColor={Colors.muted}
        autoCapitalize="none"
        autoCorrect={false}
        // English typed in: read left-to-right; empty or Arabic: right-aligned with the placeholder.
        style={[styles.search, /[A-Za-z]/.test(query) && { textAlign: 'left', writingDirection: 'ltr' }]}
      />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {FILTERS.map((f) => (
          <Chip
            key={f.key}
            label={f.label}
            selected={filter === f.key}
            onPress={() => {
              setFilter(f.key);
              setShown(PAGE);
            }}
          />
        ))}
      </ScrollView>

      <AText style={styles.muted}>{list.length.toLocaleString('en')} كلمة</AText>
      <View style={styles.list}>
        {list.slice(0, shown).map((w) => {
          const st = statusOf(progress[w.id]);
          return (
            <Pressable key={w.id} onPress={() => router.push({ pathname: '/words/word', params: { id: w.id } })}>
              <View style={styles.row}>
                <View style={[styles.dot, { backgroundColor: STATUS_COLOR[st] }]} />
                <View style={{ flex: 1 }}>
                  <EText style={styles.word}>{w.word}</EText>
                  <AText style={styles.pos} numberOfLines={1}>
                    {w.pos.map((p) => POS_AR[p] ?? p).join('، ')}
                    {w.ar ? ` · ${w.ar}` : ''}
                  </AText>
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>
      {list.length > shown ? <Button variant="secondary" title="عرض المزيد" onPress={() => setShown((n) => n + PAGE)} /> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  big: { fontSize: 40, lineHeight: 46, fontWeight: '900' },
  title: { fontSize: 22, fontWeight: '800', marginTop: Spacing.sm },
  search: {
    backgroundColor: Colors.card,
    color: Colors.text,
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    fontSize: 16,
    textAlign: 'right',
  },
  chips: { gap: Spacing.sm, flexDirection: 'row-reverse', flexGrow: 1 },
  muted: { color: Colors.muted, fontSize: 14 },
  list: { backgroundColor: Colors.card, borderRadius: Radius.lg, overflow: 'hidden' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  dot: { width: 10, height: 10, borderRadius: 5 },
  word: { fontSize: 18, fontWeight: '700' },
  pos: { color: Colors.muted, fontSize: 14, textAlign: 'left', writingDirection: 'auto' },
});
