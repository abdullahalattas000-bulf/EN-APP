import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AText, IconButton } from '@/components/ui';
import { Colors, MaxContentWidth, Spacing } from '@/constants/theme';

/** Header for inner screens, laid out right-to-left: back on the right, title in the middle. */
export function AppHeader({ title, canGoBack, onBack }: { title: string; canGoBack: boolean; onBack: () => void }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.wrap, { paddingTop: insets.top + Spacing.sm }]}>
      <View style={styles.bar}>
        {canGoBack ? (
          <IconButton icon="chevron-right" label="رجوع" onPress={onBack} />
        ) : (
          // Opened from a link or after a refresh: no history, so offer the home screen instead.
          <IconButton icon="house" label="الرئيسية" onPress={() => router.replace('/')} />
        )}
        <AText accessibilityRole="header" numberOfLines={1} style={styles.title}>
          {title}
        </AText>
        <View style={styles.side} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: Colors.bg, paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xs },
  bar: { flexDirection: 'row-reverse', alignItems: 'center', gap: Spacing.md, width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', minHeight: 44 },
  title: { flex: 1, textAlign: 'center', fontSize: 17, lineHeight: 28, fontWeight: '600' },
  side: { width: 42 },
});
