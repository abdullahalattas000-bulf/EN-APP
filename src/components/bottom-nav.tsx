import { router, usePathname, type Href } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/icon';
import { FontText } from '@/components/ui';
import { Colors, MaxContentWidth, Palette, Radius, Spacing } from '@/constants/theme';

const ITEMS: { href: Href; path: string; label: string; icon: IconName }[] = [
  { href: '/', path: '/', label: 'الرئيسية', icon: 'house' },
  { href: '/words', path: '/words', label: 'الكلمات', icon: 'whole-word' },
  { href: '/reading', path: '/reading', label: 'القراءة', icon: 'book-open' },
  { href: '/listening', path: '/listening', label: 'الاستماع', icon: 'headphones' },
  { href: '/cards', path: '/cards', label: 'الكاردز', icon: 'layers' },
];

/** Screens that show the bottom nav (the placement test hides it so it never covers answers). */
export const NAV_PATHS = ['/', '/words', '/reading', '/listening', '/cards'];

/** Bottom navigation: every item keeps its label, so nobody has to guess an icon. */
export function BottomNav() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  if (!NAV_PATHS.includes(pathname)) return null;

  return (
    <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, Spacing.sm) }]}>
      <View style={styles.bar}>
        {ITEMS.map((item) => {
          const active = pathname === item.path;
          const color = active ? Palette.white : Colors.muted;
          return (
            <Pressable
              key={item.path}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={item.label}
              onPress={() => !active && router.navigate(item.href)}
              style={styles.item}>
              <View style={[styles.pill, active && styles.pillActive]}>
                <Icon name={item.icon} size={22} color={color} />
              </View>
              <FontText numberOfLines={1} style={[styles.label, { color }, active && { fontWeight: '600' }]}>
                {item.label}
              </FontText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    backgroundColor: Palette.surface,
    borderTopLeftRadius: Radius.lg,
    borderTopRightRadius: Radius.lg,
    borderTopWidth: 1,
    borderColor: Palette.surface2,
    paddingTop: Spacing.sm,
    paddingHorizontal: Spacing.sm,
  },
  bar: { flexDirection: 'row-reverse', width: '100%', maxWidth: MaxContentWidth },
  item: { flex: 1, alignItems: 'center', gap: 2 },
  pill: { width: 56, height: 32, borderRadius: Radius.pill, alignItems: 'center', justifyContent: 'center' },
  pillActive: { backgroundColor: Palette.purple },
  label: { fontSize: 12, lineHeight: 20 },
});
