import { Link, router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AText, Button, Chip, EText, Heading, LevelBadge, Row, Screen } from '@/components/ui';
import { CATEGORIES, READING_TEXTS } from '@/content/reading-texts';
import { Colors, LevelColors, Palette, Radius, Spacing } from '@/constants/theme';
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
    <Screen withNav>
      <Row style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <Heading sub={userLevel ? `مستواك ${userLevel}` : 'نصوص حسب المستوى'}>القراءة</Heading>
        <Row style={{ gap: Spacing.sm }}>
          <Button small variant="secondary" title="VOA" onPress={() => router.push('/reading/voa')} />
          <Button small title="+ الصق نصك" onPress={() => router.push('/reading/paste')} />
        </Row>
      </Row>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        <Chip label="الكل" selected={level === 'all'} onPress={() => setLevel('all')} />
        {LEVELS.map((l) => (
          <Chip key={l} label={l === userLevel ? `${l} ★` : l} selected={level === l} onPress={() => setLevel(l)} />
        ))}
      </ScrollView>

      {texts.length === 0 ? (
        <AText style={styles.muted}>ما فيه نصوص لهذا المستوى بعد. جرّب مستوى ثاني أو الصق نصك.</AText>
      ) : null}

      {texts.map((t) => {
        const c = t.category === 'mine' || t.category === 'voa' ? { bg: Palette.surface2, fg: Palette.white } : LevelColors[t.level];
        return (
          <Link key={t.id} href={{ pathname: '/reading/[id]', params: { id: t.id } }} asChild>
            <Pressable>
              <View style={[styles.item, { backgroundColor: c.bg }]}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <View style={styles.pill}>
                    <AText style={[styles.pillText, { color: c.fg }]}>{CATEGORIES[t.category] ?? t.category}</AText>
                  </View>
                  <LevelBadge level={t.level} inverted />
                </Row>
                <AText style={[styles.titleAr, { color: c.fg }]}>{t.titleAr}</AText>
                <EText style={[styles.titleEn, { color: c.fg }]}>{t.title}</EText>
                <View style={styles.footer}>
                  <AText style={styles.footerText}>{t.paragraphs.reduce((n, p) => n + p.length, 0)} جمل</AText>
                  <AText style={styles.footerCta}>اقرأ ←</AText>
                </View>
              </View>
            </Pressable>
          </Link>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  muted: { color: Colors.muted, fontSize: 14 },
  chips: { flexDirection: 'row-reverse', gap: Spacing.sm, paddingVertical: 2, flexGrow: 1 },
  item: { borderRadius: Radius.lg, padding: Spacing.lg, gap: 2 },
  pill: {
    backgroundColor: 'rgba(0,0,0,0.14)',
    borderRadius: Radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 2,
  },
  pillText: { fontSize: 12, color: Palette.ink, fontWeight: '600' },
  titleAr: { fontSize: 22, fontWeight: '800', marginTop: Spacing.sm },
  titleEn: { fontSize: 15, opacity: 0.8 },
  footer: {
    marginTop: Spacing.md,
    backgroundColor: Palette.white,
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerText: { color: Palette.ink, fontSize: 13 },
  footerCta: { color: Palette.ink, fontWeight: '800', fontSize: 14 },
});
