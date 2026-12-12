import { router } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AText, Button, Card, EText, Heading, IconBubble, LevelBadge, Row, Screen } from '@/components/ui';
import { Colors, LevelColors, Palette, Radius, Spacing } from '@/constants/theme';
import { VOCAB_SOURCE, vocabFor } from '@/content/vocab';
import { LEVELS } from '@/lib/placement';
import { useAppState } from '@/lib/store';
import { levelStats } from '@/lib/vocab';

const NO_PROGRESS = {};

export default function WordsHome() {
  const progress = useAppState((s) => s.vocab) ?? NO_PROGRESS;
  const myLevel = useAppState((s) => s.level);

  const rows = useMemo(
    () => LEVELS.map((level) => ({ level, stats: levelStats(vocabFor(level).map((w) => w.id), progress) })),
    [progress],
  );
  const due = rows.reduce((n, r) => n + r.stats.due, 0);
  const mastered = rows.reduce((n, r) => n + r.stats.mastered, 0);
  const total = rows.reduce((n, r) => n + r.stats.total, 0);

  return (
    <Screen>
      <Heading sub="قوائم أكسفورد لكل مستوى">الكلمات</Heading>

      <Card color={Palette.lime} style={{ padding: Spacing.xl }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <IconBubble icon="🔤" />
          <EText style={styles.big}>{mastered}</EText>
        </Row>
        <AText style={styles.cardTitle}>كلمة حفظتها من {total.toLocaleString('en')}</AText>
        <AText style={styles.cardSub}>
          {due ? `${due} كلمة تنتظر مراجعتك الحين.` : 'اختر مستوى وابدأ. الكلمة اللي تعرفها دايم تطلع من المراجعة.'}
        </AText>
        {due ? (
          <Button
            variant="dark"
            title="راجع كل المستحق ←"
            onPress={() => router.push({ pathname: '/words/review', params: { level: 'all' } })}
            style={{ alignSelf: 'flex-end', marginTop: Spacing.sm }}
          />
        ) : null}
      </Card>

      {rows.map(({ level, stats }) => {
        const c = LevelColors[level];
        const pct = stats.total ? stats.mastered / stats.total : 0;
        const started = stats.total - stats.fresh;
        return (
          <Pressable key={level} onPress={() => router.push({ pathname: '/words/[level]', params: { level } })}>
            <View style={[styles.level, level === myLevel && { borderColor: c.bg }]}>
              <Row style={{ justifyContent: 'space-between' }}>
                <Row>
                  <LevelBadge level={level} />
                  {level === myLevel ? <AText style={styles.mine}>مستواك</AText> : null}
                </Row>
                <AText style={styles.count}>{stats.total.toLocaleString('en')} كلمة</AText>
              </Row>
              <View style={styles.bar}>
                <View style={[styles.barFill, { width: `${Math.max(pct * 100, started ? 2 : 0)}%`, backgroundColor: c.bg }]} />
              </View>
              <AText style={styles.meta}>
                {started
                  ? `حفظت ${stats.mastered} · تتعلم ${stats.learning} · صعبة ${stats.hard}${stats.due ? ` · ${stats.due} للمراجعة` : ''}`
                  : `ما بدأت · ${VOCAB_SOURCE[level]}`}
              </AText>
            </View>
          </Pressable>
        );
      })}

      <Card>
        <AText style={styles.h2}>كيف تشتغل؟</AText>
        <AText style={styles.muted}>
          كل كلمة معها ترجمتها وثلاث جمل، وتحتها خانة تكتب فيها جملك أنت. في المذاكرة تشوف الكلمة، تتذكر معناها، وتقول عرفتها أو لا.
        </AText>
        <AText style={styles.muted}>
          اللي تعرفها 5 مرات ورا بعض (على أيام) تنحفظ وتطلع من المراجعة. واللي تغلط فيها كثير تصير «صعبة» وترجع لك كل يوم وتجي أول شي، لين تجاوبها صح 3 مرات ورا بعض.
        </AText>
        <AText style={styles.small}>
          A1 إلى C1 من قوائم Oxford 3000 و 5000. أكسفورد ما عندها قائمة C2، فـ C2 من قائمة Octanove المفتوحة.
        </AText>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  big: { fontSize: 44, lineHeight: 50, fontWeight: '900', color: Palette.ink },
  cardTitle: { fontSize: 20, fontWeight: '800', color: Palette.ink, marginTop: Spacing.sm },
  cardSub: { color: Palette.ink, opacity: 0.8 },
  level: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    gap: Spacing.sm,
    borderWidth: 2,
    borderColor: Colors.card,
  },
  mine: { color: Palette.yellow, fontSize: 13, fontWeight: '700' },
  count: { color: Colors.muted, fontSize: 14 },
  bar: { height: 8, borderRadius: 4, backgroundColor: Palette.surface2, overflow: 'hidden' },
  barFill: { height: 8, borderRadius: 4 },
  meta: { color: Colors.muted, fontSize: 14 },
  h2: { fontSize: 18, fontWeight: '800' },
  muted: { color: Colors.muted, fontSize: 15, lineHeight: 24 },
  small: { color: Colors.muted, fontSize: 12, lineHeight: 20 },
});
