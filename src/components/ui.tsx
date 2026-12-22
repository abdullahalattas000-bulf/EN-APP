import { router, type Href } from 'expo-router';
import { useHeaderHeight } from 'expo-router/react-navigation';
import type { ReactNode, Ref } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type ScrollViewInstance,
  type StyleProp,
  type TextProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fontFor, USES_FONT_FACE } from '@/lib/fonts';
import { Colors, LevelColors, MaxContentWidth, NavClearance, Palette, Radius, Spacing } from '@/constants/theme';

const ARABIC = /[\u0600-\u06FF]/;

/** iOS / Android: pick the Almarai or Inter file for the style's weight (web uses one CSS family). */
export function withFont(style: StyleProp<TextStyle>, script: 'ar' | 'en'): StyleProp<TextStyle> {
  if (USES_FONT_FACE) return style;
  const flat = StyleSheet.flatten(style) ?? {};
  if (flat.fontFamily) return style;
  return [style, { fontFamily: fontFor(flat.fontWeight, script), fontWeight: 'normal' }];
}

/** Plain text in the app font. `script` decides Arabic (Almarai) or English (Inter) on mobile. */
export function FontText({ style, script = 'en', ...props }: TextProps & { script?: 'ar' | 'en' }) {
  return <Text {...props} style={withFont(style, script)} />;
}

/** Arabic UI text: right-aligned, RTL. */
export function AText({ style, ...props }: TextProps) {
  return <Text {...props} style={withFont([styles.ar, style], 'ar')} />;
}

/** English text: left-aligned, LTR. */
export function EText({ style, ...props }: TextProps) {
  return <Text {...props} style={withFont([styles.en, style], 'en')} />;
}

/** Big bold screen heading, like the reference designs. */
export function Heading({ children, sub }: { children: ReactNode; sub?: ReactNode }) {
  return (
    <View style={{ gap: 2 }}>
      {sub ? <AText style={styles.headingSub}>{sub}</AText> : null}
      <AText style={styles.heading}>{children}</AText>
    </View>
  );
}

export function Screen({
  children,
  scroll = true,
  withNav = false,
  scrollRef,
}: {
  children: ReactNode;
  scroll?: boolean;
  scrollRef?: Ref<ScrollViewInstance>;
  /** Top-level screen: no header above it, floating nav below it. */
  withNav?: boolean;
}) {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const inner = (
    <View style={[styles.inner, withNav && { paddingBottom: NavClearance, paddingTop: insets.top + Spacing.xl }]}>
      {children}
    </View>
  );
  if (!scroll) return <View style={styles.screen}>{inner}</View>;
  return (
    // Android draws the app behind the keyboard, so make room for it or it covers the inputs.
    <KeyboardAvoidingView
      style={styles.screen}
      behavior="padding"
      enabled={Platform.OS === 'android'}
      keyboardVerticalOffset={headerHeight}>
      <ScrollView ref={scrollRef} style={styles.screen} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        {inner}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function Card({
  children,
  style,
  color,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  /** Accent background; omit for the dark surface. */
  color?: string;
}) {
  return <View style={[styles.card, color ? { backgroundColor: color, borderColor: color } : null, style]}>{children}</View>;
}

/** Row that reads right-to-left, for Arabic layouts. */
export function Row({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.row, style]}>{children}</View>;
}

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'light' | 'dark';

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
        (pressed || disabled) && { opacity: disabled ? 0.4 : 0.8 },
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={v.fg} />
      ) : (
        <Text style={withFont([styles.buttonText, small && styles.buttonTextSmall, { color: v.fg }], ARABIC.test(title) ? 'ar' : 'en')}>{title}</Text>
      )}
    </Pressable>
  );
}

const buttonVariants: Record<ButtonVariant, { bg: string; fg: string; border: string }> = {
  primary: { bg: Palette.purple, fg: Palette.white, border: Palette.purple },
  secondary: { bg: Palette.surface2, fg: Palette.white, border: Palette.surface2 },
  ghost: { bg: 'transparent', fg: Palette.white, border: Palette.line },
  danger: { bg: Colors.dangerSoft, fg: Palette.coral, border: Colors.dangerSoft },
  /** White pill, for use on coloured cards. */
  light: { bg: Palette.white, fg: Palette.ink, border: Palette.white },
  /** Black pill, for use on coloured cards. */
  dark: { bg: Palette.ink, fg: Palette.white, border: Palette.ink },
};

