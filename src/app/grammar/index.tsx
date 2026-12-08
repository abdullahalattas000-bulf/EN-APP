import { Link } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import {
  AText,
  Chip,
  EText,
  Heading,
  LevelBadge,
  Row,
  Screen,
} from '@/components/ui';
import { GRAMMAR } from '@/content/grammar';
import {
  Colors,
  LevelColors,
  Palette,
  Radius,
  Spacing,
} from '@/constants/theme';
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
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
      >
        <Chip
          label="الكل"
          selected={level === 'all'}
          onPress={() => setLevel('all')}
        />
        {available.map((l) => (
          <Chip
            key={l}
            label={l === userLevel ? `${l} ★` : l}
            selected={level === l}
            onPress={() => setLevel(l)}
          />
        ))}
      </ScrollView>

      {lessons.map((g) => {
        const c = LevelColors[g.level];
        const score = done[g.id];
        return (
          <Link
            key={g.id}
            href={{ pathname: '/grammar/[id]', params: { id: g.id } }}
            asChild
          >
            <Pressable>
              <View style={[styles.item, { backgroundColor: c.bg }]}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <LevelBadge level={g.level} inverted />
                  {score !== undefined ? (
                    <View style={styles.done}>
                      <AText style={styles.doneText}>
                        ✓ {Math.round(score * 100)}٪
                      </AText>
                    </View>
                  ) : null}
                </Row>
                <AText style={[styles.titleAr, { color: c.fg }]}>
                  {g.titleAr}
                </AText>
                <EText style={[styles.titleEn, { color: c.fg }]}>
                  {g.title}
                </EText>
              </View>
            </Pressable>
          </Link>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: {
    flexDirection: 'row-reverse',
    gap: Spacing.sm,
    paddingVertical: 2,
    flexGrow: 1,
  },
  item: { borderRadius: Radius.lg, padding: Spacing.lg, gap: 2 },
  titleAr: { fontSize: 20, fontWeight: '800', marginTop: Spacing.sm },
  titleEn: { fontSize: 14, opacity: 0.8 },
  done: {
    backgroundColor: Palette.ink,
    borderRadius: Radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  doneText: { color: Palette.lime, fontSize: 13, fontWeight: '700' },
  muted: { color: Colors.muted },
});
