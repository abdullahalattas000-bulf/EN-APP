import { useMemo, useState } from 'react';

import { LevelFilter } from '@/components/level-filter';
import { Heading, LevelBadge, ListGroup, ListRow, Screen } from '@/components/ui';
import { categoryStyle } from '@/constants/categories';
import { LISTENING } from '@/content/listening';
import { CATEGORIES } from '@/content/reading-texts';
import type { Level } from '@/lib/placement';
import { useAppState } from '@/lib/store';

export default function ListeningList() {
  const userLevel = useAppState((s) => s.level);
  const [level, setLevel] = useState<Level | 'all'>(userLevel ?? 'all');
  const items = useMemo(() => (level === 'all' ? LISTENING : LISTENING.filter((t) => t.level === level)), [level]);

  return (
    <Screen>
      <Heading sub="الكلمة اللي تنقال تتظلل. اضغط أي كلمة تترجمها، وبعدها جاوب أسئلة الفهم.">الاستماع</Heading>
      <LevelFilter value={level} onChange={setLevel} mine={userLevel} />
      <ListGroup>
        {items.map((t, i) => {
          const c = categoryStyle(t.category);
          return (
            <ListRow
              key={t.id}
              first={i === 0}
              icon={c.icon}
              color={c.color}
              title={t.titleAr}
              subEn={t.title}
              meta={`${t.kind === 'dialogue' ? 'محادثة' : 'مقطع'}، ${CATEGORIES[t.category] ?? t.category}`}
              trailing={level === 'all' ? <LevelBadge level={t.level} /> : null}
              href={{ pathname: '/listening/[id]', params: { id: t.id } }}
            />
          );
        })}
      </ListGroup>
    </Screen>
  );
}
