import { Link, router, type Href } from 'expo-router';
import type { ReactNode, Ref } from 'react';
import {
  ActivityIndicator,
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
import { Colors, LevelColors, MaxContentWidth, NavClearance, Palette, Radius, Spacing, tint } from '@/constants/theme';

import { Icon, type IconName } from './icon';

/** iOS / Android: pick the font file for the style's weight (web uses one CSS family). */
export function withFont(style: StyleProp<TextStyle>): StyleProp<TextStyle> {
  if (USES_FONT_FACE) return style;
  const flat = StyleSheet.flatten(style) ?? {};
  if (flat.fontFamily) return style;
  return [style, { fontFamily: fontFor(flat.fontWeight), fontWeight: 'normal' }];
}

/** Plain text in the app font. */
export function FontText({ style, ...props }: TextProps) {
  return <Text {...props} style={withFont(style)} />;
}

/** Arabic UI text: right-aligned, RTL. */
export function AText({ style, ...props }: TextProps) {
  return <Text {...props} style={withFont([styles.ar, style])} />;
}

/** English text: left-aligned, LTR. */
export function EText({ style, ...props }: TextProps) {
  return <Text {...props} style={withFont([styles.en, style])} />;
}

/** Big screen heading with one quiet line under it. */
export function Heading({ children, sub }: { children: ReactNode; sub?: ReactNode }) {
  return (
    <View style={{ gap: 2, flexShrink: 1 }}>
      <AText accessibilityRole="header" style={styles.heading}>{children}</AText>
      {sub ? <AText style={styles.headingSub}>{sub}</AText> : null}
    </View>
  );
}

/** English title of a text or clip, with its level. */
export function TitleRow({ title, level }: { title: string; level: string }) {
  return (
    <View style={styles.titleRow}>
      <EText style={styles.titleEn}>{title}</EText>
      <LevelBadge level={level} />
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
  /** Top-level screen: no header above it, bottom nav below it. */
  withNav?: boolean;
}) {
  const insets = useSafeAreaInsets();
  const inner = (
    <View style={[styles.inner, withNav && { paddingBottom: NavClearance, paddingTop: insets.top + Spacing.xl }]}>
      {children}
    </View>
  );
  if (!scroll) return <View style={styles.screen}>{inner}</View>;
  return (
    <ScrollView ref={scrollRef} style={styles.screen} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
      {inner}
    </ScrollView>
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

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'light' | 'dark' | 'accent';

export function Button({
  title,
  onPress,
  variant = 'primary',
  disabled,
  loading,
  style,
  small,
  icon,
}: {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  small?: boolean;
  /** Shown before the title (on its right). */
  icon?: IconName;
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
        <>
          {icon ? <Icon name={icon} size={small ? 16 : 19} color={v.fg} /> : null}
          <Text style={withFont([styles.buttonText, small && styles.buttonTextSmall, { color: v.fg }])}>{title}</Text>
        </>
      )}
    </Pressable>
  );
}

/** Round icon-only button. `label` is what screen readers say. */
export function IconButton({
  icon,
  label,
  onPress,
  variant = 'secondary',
  size = 42,
  disabled,
}: {
  icon: IconName;
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: number;
  disabled?: boolean;
}) {
  const v = buttonVariants[variant];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      disabled={disabled}
      hitSlop={4}
      style={({ pressed }) => [
        styles.iconButton,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: v.bg, borderColor: v.border },
        (pressed || disabled) && { opacity: disabled ? 0.4 : 0.8 },
      ]}>
      <Icon name={icon} size={Math.round(size * 0.46)} color={v.fg} />
    </Pressable>
  );
}

const buttonVariants: Record<ButtonVariant, { bg: string; fg: string; border: string }> = {
  primary: { bg: Palette.purple, fg: Palette.white, border: Palette.purple },
  secondary: { bg: Palette.surface2, fg: Palette.white, border: Palette.surface2 },
  ghost: { bg: 'transparent', fg: Palette.white, border: Palette.line },
  danger: { bg: Colors.dangerSoft, fg: Palette.coral, border: Colors.dangerSoft },
  /** White button, for use on coloured cards. */
  light: { bg: Palette.white, fg: Palette.ink, border: Palette.white },
  /** Dark text on a light accent; the caller sets the background. */
  accent: { bg: Palette.lime, fg: Palette.ink, border: Palette.lime },
  /** Dark button, for use on coloured cards. */
  dark: { bg: Palette.ink, fg: Palette.white, border: Palette.ink },
};

