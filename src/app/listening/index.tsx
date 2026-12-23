import { useMemo, useState } from 'react';
import { StyleSheet } from 'react-native';

import { Icon } from '@/components/icon';
import { LevelFilter } from '@/components/level-filter';
import { Heading, LevelBadge, ListGroup, ListRow, Row, Screen } from '@/components/ui';
import { categoryStyle } from '@/constants/categories';
import { Palette, Spacing } from '@/constants/theme';
import { LISTENING } from '@/content/listening';
import { CATEGORIES } from '@/content/reading-texts';
import type { Level } from '@/lib/placement';
import { useAppState } from '@/lib/store';

export default function ListeningList() {
  const userLevel = useAppState((s) => s.level);
  const listeningDone = useAppState((s) => s.listeningDone);
  const [level, setLevel] = useState<Level | 'all'>(userLevel ?? 'all');
  const items = useMemo(() => (level === 'all' ? LISTENING : LISTENING.filter((t) => t.level === level)), [level]);
  const doneCount = useMemo(
    () => items.filter((l) => Boolean(listeningDone?.[l.id])).length,
    [items, listeningDone],
  );

  const sub =
    doneCount > 0
      ? `أنهيت ${doneCount} من ${items.length}`
      : 'الكلمة اللي تنقال تتظلل. اضغط أي كلمة تترجمها، وبعدها جاوب أسئلة الفهم.';

  return (
    <Screen withNav>
      <Heading sub={sub}>الاستماع</Heading>
      <LevelFilter value={level} onChange={setLevel} mine={userLevel} />
      <ListGroup>
        {items.map((l, i) => {
          const c = categoryStyle(l.category);
          const done = Boolean(listeningDone?.[l.id]);
          const trailing =
            done || level === 'all' ? (
              <Row style={styles.trailing}>
                {done ? <Icon name="circle-check" size={18} color={Palette.lime} /> : null}
                {level === 'all' ? <LevelBadge level={l.level} /> : null}
              </Row>
            ) : null;
          return (
            <ListRow
              key={l.id}
              first={i === 0}
              icon={c.icon}
              color={c.color}
              title={l.titleAr}
              subEn={l.title}
              meta={`${l.kind === 'dialogue' ? 'محادثة' : 'مقطع'}، ${CATEGORIES[l.category] ?? l.category}`}
              trailing={trailing}
              href={{ pathname: '/listening/[id]', params: { id: l.id } }}
            />
          );
        })}
      </ListGroup>
    </Screen>
  );
}

const styles = StyleSheet.create({
  trailing: { flexWrap: 'nowrap', gap: Spacing.sm },
});
