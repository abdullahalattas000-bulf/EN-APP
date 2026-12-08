import type { ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextProps,
  type ViewStyle,
} from 'react-native';

import { Colors, MaxContentWidth, Radius, Spacing } from '@/constants/theme';

/** Arabic UI text: right-aligned, RTL. */
export function AText({ style, ...props }: TextProps) {
  return <Text {...props} style={[styles.ar, style]} />;
}

/** English text: left-aligned, LTR. */
export function EText({ style, ...props }: TextProps) {
  return <Text {...props} style={[styles.en, style]} />;
}

export function Screen({ children, scroll = true }: { children: ReactNode; scroll?: boolean }) {
  const inner = <View style={styles.inner}>{children}</View>;
  if (!scroll) return <View style={styles.screen}>{inner}</View>;
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
      {inner}
    </ScrollView>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

/** Row that reads right-to-left, for Arabic layouts. */
export function Row({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.row, style]}>{children}</View>;
}

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export function Button({
  title,
  onPress,
  variant = 'primary',
  disabled,
  loading,
  style,
  small,
}: {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  small?: boolean;
}) {
  const v = buttonVariants[variant];
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        small && styles.buttonSmall,
        { backgroundColor: v.bg, borderColor: v.border },
        (pressed || disabled) && { opacity: disabled ? 0.45 : 0.75 },
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={v.fg} />
      ) : (
        <Text style={[styles.buttonText, small && styles.buttonTextSmall, { color: v.fg }]}>{title}</Text>
      )}
    </Pressable>
  );
}

const buttonVariants: Record<ButtonVariant, { bg: string; fg: string; border: string }> = {
  primary: { bg: Colors.primary, fg: '#fff', border: Colors.primary },
  secondary: { bg: Colors.primarySoft, fg: Colors.primary, border: Colors.primarySoft },
  ghost: { bg: 'transparent', fg: Colors.primary, border: Colors.border },
  danger: { bg: Colors.dangerSoft, fg: Colors.danger, border: Colors.dangerSoft },
};

export function Chip({ label, selected, onPress }: { label: string; selected?: boolean; onPress?: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, selected && { backgroundColor: Colors.primary, borderColor: Colors.primary }]}>
      <Text style={[styles.chipText, selected && { color: '#fff' }]}>{label}</Text>
    </Pressable>
  );
}

export function LevelBadge({ level }: { level: string }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{level}</Text>
    </View>
  );
}

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.bg },
  scrollContent: { flexGrow: 1 },
  inner: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', padding: Spacing.lg, gap: Spacing.lg },
  ar: { color: Colors.text, textAlign: 'right', writingDirection: 'rtl', fontSize: 16, lineHeight: 26 },
  en: { color: Colors.text, textAlign: 'left', writingDirection: 'ltr', fontSize: 18, lineHeight: 30 },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.sm,
  },
  row: { flexDirection: 'row-reverse', alignItems: 'center', gap: Spacing.sm, flexWrap: 'wrap' },
  button: {
    borderRadius: Radius.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    minHeight: 46,
  },
  buttonSmall: { paddingVertical: Spacing.xs + 2, paddingHorizontal: Spacing.md, minHeight: 34 },
  buttonText: { fontSize: 16, fontWeight: '600' },
  buttonTextSmall: { fontSize: 14 },
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  chipText: { color: Colors.text, fontSize: 14 },
  badge: { backgroundColor: Colors.primarySoft, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 2 },
  badgeText: { color: Colors.primary, fontWeight: '700', fontSize: 13 },
});