export function Chip({
  label,
  selected,
  onPress,
  selectedColor = Palette.purple,
  icon,
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  selectedColor?: string;
  icon?: IconName;
}) {
  const dark = selectedColor === Palette.purple || selectedColor === Palette.ink;
  const fg = !selected ? Colors.text : dark ? Palette.white : Palette.ink;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      style={[styles.chip, selected && { backgroundColor: selectedColor, borderColor: selectedColor }]}>
      {icon ? <Icon name={icon} size={15} color={fg} /> : null}
      <Text style={withFont([styles.chipText, { color: fg }, selected && { fontWeight: '600' }])}>{label}</Text>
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
      <Text style={withFont([styles.badgeText, { color: fg }])}>{level}</Text>
    </View>
  );
}

/** Icon on a dark tint of its colour. `solid` fills the tile with the colour itself. */
export function IconTile({ icon, color, size = 44, solid }: { icon: IconName; color: string; size?: number; solid?: boolean }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.32),
        backgroundColor: solid ? color : tint(color),
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Icon name={icon} size={Math.round(size * 0.48)} color={solid ? Palette.ink : color === Palette.purple ? Palette.lavender : color} />
    </View>
  );
}

/** One surface holding rows that belong together, with thin lines between them. */
export function ListGroup({ children }: { children: ReactNode }) {
  return <View style={styles.group}>{children}</View>;
}

/** Tappable row: icon, Arabic title, a second line, then anything extra and a chevron. */
export function ListRow({
  icon,
  color,
  title,
  sub,
  subEn,
  meta,
  trailing,
  first,
  href,
  accessibilityLabel,
}: {
  icon: IconName;
  color: string;
  title: string;
  /** Arabic second line. */
  sub?: string;
  /** English second line (left-to-right text, kept on the right side). */
  subEn?: string;
  /** Small quiet Arabic line under the rest. */
  meta?: string;
  trailing?: ReactNode;
  /** No line above the first row. */
  first?: boolean;
  href: Href;
  accessibilityLabel?: string;
}) {
  // The styled View sits inside the Pressable because Link's asChild does not support a style function.
  return (
    <Link href={href} asChild>
      <Pressable accessibilityLabel={accessibilityLabel}>
        {({ pressed }) => (
          <View style={[styles.listRow, !first && styles.listLine, pressed && { backgroundColor: Palette.surface2 }]}>
            <IconTile icon={icon} color={color} />
            <View style={{ flex: 1, gap: 1 }}>
              <AText style={styles.listTitle}>{title}</AText>
              {subEn ? <EText style={styles.listSubEn}>{subEn}</EText> : null}
              {sub ? <AText style={styles.listSub}>{sub}</AText> : null}
              {meta ? <AText style={styles.listMeta}>{meta}</AText> : null}
            </View>
            {trailing}
            <Icon name="chevron-left" size={18} color={Colors.muted} />
          </View>
        )}
      </Pressable>
    </Link>
  );
}

/** Quiet tappable notice, e.g. "add your Claude key". */
export function Notice({ icon, text, onPress }: { icon: IconName; text: string; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} disabled={!onPress} accessibilityRole={onPress ? 'button' : undefined} style={styles.notice}>
      <Icon name={icon} size={20} color={Palette.yellow} />
      <AText style={styles.noticeText}>{text}</AText>
      {onPress ? <Icon name="chevron-left" size={18} color={Palette.yellow} /> : null}
    </Pressable>
  );
}

/** Card title with a small icon, for sections inside a page. */
export function CardTitle({ icon, color = Palette.lavender, children }: { icon?: IconName; color?: string; children: ReactNode }) {
  return (
    <View style={styles.cardTitleRow}>
      {icon ? <Icon name={icon} size={20} color={color} /> : null}
      <AText style={styles.cardTitle}>{children}</AText>
    </View>
  );
}

/** English line marked right or wrong, for mistakes and their fixes. */
export function Mark({ ok, text }: { ok: boolean; text: string }) {
  const color = ok ? Palette.lime : Palette.coral;
  return (
    <View style={styles.mark} accessible accessibilityLabel={`${ok ? 'صح' : 'غلط'}: ${text}`}>
      <View style={{ paddingTop: 5 }}>
        <Icon name={ok ? 'check' : 'x'} size={16} color={color} />
      </View>
      <EText style={[styles.markText, { color }, ok ? { fontWeight: '600' } : { textDecorationLine: 'line-through' }]}>{text}</EText>
    </View>
  );
}

/** Thin progress bar that fills from the right, like the Arabic layout around it. */
export function ProgressBar({ value, color, track = Palette.surface2 }: { value: number; color: string; track?: string }) {
  return (
    <View style={[styles.track, { backgroundColor: track }]}>
      <View style={{ width: `${Math.min(100, Math.max(0, value * 100))}%`, height: '100%', borderRadius: 4, backgroundColor: color }} />
    </View>
  );
}

