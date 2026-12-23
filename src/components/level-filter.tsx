import { Pressable, StyleSheet, View } from 'react-native';

import { FontText } from '@/components/ui';
import { Colors, Palette, Radius } from '@/constants/theme';
import { LEVELS, type Level } from '@/lib/placement';

/** All levels in one row that always fits the screen. The learner's own level has an outline. */
export function LevelFilter<T extends Level | 'all'>({
  value,
  onChange,
  mine,
  levels = LEVELS,
  withAll = true,
}: {
  value: T;
  onChange: (level: T) => void;
  mine: Level | null;
  levels?: readonly Level[];
  withAll?: boolean;
}) {
  const items = (withAll ? ['all', ...levels] : [...levels]) as T[];
  return (
    <View style={styles.row}>
      {items.map((l) => {
        const selected = l === value;
        return (
          <Pressable
            key={l}
            onPress={() => onChange(l)}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            accessibilityLabel={l === 'all' ? 'كل المستويات' : l === mine ? `${l}، مستواك` : l}
            style={[styles.item, l === mine && styles.mine, selected && styles.selected]}>
            <FontText style={[styles.text, selected && styles.textSelected]}>{l === 'all' ? 'الكل' : l}</FontText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row-reverse', gap: 6 },
  item: {
    flex: 1,
    height: 42,
    borderRadius: Radius.sm + 2,
    borderWidth: 1.5,
    borderColor: Palette.surface,
    backgroundColor: Palette.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mine: { borderColor: Palette.lavender },
  selected: { backgroundColor: Palette.purple, borderColor: Palette.purple },
  text: { fontSize: 14, lineHeight: 22, color: Colors.muted, fontWeight: '500' },
  textSelected: { color: Palette.white, fontWeight: '600' },
});
