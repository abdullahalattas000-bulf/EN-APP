import { router, type Href } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '@/components/icon';
import { AText, Button, EText, IconButton, IconTile, ListGroup, ListRow, Row, Screen } from '@/components/ui';
import { Colors, LevelColors, Palette, Radius, Spacing, tint } from '@/constants/theme';
import { popQuizDue } from '@/lib/popquiz';
import { arCount, CARD_FORMS, greeting, hasProgress, homeStats, nextStep, WORD_FORMS, type NextStep } from '@/lib/progress';
import { LEVELS, type Level } from '@/lib/placement';
import { useAppState } from '@/lib/store';

interface Section {
  title: string;
  subtitle: string;
  icon: IconName;
  color: string;
  href: Href;
  /** Number shown in a badge (reviews waiting). */
  badge?: number;
}

const LEVEL_AR: Record<string, string> = {
  A1: 'مبتدئ',
  A2: 'أساسي',
  B1: 'متوسط',
  B2: 'فوق المتوسط',
  C1: 'متقدم',
  C2: 'متمكّن',
};

function stepHref(step: NextStep): Href {
  switch (step.kind) {
    case 'placement':
      return '/placement';
    case 'words-due':
      return { pathname: '/words/review', params: { level: 'all' } };
    case 'cards-due':
      return '/cards/review';
    case 'new-words':
      return { pathname: '/words/review', params: { level: step.level } };
  }
}

