import { Link } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AText, Button, Chip, EText, LevelBadge, Row, Screen } from '@/components/ui';
import { CATEGORIES, READING_TEXTS } from '@/content/reading-texts';
import { Colors, Spacing } from '@/constants/theme';
import { LEVELS, type Level } from '@/lib/placement';
import { useAppState } from '@/lib/store';

export default function ReadingList() {
  const userLevel = useAppState((s) => s.level);
  const myTexts = useAppState((s) => s.myTexts);
  const [level, setLevel] = useState<Level | 'all'>(userLevel ?? 'all');

  const texts = useMemo(() => {
    const all = [...myTexts, ...READING_TEXTS];
    return level === 'all' ? all : all.filter((t) => t.level === level);
  }, [level, myTexts]);

  return (
    <Screen>
      <Link href="/reading/paste" asChild>
        <Button variant="secondary" title="📋 الصق نصك (أي مقال أو نص من النت)" />
      </Link>

      <Row>
        <Chip label="الكل" selected={level === 'all'} onPress={() => setLevel('all')} />
        {LEVELS.map((l) => (
          <Chip key={l} label={l === userLevel ? `${l} ★` : l} selected={level === l} onPress={() => setLevel(l)} />
        ))}
      </Row>

      {texts.length === 0 ? (
        <AText style={styles.muted}>ما فيه نصوص لهذا المستوى بعد. جرّب مستوى ثاني أو الصق نصك.</AText>
      ) : null}

      {texts.map((t) => (
        <Link key={t.id} href={{ pathname: '/reading/[id]', params: { id: t.id } }} asChild>
          <Pressable style={styles.item}>
            <Row style={{ justifyContent: 'space-between' }}>
              <AText style={styles.titleAr}>{t.titleAr}</AText>
              <LevelBadge level={t.level} />
            </Row>
            <EText style={styles.titleEn}>{t.title}</EText>
            <AText style={styles.muted}>{CATEGORIES[t.category] ?? t.category}</AText>
          </Pressable>
        </Link>
      ))}
      <View style={{ height: Spacing.xl }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  muted: { color: Colors.muted, fontSize: 14 },
  item: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.lg,
    gap: 2,
  },
  titleAr: { fontSize: 18, fontWeight: '700' },
  titleEn: { fontSize: 15, color: Colors.muted },
});
