import { Link, type Href } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AText, Card, LevelBadge, Row, Screen } from '@/components/ui';
import { Colors, Spacing } from '@/constants/theme';
import { useAppState } from '@/lib/store';

interface Section {
  title: string;
  subtitle: string;
  icon: string;
  href?: Href;
}

const SECTIONS: Section[] = [
  { title: 'القراءة', subtitle: 'نصوص حسب مستواك، اضغط أي كلمة تترجمها', icon: '📖', href: '/reading' },
  { title: 'قوائمي', subtitle: 'الكلمات اللي حفظتها', icon: '🗂️', href: '/lists' },
  { title: 'الاستماع', subtitle: 'قريبًا', icon: '🎧' },
  { title: 'الفلاش كاردز', subtitle: 'قريبًا', icon: '🃏' },
  { title: 'الكتابة', subtitle: 'قريبًا', icon: '✍️' },
  { title: 'القواعد', subtitle: 'قريبًا', icon: '📐' },
  { title: 'المحادثة', subtitle: 'لاحقًا', icon: '🎙️' },
];

export default function Home() {
  const level = useAppState((s) => s.level);
  const last = useAppState((s) => s.placementHistory[s.placementHistory.length - 1]);
  const wordCount = useAppState((s) => s.words.length);

  return (
    <Screen>
      <Card>
        <Row style={{ justifyContent: 'space-between' }}>
          <AText style={styles.h1}>أهلًا 👋</AText>
          {level ? <LevelBadge level={level} /> : null}
        </Row>
        {level ? (
          <AText style={styles.muted}>
            مستواك الحالي {level}
            {last ? ` (درجة ${last.score}/100)` : ''}. عندك {wordCount} كلمة محفوظة.
          </AText>
        ) : (
          <AText style={styles.muted}>ابدأ باختبار تحديد المستوى عشان نقترح لك المحتوى المناسب.</AText>
        )}
        <Link href="/placement" asChild>
          <Pressable style={styles.cta}>
            <AText style={styles.ctaText}>{level ? 'أعد اختبار المستوى' : 'ابدأ اختبار تحديد المستوى'}</AText>
          </Pressable>
        </Link>
      </Card>

      <View style={styles.grid}>
        {SECTIONS.map((s) => {
          const body = (
            <View style={[styles.tile, !s.href && styles.tileDisabled]}>
              <AText style={styles.icon}>{s.icon}</AText>
              <AText style={styles.tileTitle}>{s.title}</AText>
              <AText style={styles.tileSub}>{s.subtitle}</AText>
            </View>
          );
          return s.href ? (
            <Link key={s.title} href={s.href} asChild>
              <Pressable style={styles.tileWrap}>{body}</Pressable>
            </Link>
          ) : (
            <View key={s.title} style={styles.tileWrap}>
              {body}
            </View>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  h1: { fontSize: 24, fontWeight: '700' },
  muted: { color: Colors.muted },
  cta: { backgroundColor: Colors.primary, borderRadius: 12, padding: Spacing.md, marginTop: Spacing.sm },
  ctaText: { color: '#fff', textAlign: 'center', fontWeight: '700' },
  grid: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: Spacing.md },
  tileWrap: { flexBasis: '47%', flexGrow: 1 },
  tile: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.lg,
    gap: 2,
    minHeight: 120,
  },
  tileDisabled: { opacity: 0.5 },
  icon: { fontSize: 28, lineHeight: 36 },
  tileTitle: { fontSize: 18, fontWeight: '700' },
  tileSub: { fontSize: 13, color: Colors.muted, lineHeight: 20 },
});