export default function Home() {
  const level = useAppState((s) => s.level);
  const last = useAppState((s) => s.placementHistory[s.placementHistory.length - 1]);
  const words = useAppState((s) => s.words);
  const vocab = useAppState((s) => s.vocab);
  const activeDays = useAppState((s) => s.activeDays);
  const lastPopQuiz = useAppState((s) => s.lastPopQuiz);

  const stats = useMemo(() => homeStats({ vocab, words, activeDays }), [vocab, words, activeDays]);
  const step = nextStep(level, stats);
  const showStats = hasProgress(stats);

  const learn: Section[] = [
    { title: 'الكلمات', subtitle: 'أكسفورد من A1 إلى C2', icon: 'whole-word', color: Palette.orange, href: '/words', badge: stats.wordsDue },
    { title: 'القراءة', subtitle: 'اضغط أي كلمة تترجمها', icon: 'book-open', color: Palette.yellow, href: '/reading' },
    { title: 'الاستماع', subtitle: 'محادثات مع تظليل الكلمات', icon: 'headphones', color: Palette.sky, href: '/listening' },
    { title: 'القواعد', subtitle: 'شرح بسيط وأمثلة وأسئلة', icon: 'blocks', color: Palette.lime, href: '/grammar' },
  ];
  const practice: Section[] = [
    { title: 'الفلاش كاردز', subtitle: 'راجع الكلمات اللي حفظتها', icon: 'layers', color: Palette.yellow, href: '/cards', badge: stats.cardsDue },
    { title: 'الكتابة', subtitle: 'تصحيح وإملاء و Pop Quiz', icon: 'pencil-line', color: Palette.coral, href: '/writing' },
    { title: 'المحادثة', subtitle: 'تكلم و Claude يرد بصوت', icon: 'mic', color: Palette.lavender, href: '/speaking' },
  ];
  const mine: Section[] = [
    { title: 'قوائمي', subtitle: 'كلماتك المحفوظة', icon: 'bookmark', color: Palette.orange, href: '/lists' },
    { title: 'الصق نصك', subtitle: 'أي مقال يصير درس', icon: 'clipboard-paste', color: Palette.lavender, href: '/reading/paste' },
    { title: 'يوتيوب', subtitle: 'فيديو مع نص', icon: 'square-play', color: Palette.coral, href: '/youtube' },
    { title: 'مقالات VOA', subtitle: 'أخبار سهلة', icon: 'newspaper', color: Palette.sky, href: '/reading/voa' },
  ];

  return (
    <Screen withNav>
      <Row style={{ justifyContent: 'space-between', flexWrap: 'nowrap' }}>
        <View style={{ flexShrink: 1 }}>
          <AText style={styles.greetSub}>{greeting()}</AText>
          <AText accessibilityRole="header" style={styles.greet}>وش نتعلم اليوم؟</AText>
        </View>
        <IconButton icon="settings" label="الإعدادات" size={46} onPress={() => router.push('/settings')} />
      </Row>

      {/* The one bold block: what to do now. */}
      <View style={styles.next}>
        <AText style={styles.nextKicker}>خطوتك التالية</AText>
        <AText style={styles.nextTitle}>{step.title}</AText>
        <AText style={styles.nextSub}>{step.sub}</AText>
        <Button
          variant="light"
          title="ابدأ الحين"
          onPress={() => router.push(stepHref(step))}
          style={{ marginTop: Spacing.md }}
        />
      </View>

      {popQuizDue(lastPopQuiz, words.length) ? (
        <ListGroup>
          <ListRow
            first
            icon="zap"
            color={Palette.yellow}
            title="Pop Quiz"
            sub="5 أسئلة سريعة من كلماتك في دقيقة"
            href="/writing/quiz"
          />
        </ListGroup>
      ) : null}

      {level ? (
        <View style={styles.progress}>
          <Pressable
            onPress={() => router.push('/placement')}
            accessibilityRole="button"
            accessibilityLabel={`مستواك ${level}، ${LEVEL_AR[level]}. اضغط تعيد الاختبار`}
            style={({ pressed }) => [{ gap: Spacing.md }, pressed && { opacity: 0.8 }]}>
            <Row style={{ justifyContent: 'space-between' }}>
              <AText style={styles.levelTitle}>مستواك {LEVEL_AR[level]}</AText>
              <AText style={styles.quiet}>{last ? `درجتك ${last.score} من 100` : 'أعد الاختبار'}</AText>
            </Row>
            <LevelPath level={level} />
          </Pressable>
          {showStats ? <Stats streak={stats.streak} mastered={stats.mastered} saved={stats.saved} /> : null}
        </View>
      ) : showStats ? (
        <View style={styles.progress}>
          <Stats streak={stats.streak} mastered={stats.mastered} saved={stats.saved} />
        </View>
      ) : null}

      <SectionTitle title="تعلّم" />
      <View style={styles.grid}>
        {learn.map((s) => (
          <Pressable
            key={s.title}
            onPress={() => router.push(s.href)}
            accessibilityRole="button"
            accessibilityLabel={`${s.title}: ${s.subtitle}${s.badge ? `، ${arCount(s.badge, WORD_FORMS)} للمراجعة` : ''}`}
            style={({ pressed }) => [styles.tileWrap, pressed && { opacity: 0.85 }]}>
            <View style={[styles.tile, { backgroundColor: tint(s.color) }]}>
              <Row style={{ justifyContent: 'space-between' }}>
                <IconTile icon={s.icon} color={s.color} solid />
                {s.badge ? <Badge n={s.badge} color={s.color} /> : null}
              </Row>
              <AText style={styles.tileTitle}>{s.title}</AText>
              <AText style={styles.tileSub}>{s.subtitle}</AText>
            </View>
          </Pressable>
        ))}
      </View>

      <SectionTitle title="تدرّب" />
      <ListGroup>
        {practice.map((s, i) => (
          <ListRow
            key={s.title}
            first={i === 0}
            icon={s.icon}
            color={s.color}
            title={s.title}
            sub={s.subtitle}
            href={s.href}
            accessibilityLabel={`${s.title}: ${s.subtitle}${s.badge ? `، ${arCount(s.badge, CARD_FORMS)} للمراجعة` : ''}`}
            trailing={s.badge ? <Badge n={s.badge} color={s.color} /> : null}
          />
        ))}
      </ListGroup>

      <SectionTitle title="محتواك" />
      <View style={styles.grid}>
        {mine.map((s) => (
          <Pressable
            key={s.title}
            onPress={() => router.push(s.href)}
            accessibilityRole="button"
            accessibilityLabel={`${s.title}: ${s.subtitle}`}
            style={({ pressed }) => [styles.tileWrap, pressed && { opacity: 0.85 }]}>
            <View style={styles.small}>
              <IconTile icon={s.icon} color={s.color} size={38} />
              <View style={{ flex: 1 }}>
                <AText style={styles.smallTitle} numberOfLines={1}>{s.title}</AText>
                <AText style={styles.smallSub} numberOfLines={1}>{s.subtitle}</AText>
              </View>
            </View>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <AText accessibilityRole="header" style={styles.section}>
      {title}
    </AText>
  );
}

/** The road from A1 to C2, filled up to the learner's level. */
function LevelPath({ level }: { level: Level }) {
  const at = LEVELS.indexOf(level);
  return (
    <View style={styles.path}>
      {LEVELS.map((l, i) => {
        const color = LevelColors[l].bg;
        return (
          <View key={l} style={styles.pathStep}>
            <View style={[styles.pathBar, { backgroundColor: i <= at ? color : Palette.line }]} />
            <EText style={[styles.pathLabel, i === at && { color, fontWeight: '700', fontSize: 17 }]}>{l}</EText>
          </View>
        );
      })}
    </View>
  );
}

function Stats({ streak, mastered, saved }: { streak: number; mastered: number; saved: number }) {
  return (
    <View style={styles.stats}>
      <Stat icon="flame" color={Palette.orange} value={streak} label={streak ? 'أيام متتالية' : 'ابدأ سلسلتك'} />
      <Stat icon="circle-check" color={Palette.lime} value={mastered} label="كلمة ثبّتها" />
      <Stat icon="bookmark" color={Palette.yellow} value={saved} label="كلمة حفظتها" />
    </View>
  );
}

function Stat({ icon, color, value, label }: { icon: IconName; color: string; value: number; label: string }) {
  return (
    <View style={styles.stat} accessible accessibilityLabel={`${value} ${label}`}>
      <View style={styles.statTop}>
        <Icon name={icon} size={18} color={color} />
        <EText style={styles.statValue}>{value}</EText>
      </View>
      <AText style={styles.statLabel} numberOfLines={2}>{label}</AText>
    </View>
  );
}

function Badge({ n, color }: { n: number; color: string }) {
  return (
    <View style={[styles.badge, { backgroundColor: color }]}>
      <EText style={styles.badgeText}>{n > 99 ? '99+' : n}</EText>
    </View>
  );
}

const styles = StyleSheet.create({
  greetSub: { fontSize: 15, lineHeight: 24, color: Colors.muted },
  greet: { fontSize: 28, lineHeight: 42, fontWeight: '700' },

  next: { backgroundColor: Palette.purple, borderRadius: Radius.lg, padding: Spacing.xl - 2 },
  nextKicker: { color: Colors.onPrimarySoft, fontSize: 14, lineHeight: 22 },
  nextTitle: { color: Palette.white, fontSize: 24, lineHeight: 38, fontWeight: '700' },
  nextSub: { color: Colors.onPrimarySoft, fontSize: 15, lineHeight: 25 },

  progress: { backgroundColor: Colors.card, borderRadius: Radius.lg, padding: Spacing.lg + 2, gap: Spacing.lg },
  levelTitle: { fontSize: 17, lineHeight: 27, fontWeight: '600' },
  quiet: { fontSize: 14, lineHeight: 22, color: Colors.muted },
  path: { flexDirection: 'row-reverse', gap: 5, alignItems: 'flex-start' },
  pathStep: { flex: 1, gap: 6 },
  pathBar: { height: 8, borderRadius: 4 },
  pathLabel: { fontSize: 13, lineHeight: 24, color: Colors.muted, textAlign: 'center' },
  stats: { flexDirection: 'row-reverse', gap: Spacing.sm, borderTopWidth: 1, borderTopColor: Palette.surface2, paddingTop: Spacing.lg },
  stat: { flex: 1, alignItems: 'center' },
  statTop: { flexDirection: 'row-reverse', alignItems: 'center', gap: 6 },
  statValue: { fontSize: 22, lineHeight: 32, fontWeight: '700' },
  statLabel: { fontSize: 13, lineHeight: 20, color: Colors.muted, textAlign: 'center' },

  section: { fontSize: 19, lineHeight: 30, fontWeight: '600', marginTop: Spacing.sm, marginBottom: -Spacing.xs },
  grid: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: Spacing.md },
  tileWrap: { flexBasis: '46%', flexGrow: 1 },
  tile: { borderRadius: Radius.lg, padding: Spacing.lg, flexGrow: 1 },
  tileTitle: { fontSize: 18, lineHeight: 28, fontWeight: '600', marginTop: Spacing.md },
  tileSub: { fontSize: 13, lineHeight: 21, color: Colors.body },

  small: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: Spacing.md - 2,
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  smallTitle: { fontSize: 15, lineHeight: 24, fontWeight: '600' },
  smallSub: { fontSize: 12, lineHeight: 19, color: Colors.muted },

  badge: { minWidth: 28, height: 26, borderRadius: 13, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: Palette.ink, fontSize: 13, lineHeight: 20, fontWeight: '700', textAlign: 'center' },
});
