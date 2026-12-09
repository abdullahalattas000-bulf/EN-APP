import { Link } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AText, Chip, EText, LevelBadge, Row, Screen } from '@/components/ui';
import { LISTENING } from '@/content/listening';
import { CATEGORIES } from '@/content/reading-texts';
import { Colors, LevelColors, Palette, Radius, Spacing } from '@/constants/theme';
import { LEVELS, type Level } from '@/lib/placement';
import { useAppState } from '@/lib/store';

export default function ListeningList() {
  const userLevel = useAppState((s) => s.level);
  const [level, setLevel] = useState<Level | 'all'>(userLevel ?? 'all');
  const items = useMemo(() => (level === 'all' ? LISTENING : LISTENING.filter((t) => t.level === level)), [level]);

  return (
    <Screen>
      <AText style={styles.muted}>
        اسمع المحادثة والكلمة اللي تنقال تتظلل. اضغط أي كلمة تترجمها، أو أي سطر تعيده. وبعدها جاوب أسئلة الفهم.
      </AText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        <Chip label="الكل" selected={level === 'all'} onPress={() => setLevel('all')} />
        {LEVELS.map((l) => (
          <Chip key={l} label={l === userLevel ? `${l} ★` : l} selected={level === l} onPress={() => setLevel(l)} />
        ))}
      </ScrollView>
      <AText style={styles.muted}>{items.length} مقطع</AText>
      {items.map((t) => {
        const c = LevelColors[t.level];
        return (
          <Link key={t.id} href={{ pathname: '/listening/[id]', params: { id: t.id } }} asChild>
            <Pressable>
              <View style={[styles.item, { backgroundColor: c.bg }]}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <View style={styles.pill}>
                    <AText style={[styles.pillText, { color: c.fg }]}>
                      {t.kind === 'dialogue' ? '💬 محادثة' : '🎙️ مقطع'} · {CATEGORIES[t.category] ?? t.category}
                    </AText>
                  </View>
                  <LevelBadge level={t.level} inverted />
                </Row>
                <AText style={[styles.titleAr, { color: c.fg }]}>{t.titleAr}</AText>
                <EText style={[styles.titleEn, { color: c.fg }]}>{t.title}</EText>
                <View style={styles.footer}>
                  <AText style={styles.footerText}>{t.questions.length} أسئلة فهم</AText>
                  <AText style={styles.footerCta}>▶ اسمع</AText>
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
  pill: { backgroundColor: 'rgba(0,0,0,0.14)', borderRadius: Radius.pill, paddingHorizontal: 12, paddingVertical: 2 },
  pillText: { fontSize: 12, fontWeight: '600' },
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