/** Shown when the device voice did not play (muted, no voices, blocked). */
export function AudioWarning({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <View accessibilityRole="alert" style={styles.warning}>
      <Icon name="volume-x" size={18} color={Palette.coral} />
      <AText style={{ color: Palette.coral, fontSize: 15, flex: 1 }}>{message}</AText>
    </View>
  );
}

/** Empty state for a missing item (deleted text, bad link): always offers a way out. */
export function NotFound({ message, listHref, listTitle }: { message: string; listHref: Href; listTitle: string }) {
  return (
    <Screen>
      <Card style={{ alignItems: 'center', padding: Spacing.xxl, gap: Spacing.md }}>
        <IconTile icon="search" color={Palette.lavender} size={64} />
        <AText style={{ fontSize: 18, fontWeight: '700', textAlign: 'center' }}>{message}</AText>
        <AText style={{ color: Colors.muted, textAlign: 'center' }}>يمكن انحذف أو الرابط قديم.</AText>
        <Button title={listTitle} onPress={() => router.replace(listHref)} style={{ alignSelf: 'stretch' }} />
        <Button variant="ghost" icon="house" title="الرئيسية" onPress={() => router.replace('/')} style={{ alignSelf: 'stretch' }} />
      </Card>
    </Screen>
  );
}

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.bg },
  scrollContent: { flexGrow: 1 },
  inner: { width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center', padding: Spacing.lg, gap: Spacing.lg },
  ar: { color: Colors.text, textAlign: 'right', writingDirection: 'rtl', fontSize: 16, lineHeight: 27 },
  en: { color: Colors.text, textAlign: 'left', writingDirection: 'ltr', fontSize: 18, lineHeight: 30 },
  heading: { fontSize: 30, lineHeight: 44, fontWeight: '700' },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  titleEn: { flex: 1, fontSize: 26, lineHeight: 36, fontWeight: '700' },
  headingSub: { fontSize: 15, lineHeight: 24, color: Colors.muted },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg + 2,
    gap: Spacing.sm,
  },
  row: { flexDirection: 'row-reverse', alignItems: 'center', gap: Spacing.sm, flexWrap: 'wrap' },
  button: {
    flexDirection: 'row-reverse',
    gap: Spacing.sm,
    borderRadius: Radius.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    minHeight: 52,
  },
  buttonSmall: { paddingVertical: Spacing.xs + 2, paddingHorizontal: 14, minHeight: 40, borderRadius: Radius.sm + 2, gap: 6 },
  buttonText: { fontSize: 16, lineHeight: 26, fontWeight: '600', textAlign: 'center' },
  buttonTextSmall: { fontSize: 14, lineHeight: 22 },
  iconButton: { alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  chip: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Palette.surface2,
    backgroundColor: Palette.surface2,
    paddingVertical: 7,
    paddingHorizontal: 12,
  },
  chipText: { fontSize: 14, lineHeight: 22 },
  badge: { borderRadius: 8, paddingHorizontal: 9, paddingVertical: 2 },
  badgeText: { fontWeight: '700', fontSize: 13, lineHeight: 20 },
  group: { backgroundColor: Colors.card, borderRadius: Radius.lg, overflow: 'hidden' },
  listRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: Spacing.md, paddingVertical: 14, paddingHorizontal: Spacing.lg },
  listLine: { borderTopWidth: 1, borderTopColor: Palette.surface2 },
  listTitle: { fontSize: 17, lineHeight: 27, fontWeight: '600' },
  listSub: { fontSize: 14, lineHeight: 22, color: Colors.muted },
  listSubEn: { fontSize: 14, lineHeight: 22, color: Colors.muted, textAlign: 'right' },
  listMeta: { fontSize: 13, lineHeight: 21, color: Colors.muted },
  notice: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: tint(Palette.yellow),
    borderRadius: Radius.md,
    padding: Spacing.lg,
  },
  noticeText: { flex: 1, color: Palette.yellow, fontSize: 15, lineHeight: 24 },
  cardTitleRow: { flexDirection: 'row-reverse', alignItems: 'center', gap: Spacing.sm },
  cardTitle: { fontSize: 18, lineHeight: 28, fontWeight: '600', flexShrink: 1 },
  track: { height: 8, borderRadius: 4, overflow: 'hidden', flexDirection: 'row-reverse' },
  mark: { flexDirection: 'row', gap: Spacing.sm },
  markText: { flex: 1, fontSize: 16, lineHeight: 26 },
  warning: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.dangerSoft,
    borderRadius: Radius.md,
    padding: Spacing.md,
  },
});
