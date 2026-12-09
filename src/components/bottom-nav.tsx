import { router, usePathname, type Href } from 'expo-router';
import { FontText } from '@/components/ui';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Palette, Radius, Spacing } from '@/constants/theme';

const ITEMS: { href: Href; path: string; label: string; icon: string }[] = [
  { href: '/', path: '/', label: 'الرئيسية', icon: '🏠' },
  { href: '/reading', path: '/reading', label: 'القراءة', icon: '📖' },
  { href: '/cards', path: '/cards', label: 'الكاردز', icon: '🃏' },
  { href: '/lists', path: '/lists', label: 'قوائمي', icon: '🗂️' },
  { href: '/placement', path: '/placement', label: 'مستواي', icon: '🎯' },
];

/** Screens that show the floating nav (the placement test hides it so it never covers answers). */
export const NAV_PATHS = ['/', '/reading', '/cards', '/lists'];

/** Floating rounded bottom navigation bar. */
export function BottomNav() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  if (!NAV_PATHS.includes(pathname)) return null;

  return (
    <View pointerEvents="box-none" style={[styles.wrap, { bottom: Math.max(insets.bottom, Spacing.md) }]}>
      <View style={styles.bar}>
        {ITEMS.map((item) => {
          const active = pathname === item.path;
          return (
            <Pressable
              key={item.path}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={item.label}
              onPress={() => !active && router.navigate(item.href)}
              style={[styles.item, active && styles.itemActive]}>
              <FontText script="ar" style={styles.icon}>{item.icon}</FontText>
              {active ? <FontText script="ar" style={styles.label}>{item.label}</FontText> : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, alignItems: 'center', paddingHorizontal: Spacing.lg },
  bar: {
    flexDirection: 'row-reverse',
    backgroundColor: '#1F1F24',
    borderRadius: Radius.pill,
    padding: 6,
    gap: 4,
    borderWidth: 1,
    borderColor: '#34343C',
    shadowColor: '#000',
    shadowOpacity: 0.5,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 12,
  },
  item: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
    height: 48,
    minWidth: 48,
    paddingHorizontal: 14,
    borderRadius: Radius.pill,
    justifyContent: 'center',
  },
  itemActive: { backgroundColor: Palette.yellow },
  icon: { fontSize: 18 },
  label: { color: Palette.ink, fontWeight: '800', fontSize: 14 },
});
