import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AText, Button, Card, Chip, EText, Heading, Row, Screen } from '@/components/ui';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { isDue, isNew } from '@/lib/srs';
import { useAppState } from '@/lib/store';

export default function CardsHome() {
  const lists = useAppState((s) => s.lists);
  const words = useAppState((s) => s.words);
  const [listId, setListId] = useState<string>('all');

  const stats = useMemo(() => {
    const now = new Date();
    const pool = listId === 'all' ? words : words.filter((w) => w.listId === listId);
    const fresh = pool.filter((w) => isNew(w.card)).length;
    const due = pool.filter((w) => !isNew(w.card) && isDue(w.card, now)).length;
    const learned = pool.filter((w) => w.card && w.card.state === 2 && w.card.scheduled_days >= 7).length;
    return { total: pool.length, fresh, due, learned };
  }, [words, listId]);

  const toStudy = stats.due + Math.min(stats.fresh, 15);

  return (
    <Screen withNav>
      <Heading sub="راجع كلماتك في وقتها قبل ما تنساها">الفلاش كاردز</Heading>

      <Row>
        <Chip label="كل القوائم" selected={listId === 'all'} onPress={() => setListId('all')} />
        {lists.map((l) => (
          <Chip key={l.id} label={l.name} selected={listId === l.id} onPress={() => setListId(l.id)} />
        ))}
      </Row>

      <Card color={Palette.yellow} style={{ padding: Spacing.xl }}>
        {toStudy ? (
          <View style={styles.count}>
            <EText style={styles.big}>{toStudy}</EText>
            <AText style={[styles.cardTitle, { flex: 1 }]}>كارد جاهز للمراجعة</AText>
          </View>
        ) : (
          <AText style={styles.cardTitle}>{stats.total ? 'ما عليك شي الحين' : 'ما عندك كاردز للحين'}</AText>
        )}
        <AText style={styles.cardSub}>
          {stats.total === 0
            ? 'افتح نص قراءة، اضغط أي كلمة وأضفها لقائمتك، وبتطلع لك هنا.'
            : `${stats.due} للمراجعة و ${Math.min(stats.fresh, 15)} جديدة${stats.fresh > 15 ? ` (من ${stats.fresh})` : ''}`}
        </AText>
        {toStudy ? (
        <Button
          variant="dark"
          title="ابدأ المراجعة"
          onPress={() => router.push({ pathname: '/cards/review', params: { list: listId } })}
          style={{ marginTop: Spacing.md }}
        />
        ) : stats.total === 0 ? (
          <Button variant="dark" icon="book-open" title="افتح القراءة" onPress={() => router.push('/reading')} style={{ marginTop: Spacing.md }} />
        ) : null}
      </Card>

      <Row style={styles.statsRow}>
        <Stat label="كل الكلمات" value={stats.total} />
        <Stat label="ثبّتها (أسبوع+)" value={stats.learned} color={Palette.lime} />
        <Stat label="جديدة" value={stats.fresh} color={Palette.lavender} />
      </Row>

      <Card>
        <AText style={styles.h2}>كيف تشتغل؟</AText>
        <AText style={styles.muted}>
          كل كلمة تمشي معك بالتدريج: تتعرف عليها، تكتبها، تتذكر معناها، تترجم جملة عربية فيها، وبعدين تكتب جملة من عندك.
        </AText>
        <AText style={styles.muted}>
          بعد كل كارد تختار: نسيت، صعب، تمام، أو سهل. الكلمة اللي تنساها ترجع لك بسرعة، واللي تعرفها تبعد أيام وأسابيع.
        </AText>
      </Card>
    </Screen>
  );
}

function Stat({ label, value, color = Palette.white }: { label: string; value: number; color?: string }) {
  return (
    <View style={styles.stat}>
      <EText style={[styles.statValue, { color }]}>{value}</EText>
      <AText style={styles.statLabel}>{label}</AText>
    </View>
  );
}

const styles = StyleSheet.create({
  count: { flexDirection: 'row-reverse', alignItems: 'center', gap: Spacing.md },
  big: { fontSize: 48, lineHeight: 56, fontWeight: '700', color: Palette.ink },
  cardTitle: { fontSize: 22, fontWeight: '600', lineHeight: 34, color: Palette.ink },
  cardSub: { color: Palette.ink, opacity: 0.8 },
  statsRow: { flexWrap: 'nowrap' },
  stat: { flex: 1, backgroundColor: Colors.card, borderRadius: Radius.md, padding: Spacing.md, alignItems: 'center' },
  statValue: { fontSize: 26, fontWeight: '700', textAlign: 'center' },
  statLabel: { fontSize: 13, lineHeight: 20, textAlign: 'center', color: Colors.muted },
  h2: { fontSize: 18, fontWeight: '600' },
  muted: { color: Colors.muted, fontSize: 14 },
});
