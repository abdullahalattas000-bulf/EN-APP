import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet } from 'react-native';

import { LevelFilter } from '@/components/level-filter';
import { AText, Button, Heading, LevelBadge, ListGroup, ListRow, Row, Screen } from '@/components/ui';
import { categoryStyle } from '@/constants/categories';
import { CATEGORIES, READING_TEXTS } from '@/content/reading-texts';
import { Colors } from '@/constants/theme';
import type { Level } from '@/lib/placement';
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
      <Heading sub={userLevel ? `مستواك ${userLevel}` : 'نصوص حسب المستوى'}>القراءة</Heading>
      <Row style={{ flexWrap: 'nowrap' }}>
        <Button small variant="secondary" icon="clipboard-paste" title="الصق نصك" onPress={() => router.push('/reading/paste')} style={{ flex: 1 }} />
        <Button small variant="secondary" icon="newspaper" title="مقال من VOA" onPress={() => router.push('/reading/voa')} style={{ flex: 1 }} />
      </Row>

      <LevelFilter value={level} onChange={setLevel} mine={userLevel} />

      {texts.length === 0 ? (
        <AText style={styles.muted}>ما فيه نصوص لهذا المستوى بعد. جرّب مستوى ثاني أو الصق نصك.</AText>
      ) : null}

      {texts.length ? (
        <ListGroup>
          {texts.map((t, i) => {
            const c = categoryStyle(t.category);
            const count = t.paragraphs.reduce((n, p) => n + p.length, 0);
            return (
              <ListRow
                key={t.id}
                first={i === 0}
                icon={c.icon}
                color={c.color}
                title={t.titleAr}
                subEn={t.title === t.titleAr ? undefined : t.title}
                meta={`${CATEGORIES[t.category] ?? t.category}، ${count} جمل`}
                trailing={level === 'all' ? <LevelBadge level={t.level} /> : null}
                href={{ pathname: '/reading/[id]', params: { id: t.id } }}
              />
            );
          })}
        </ListGroup>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  muted: { color: Colors.muted, fontSize: 14 },
});
