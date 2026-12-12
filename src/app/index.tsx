import { Link, router, type Href } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AText, Button, Card, EText, Heading, IconBubble, Row, Screen } from '@/components/ui';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { popQuizDue } from '@/lib/popquiz';
import { useAppState } from '@/lib/store';

interface Section {
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  fg: string;
  href?: Href;
}

const SECTIONS: Section[] = [
  { title: 'الكلمات', subtitle: 'أكسفورد من A1 إلى C2', icon: '🔤', color: Palette.orange, fg: Palette.ink, href: '/words' },
  { title: 'القراءة', subtitle: 'اضغط أي كلمة تترجمها', icon: '📖', color: Palette.yellow, fg: Palette.ink, href: '/reading' },
  { title: 'الفلاش كاردز', subtitle: 'راجع كلماتك', icon: '🃏', color: Palette.lime, fg: Palette.ink, href: '/cards' },
  { title: 'الاستماع', subtitle: 'محادثات مع تظليل الكلمات', icon: '🎧', color: Palette.purple, fg: Palette.white, href: '/listening' },
  { title: 'قوائمي', subtitle: 'الكلمات اللي حفظتها', icon: '🗂️', color: Palette.orange, fg: Palette.ink, href: '/lists' },
  { title: 'الكتابة', subtitle: 'تصحيح وإملاء و Pop Quiz', icon: '✍️', color: Palette.white, fg: Palette.ink, href: '/writing' },
  { title: 'الصق نصك', subtitle: 'أي مقال يصير درس', icon: '📋', color: Palette.coral, fg: Palette.ink, href: '/reading/paste' },
  { title: 'القواعد', subtitle: 'شرح بسيط وأمثلة وأسئلة', icon: '📐', color: Palette.lime, fg: Palette.ink, href: '/grammar' },
  { title: 'المحادثة', subtitle: 'تكلم و Claude يرد بصوت', icon: '🎙️', color: Palette.purple, fg: Palette.white, href: '/speaking' },
  { title: 'يوتيوب', subtitle: 'فيديو مع نص متزامن', icon: '▶️', color: Palette.coral, fg: Palette.ink, href: '/youtube' },
  { title: 'مقالات VOA', subtitle: 'أخبار سهلة مع صوت', icon: '📰', color: Palette.yellow, fg: Palette.ink, href: '/reading/voa' },
];

export default function Home() {
  const level = useAppState((s) => s.level);
  const last = useAppState((s) => s.placementHistory[s.placementHistory.length - 1]);
  const wordCount = useAppState((s) => s.words.length);
  const lastPopQuiz = useAppState((s) => s.lastPopQuiz);

  return (
    <Screen withNav>
      <Row style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <Heading sub="أهلًا 👋">وش نتعلم اليوم؟</Heading>
        <Button small variant="secondary" title="⚙️" onPress={() => router.push('/settings')} />
      </Row>

      {popQuizDue(lastPopQuiz, wordCount) ? (
        <Pressable onPress={() => router.push('/writing/quiz')}>
          <View style={styles.pop}>
            <AText style={styles.popTitle}>⚡ Pop Quiz!</AText>
            <AText style={{ color: Palette.ink }}>5 أسئلة سريعة من كلماتك. دقيقة وحدة ←</AText>
          </View>
        </Pressable>
      ) : null}

      <Card color={Palette.purple} style={styles.levelCard}>
        <Row style={{ justifyContent: 'space-between' }}>
          <IconBubble icon="🎯" />
          {level ? <EText style={styles.levelBig}>{level}</EText> : null}
        </Row>
        <AText style={styles.levelTitle}>{level ? 'مستواك الحالي' : 'وش مستواك؟'}</AText>
        <AText style={styles.levelSub}>
          {level
            ? `${last ? `درجتك ${last.score} من 100 · ` : ''}${wordCount} كلمة محفوظة`
            : 'سوّ اختبار تحديد المستوى ونقترح لك المحتوى المناسب.'}
        </AText>
        <Button
          variant="light"
          title={level ? 'أعد الاختبار ←' : 'ابدأ الاختبار ←'}
          onPress={() => router.push('/placement')}
          style={{ alignSelf: 'flex-end', marginTop: Spacing.sm }}
        />
      </Card>

      <AText style={styles.section}>المهارات</AText>
      <View style={styles.grid}>
        {SECTIONS.map((s) => {
          const body = (
            <View style={[styles.tile, { backgroundColor: s.color }]}>
              <IconBubble icon={s.icon} style={!s.href ? { backgroundColor: Palette.surface2 } : undefined} />
              <AText style={[styles.tileTitle, { color: s.fg }]}>{s.title}</AText>
              <AText style={[styles.tileSub, { color: s.href ? s.fg : Colors.muted }]}>{s.subtitle}</AText>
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
  levelCard: { padding: Spacing.xl, gap: Spacing.xs },
  levelBig: { fontSize: 48, lineHeight: 54, fontWeight: '900', color: Palette.white },
  levelTitle: { fontSize: 22, fontWeight: '800', color: Palette.white, marginTop: Spacing.sm },
  levelSub: { color: '#E4DBFF', fontSize: 15 },
  section: { fontSize: 20, fontWeight: '800' },
  pop: { backgroundColor: Palette.coral, borderRadius: Radius.lg, padding: Spacing.lg, gap: 2 },
  popTitle: { fontSize: 22, fontWeight: '900', color: Palette.ink },
  grid: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: Spacing.md },
  tileWrap: { flexBasis: '46%', flexGrow: 1 },
  tile: { borderRadius: Radius.lg, padding: Spacing.lg, gap: 4, minHeight: 140 },
  tileTitle: { fontSize: 19, fontWeight: '800', marginTop: Spacing.sm },
  tileSub: { fontSize: 13, lineHeight: 20, opacity: 0.85 },
});
