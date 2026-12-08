import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AText, Button, Card, Chip, EText, Heading, IconBubble, Row, Screen } from '@/components/ui';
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
      <Heading sub="مراجعة ذكية مثل Anki">الفلاش كاردز</Heading>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        <Chip label="كل القوائم" selected={listId === 'all'} onPress={() => setListId('all')} />
        {lists.map((l) => (
          <Chip key={l.id} label={l.name} selected={listId === l.id} onPress={() => setListId(l.id)} />
        ))}
      </ScrollView>

      <Card color={Palette.yellow} style={{ padding: Spacing.xl }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <IconBubble icon="🃏" />
          <EText style={styles.big}>{toStudy}</EText>
        </Row>
        <AText style={styles.cardTitle}>{toStudy ? 'كاردز جاهزة للمراجعة' : 'ما عليك شي الحين 🎉'}</AText>
        <AText style={styles.cardSub}>
          {stats.total === 0
            ? 'أضف كلمات من القراءة وبتطلع لك هنا.'
            : `${stats.due} للمراجعة · ${Math.min(stats.fresh, 15)} جديدة${stats.fresh > 15 ? ` (من ${stats.fresh})` : ''}`}
        </AText>
        <Button
          variant="dark"
          title="ابدأ المراجعة ←"
          disabled={!toStudy}
          onPress={() => router.push({ pathname: '/cards/review', params: { list: listId } })}
          style={{ alignSelf: 'flex-end', marginTop: Spacing.sm }}
        />
      </Card>

      <Row style={styles.statsRow}>
        <Stat label="كل الكلمات" value={stats.total} color={Palette.surface} />
        <Stat label="ثبّتها (أسبوع+)" value={stats.learned} color={Palette.lime} dark />
        <Stat label="جديدة" value={stats.fresh} color={Palette.purple} />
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

function Stat({ label, value, color, dark }: { label: string; value: number; color: string; dark?: boolean }) {
  const fg = dark ? Palette.ink : Palette.white;
  return (
    <View style={[styles.stat, { backgroundColor: color }]}>
      <EText style={[styles.statValue, { color: fg }]}>{value}</EText>
      <AText style={[styles.statLabel, { color: fg }]}>{label}</AText>
    </View>
  );
}

const styles = StyleSheet.create({
  chips: { flexDirection: 'row-reverse', gap: Spacing.sm, paddingVertical: 2, flexGrow: 1 },
  big: { fontSize: 48, lineHeight: 56, fontWeight: '900', color: Palette.ink },
  cardTitle: { fontSize: 22, fontWeight: '800', color: Palette.ink, marginTop: Spacing.sm },
  cardSub: { color: Palette.ink, opacity: 0.75 },
  statsRow: { flexWrap: 'nowrap' },
  stat: { flex: 1, borderRadius: Radius.md, padding: Spacing.md, alignItems: 'center' },
  statValue: { fontSize: 26, fontWeight: '900', textAlign: 'center' },
  statLabel: { fontSize: 12, textAlign: 'center' },
  h2: { fontSize: 18, fontWeight: '800' },
  muted: { color: Colors.muted, fontSize: 14 },
});
