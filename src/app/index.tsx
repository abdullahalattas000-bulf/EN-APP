import { router, type Href } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AText, Button, EText, IconBubble, Row, Screen } from '@/components/ui';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { popQuizDue } from '@/lib/popquiz';
import { arCount, CARD_FORMS, greeting, hasProgress, homeStats, nextStep, WORD_FORMS, type NextStep } from '@/lib/progress';
import { useAppState } from '@/lib/store';

interface Section {
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  fg: string;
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
    { title: 'الكلمات', subtitle: 'أكسفورد من A1 إلى C2', icon: '🔤', color: Palette.orange, fg: Palette.ink, href: '/words', badge: stats.wordsDue },
    { title: 'القراءة', subtitle: 'اضغط أي كلمة تترجمها', icon: '📖', color: Palette.yellow, fg: Palette.ink, href: '/reading' },
    { title: 'الاستماع', subtitle: 'محادثات مع تظليل الكلمات', icon: '🎧', color: Palette.purple, fg: Palette.white, href: '/listening' },
    { title: 'القواعد', subtitle: 'شرح بسيط وأمثلة وأسئلة', icon: '📐', color: Palette.lime, fg: Palette.ink, href: '/grammar' },
  ];
  const practice: Section[] = [
    { title: 'الفلاش كاردز', subtitle: 'راجع الكلمات اللي حفظتها', icon: '🃏', color: Palette.lime, fg: Palette.ink, href: '/cards', badge: stats.cardsDue },
    { title: 'الكتابة', subtitle: 'تصحيح وإملاء و Pop Quiz', icon: '✍️', color: Palette.coral, fg: Palette.ink, href: '/writing' },
    { title: 'المحادثة', subtitle: 'تكلم و Claude يرد بصوت', icon: '🎙️', color: Palette.purple, fg: Palette.white, href: '/speaking' },
  ];
  const mine: Section[] = [
    { title: 'قوائمي', subtitle: 'كلماتك المحفوظة', icon: '🗂️', color: Palette.orange, fg: Palette.ink, href: '/lists' },
    { title: 'الصق نصك', subtitle: 'أي مقال يصير درس', icon: '📋', color: Palette.yellow, fg: Palette.ink, href: '/reading/paste' },
    { title: 'يوتيوب', subtitle: 'فيديو مع نص', icon: '▶️', color: Palette.coral, fg: Palette.ink, href: '/youtube' },
    { title: 'مقالات VOA', subtitle: 'أخبار سهلة', icon: '📰', color: Palette.lime, fg: Palette.ink, href: '/reading/voa' },
  ];

  return (
    <Screen withNav>
      <Row style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <View style={{ gap: 2, flexShrink: 1 }}>
          <AText style={styles.greetSub}>{greeting()} 👋</AText>
          <AText style={styles.greet}>وش نتعلم اليوم؟</AText>
        </View>
        <Button small variant="secondary" title="⚙️" onPress={() => router.push('/settings')} />
      </Row>

      {popQuizDue(lastPopQuiz, words.length) ? (
        <Pressable
          onPress={() => router.push('/writing/quiz')}
          accessibilityRole="button"
          accessibilityLabel="Pop Quiz: 5 أسئلة سريعة من كلماتك">
          <View style={styles.pop}>
            <AText style={styles.popTitle}>⚡ Pop Quiz!</AText>
            <AText style={{ color: Palette.ink }}>5 أسئلة سريعة من كلماتك. دقيقة وحدة ←</AText>
          </View>
        </Pressable>
      ) : null}

      {/* Today: level, progress and the one suggested next step. */}
      <View style={styles.today}>
        <Row style={{ justifyContent: 'space-between' }}>
          <View style={{ gap: 2 }}>
            <AText style={styles.todayLabel}>{level ? 'مستواك الحالي' : 'وش مستواك؟'}</AText>
            <AText style={styles.todayTitle}>
              {level ? LEVEL_AR[level] : 'ما سويت اختبار المستوى'}
            </AText>
            {level && last ? <AText style={styles.todayLabel}>درجتك {last.score} من 100</AText> : null}
          </View>
          {level ? (
            <Pressable
              onPress={() => router.push('/placement')}
              accessibilityRole="button"
              accessibilityLabel={`مستواك ${level}، اضغط تعيد الاختبار`}
              style={styles.levelBox}>
              <EText style={styles.levelBig}>{level}</EText>
              <AText style={styles.levelRetake}>أعد الاختبار</AText>
            </Pressable>
          ) : null}
        </Row>

        {showStats ? (
          <Row style={styles.stats}>
            <Stat icon="🔥" value={stats.streak} label={stats.streak ? 'أيام متتالية' : 'ابدأ سلسلتك اليوم'} />
            <Stat icon="✅" value={stats.mastered} label="كلمة ثبّتها" />
            <Stat icon="🗂️" value={stats.saved} label="كلمة حفظتها" />
          </Row>
        ) : null}

        <Pressable
          onPress={() => router.push(stepHref(step))}
          accessibilityRole="button"
          accessibilityLabel={`الخطوة التالية: ${step.title}`}
          style={({ pressed }) => [styles.next, pressed && { opacity: 0.85 }]}>
          <View style={{ flex: 1, gap: 2 }}>
            <AText style={styles.nextKicker}>خطوتك التالية</AText>
            <AText style={styles.nextTitle}>{step.title}</AText>
            <AText style={styles.nextSub}>{step.sub}</AText>
          </View>
          <View style={styles.nextArrow}>
            <AText style={{ color: Palette.white, fontSize: 20, lineHeight: 24 }}>←</AText>
          </View>
        </Pressable>
      </View>

      <SectionTitle title="تعلّم" />
      <View style={styles.grid}>
        {learn.map((s) => (
          <Pressable
            key={s.title}
            onPress={() => router.push(s.href)}
            accessibilityRole="button"
            accessibilityLabel={`${s.title}: ${s.subtitle}${s.badge ? `، ${arCount(s.badge, WORD_FORMS)} للمراجعة` : ''}`}
            style={({ pressed }) => [styles.tileWrap, pressed && { opacity: 0.85 }]}>
            <View style={[styles.tile, { backgroundColor: s.color }]}>
              <Row style={{ justifyContent: 'space-between' }}>
                <IconBubble icon={s.icon} />
                {s.badge ? <Badge n={s.badge} /> : null}
              </Row>
              <AText style={[styles.tileTitle, { color: s.fg }]}>{s.title}</AText>
              <AText style={[styles.tileSub, { color: s.fg }]}>{s.subtitle}</AText>
            </View>
          </Pressable>
        ))}
      </View>

      <SectionTitle title="تدرّب" />
      <View style={styles.list}>
        {practice.map((s, i) => (
          <Pressable
            key={s.title}
            onPress={() => router.push(s.href)}
            accessibilityRole="button"
            accessibilityLabel={`${s.title}: ${s.subtitle}${s.badge ? `، ${arCount(s.badge, CARD_FORMS)} للمراجعة` : ''}`}
            style={({ pressed }) => [styles.listRow, i > 0 && styles.listDivider, pressed && { backgroundColor: Palette.surface2 }]}>
            <IconBubble icon={s.icon} style={{ backgroundColor: s.color }} />
            <View style={{ flex: 1, gap: 0 }}>
              <AText style={styles.listTitle}>{s.title}</AText>
              <AText style={styles.listSub}>{s.subtitle}</AText>
            </View>
            {s.badge ? <Badge n={s.badge} /> : null}
            <AText style={styles.chev}>‹</AText>
          </Pressable>
        ))}
      </View>

      <SectionTitle title="محتواك" />
      <View style={styles.grid}>
        {mine.map((s) => (
          <Pressable
            key={s.title}
            onPress={() => router.push(s.href)}
            accessibilityRole="button"
            accessibilityLabel={`${s.title}: ${s.subtitle}`}
            style={({ pressed }) => [styles.smallWrap, pressed && { opacity: 0.85 }]}>
            <View style={styles.small}>
              <View style={[styles.smallIcon, { backgroundColor: s.color }]}>
                <AText style={{ fontSize: 16, lineHeight: 22, textAlign: 'center' }}>{s.icon}</AText>
              </View>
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

function Stat({ icon, value, label }: { icon: string; value: number; label: string }) {
  return (
    <View style={styles.stat} accessible accessibilityLabel={`${value} ${label}`}>
      <EText style={styles.statValue}>
        {icon} {value}
      </EText>
      <AText style={styles.statLabel} numberOfLines={2}>{label}</AText>
    </View>
  );
}

function Badge({ n }: { n: number }) {
  return (
    <View style={styles.badge}>
      <EText style={styles.badgeText}>{n > 99 ? '99+' : n}</EText>
    </View>
  );
}

const styles = StyleSheet.create({
  greetSub: { fontSize: 15, color: Colors.muted },
  greet: { fontSize: 30, lineHeight: 42, fontWeight: '800' },
  pop: { backgroundColor: Palette.coral, borderRadius: Radius.lg, padding: Spacing.lg, gap: 2 },
  popTitle: { fontSize: 22, fontWeight: '900', color: Palette.ink },

  today: { backgroundColor: Palette.purple, borderRadius: Radius.lg, padding: Spacing.lg + 2, gap: Spacing.md },
  todayLabel: { color: '#E4DBFF', fontSize: 14, lineHeight: 22 },
  todayTitle: { color: Palette.white, fontSize: 22, lineHeight: 32, fontWeight: '800' },
  levelBox: { alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.22)', borderRadius: Radius.md, paddingHorizontal: Spacing.md, paddingVertical: Spacing.xs },
  levelBig: { fontSize: 40, lineHeight: 48, fontWeight: '900', color: Palette.white, textAlign: 'center' },
  levelRetake: { color: '#E4DBFF', fontSize: 12, lineHeight: 18, textAlign: 'center' },
  stats: { flexWrap: 'nowrap', gap: Spacing.sm },
  stat: { flex: 1, backgroundColor: 'rgba(0,0,0,0.22)', borderRadius: Radius.md, padding: Spacing.sm + 2, gap: 0 },
  statValue: { color: Palette.white, fontSize: 20, lineHeight: 28, fontWeight: '800', textAlign: 'right' },
  statLabel: { color: '#E4DBFF', fontSize: 12, lineHeight: 18 },
  next: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Palette.white,
    borderRadius: Radius.md,
    padding: Spacing.md + 2,
  },
  nextKicker: { color: Palette.purple, fontSize: 12, lineHeight: 18, fontWeight: '800' },
  nextTitle: { color: Palette.ink, fontSize: 19, lineHeight: 28, fontWeight: '800' },
  nextSub: { color: '#4A4A55', fontSize: 13, lineHeight: 20 },
  nextArrow: { width: 44, height: 44, borderRadius: 22, backgroundColor: Palette.ink, alignItems: 'center', justifyContent: 'center' },

  section: { fontSize: 20, fontWeight: '800', marginBottom: -Spacing.xs },
  grid: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: Spacing.md },
  tileWrap: { flexBasis: '46%', flexGrow: 1 },
  tile: { borderRadius: Radius.lg, padding: Spacing.lg, gap: 4, minHeight: 150 },
  tileTitle: { fontSize: 20, fontWeight: '800', marginTop: Spacing.sm },
  tileSub: { fontSize: 13, lineHeight: 20, opacity: 0.85 },

  list: { backgroundColor: Colors.card, borderRadius: Radius.lg, overflow: 'hidden' },
  listRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing.md, paddingHorizontal: Spacing.lg },
  listDivider: { borderTopWidth: 1, borderTopColor: Palette.line },
  listTitle: { fontSize: 17, fontWeight: '700' },
  listSub: { fontSize: 13, lineHeight: 20, color: Colors.muted },
  chev: { fontSize: 24, color: Colors.muted },

  smallWrap: { flexBasis: '22%', flexGrow: 1, minWidth: 150 },
  small: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
  smallIcon: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  smallTitle: { fontSize: 15, lineHeight: 22, fontWeight: '700' },
  smallSub: { fontSize: 12, lineHeight: 18, color: Colors.muted },

  badge: { minWidth: 26, height: 26, borderRadius: 13, paddingHorizontal: 7, backgroundColor: Palette.ink, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: Palette.white, fontSize: 13, lineHeight: 18, fontWeight: '800', textAlign: 'center' },
});
