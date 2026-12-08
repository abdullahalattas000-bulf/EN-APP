import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AText, EText, LevelBadge, Row, Screen } from '@/components/ui';
import { LISTENING } from '@/content/listening';
import { CATEGORIES } from '@/content/reading-texts';
import { Colors, LevelColors, Palette, Radius, Spacing } from '@/constants/theme';

export default function ListeningList() {
  return (
    <Screen>
      <AText style={styles.muted}>
        اسمع المحادثة والكلمة اللي تنقال تتظلل. اضغط أي كلمة تترجمها، أو أي سطر تعيده. وبعدها جاوب أسئلة الفهم.
      </AText>
      {LISTENING.map((t) => {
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
