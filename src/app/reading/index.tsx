import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet } from 'react-native';

import { Icon } from '@/components/icon';
import { LevelFilter } from '@/components/level-filter';
import { AText, Button, Heading, LevelBadge, ListGroup, ListRow, Row, Screen } from '@/components/ui';
import { categoryStyle } from '@/constants/categories';
import { CATEGORIES, READING_TEXTS } from '@/content/reading-texts';
import { Colors, Palette, Spacing } from '@/constants/theme';
import type { Level } from '@/lib/placement';
import { useAppState } from '@/lib/store';

export default function ReadingList() {
  const userLevel = useAppState((s) => s.level);
  const myTexts = useAppState((s) => s.myTexts);
  const readingDone = useAppState((s) => s.readingDone);
  const [level, setLevel] = useState<Level | 'all'>(userLevel ?? 'all');

  const texts = useMemo(() => {
    const all = [...myTexts, ...READING_TEXTS];
    return level === 'all' ? all : all.filter((t) => t.level === level);
  }, [level, myTexts]);

  const doneCount = useMemo(
    () => texts.filter((t) => Boolean(readingDone?.[t.id])).length,
    [texts, readingDone],
  );

  const sub =
    doneCount > 0
      ? `${userLevel ? `مستواك ${userLevel}، ` : ''}أنهيت ${doneCount} من ${texts.length}`
      : userLevel
        ? `مستواك ${userLevel}`
        : 'نصوص حسب المستوى';

  return (
    <Screen withNav>
      <Heading sub={sub}>القراءة</Heading>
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
            const done = Boolean(readingDone?.[t.id]);
            const trailing =
              done || level === 'all' ? (
                <Row style={styles.trailing}>
                  {done ? <Icon name="circle-check" size={18} color={Palette.lime} /> : null}
                  {level === 'all' ? <LevelBadge level={t.level} /> : null}
                </Row>
              ) : null;
            return (
              <ListRow
                key={t.id}
                first={i === 0}
                icon={c.icon}
                color={c.color}
                title={t.titleAr}
                subEn={t.title === t.titleAr ? undefined : t.title}
                meta={`${CATEGORIES[t.category] ?? t.category}، ${count} جمل`}
                trailing={trailing}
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
  trailing: { flexWrap: 'nowrap', gap: Spacing.sm },
});
