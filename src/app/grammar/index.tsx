import { useMemo, useState } from 'react';

import { LevelFilter } from '@/components/level-filter';
import { Heading, LevelBadge, ListGroup, ListRow, ProgressBar, Screen } from '@/components/ui';
import { GRAMMAR } from '@/content/grammar';
import { LevelColors, Palette } from '@/constants/theme';
import { LEVELS, type Level } from '@/lib/placement';
import { useAppState } from '@/lib/store';

export default function GrammarList() {
  const userLevel = useAppState((s) => s.level);
  const done = useAppState((s) => s.grammarDone ?? {});
  const available = LEVELS.filter((l) => GRAMMAR.some((g) => g.level === l));
  const [level, setLevel] = useState<Level | 'all'>(
    userLevel && available.includes(userLevel) ? userLevel : 'all',
  );
  const lessons = useMemo(
    () =>
      level === 'all' ? GRAMMAR : GRAMMAR.filter((g) => g.level === level),
    [level],
  );
  const finished = GRAMMAR.filter((g) => done[g.id] !== undefined).length;

  return (
    <Screen>
      <Heading sub={`خلصت ${finished} من ${GRAMMAR.length} درس`}>
        القواعد
      </Heading>
      <LevelFilter value={level} onChange={setLevel} mine={userLevel} levels={available} />

      <ProgressBar value={finished / GRAMMAR.length} color={Palette.lime} />
      <ListGroup>
        {lessons.map((g, i) => {
          const score = done[g.id];
          return (
            <ListRow
              key={g.id}
              first={i === 0}
              icon={score !== undefined ? 'check' : 'blocks'}
              color={score !== undefined ? Palette.lime : LevelColors[g.level].bg}
              title={g.titleAr}
              subEn={g.title}
              meta={score !== undefined ? `خلصته، نتيجتك ${Math.round(score * 100)}٪` : undefined}
              trailing={level === 'all' ? <LevelBadge level={g.level} /> : null}
              href={{ pathname: '/grammar/[id]', params: { id: g.id } }}
            />
          );
        })}
      </ListGroup>
    </Screen>
  );
}