export function Chip({
  label,
  selected,
  onPress,
  selectedColor = Palette.purple,
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  selectedColor?: string;
}) {
  const dark = selectedColor === Palette.purple || selectedColor === Palette.ink;
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, selected && { backgroundColor: selectedColor, borderColor: selectedColor }]}>
      <Text style={withFont([styles.chipText, selected && { color: dark ? Palette.white : Palette.ink, fontWeight: '700' }], ARABIC.test(label) ? 'ar' : 'en')}>
        {label}
      </Text>
    </Pressable>
  );
}

/** Small pill showing a CEFR level in that level's colour. */
export function LevelBadge({ level, inverted }: { level: string; inverted?: boolean }) {
  const c = LevelColors[level] ?? { bg: Palette.purple, fg: Palette.white };
  const bg = inverted ? Palette.ink : c.bg;
  const fg = inverted ? Palette.white : c.fg;
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <Text style={withFont([styles.badgeText, { color: fg }], 'en')}>{level}</Text>
    </View>
  );
}

/** Small round icon bubble (black circle on coloured cards, like the references). */
export function IconBubble({ icon, style, textStyle }: { icon: string; style?: StyleProp<ViewStyle>; textStyle?: StyleProp<TextStyle> }) {
  return (
    <View style={[styles.bubble, style]}>
      <Text style={[{ fontSize: 18 }, textStyle]}>{icon}</Text>
    </View>
  );
}

/** Shown when the device voice did not play (muted, no voices, blocked). */
export function AudioWarning({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <View accessibilityRole="alert" style={{ backgroundColor: Colors.dangerSoft, borderRadius: Radius.md, padding: Spacing.md }}>
      <AText style={{ color: Palette.coral, fontSize: 15 }}>🔇 {message}</AText>
    </View>
  );
}

/** Empty state for a missing item (deleted text, bad link): always offers a way out. */
export function NotFound({ message, listHref, listTitle }: { message: string; listHref: Href; listTitle: string }) {
  return (
    <Screen>
      <Card style={{ alignItems: 'center', padding: Spacing.xxl, gap: Spacing.md }}>
        <Text style={{ fontSize: 44 }}>🔎</Text>
        <AText style={{ fontSize: 18, fontWeight: '700', textAlign: 'center' }}>{message}</AText>
        <AText style={{ color: Colors.muted, textAlign: 'center' }}>يمكن انحذف أو الرابط قديم.</AText>
        <Button title={listTitle} onPress={() => router.replace(listHref)} style={{ alignSelf: 'stretch' }} />
        <Button variant="ghost" title="🏠 الرئيسية" onPress={() => router.replace('/')} style={{ alignSelf: 'stretch' }} />
      </Card>
    </Screen>
  );
}

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.bg },
  scrollContent: { flexGrow: 1 },
  inner: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', padding: Spacing.lg, gap: Spacing.lg },
  ar: { color: Colors.text, textAlign: 'right', writingDirection: 'rtl', fontSize: 16, lineHeight: 26 },
  en: { color: Colors.text, textAlign: 'left', writingDirection: 'ltr', fontSize: 18, lineHeight: 30 },
  heading: { fontSize: 32, lineHeight: 44, fontWeight: '800' },
  headingSub: { fontSize: 15, color: Colors.muted },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg + 2,
    borderWidth: 1,
    borderColor: Colors.card,
    gap: Spacing.sm,
  },
  row: { flexDirection: 'row-reverse', alignItems: 'center', gap: Spacing.sm, flexWrap: 'wrap' },
  button: {
    borderRadius: Radius.pill,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    minHeight: 50,
  },
  buttonSmall: { paddingVertical: Spacing.xs + 2, paddingHorizontal: Spacing.lg, minHeight: 36 },
  buttonText: { fontSize: 16, fontWeight: '700' },
  buttonTextSmall: { fontSize: 14 },
  chip: {
    borderRadius: Radius.pill,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: 'transparent',
    paddingVertical: 7,
    paddingHorizontal: 16,
  },
  chipText: { color: Colors.text, fontSize: 14 },
  badge: { borderRadius: Radius.pill, paddingHorizontal: 12, paddingVertical: 3 },
  badgeText: { fontWeight: '800', fontSize: 13 },
  bubble: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Palette.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
