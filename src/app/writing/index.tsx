import { router, type Href } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AText, IconBubble, Screen } from '@/components/ui';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { hasApiKey } from '@/lib/ai';
import { useAppState } from '@/lib/store';

const MODES: { title: string; sub: string; icon: string; color: string; fg: string; href: Href }[] = [
  { title: 'كتابة حرة', sub: 'موضوع حسب مستواك، والذكاء الاصطناعي يصحح لك', icon: '✍️', color: Palette.coral, fg: Palette.ink, href: '/writing/free' },
  { title: 'إملاء من السماع', sub: 'تسمع جملة وتكتبها، ونقارن كلمة بكلمة', icon: '🎧', color: Palette.lime, fg: Palette.ink, href: '/writing/dictation' },
  { title: 'Pop Quiz', sub: '5 أسئلة سريعة من كلماتك', icon: '⚡', color: Palette.yellow, fg: Palette.ink, href: '/writing/quiz' },
];

export default function WritingHome() {
  const history = useAppState((s) => s.writing);
  useAppState((s) => s.apiKey); // re-render when the key changes
  return (
    <Screen>
      {MODES.map((m) => (
        <Pressable key={m.title} onPress={() => router.push(m.href)}>
          <View style={[styles.tile, { backgroundColor: m.color }]}>
            <IconBubble icon={m.icon} />
            <AText style={[styles.title, { color: m.fg }]}>{m.title}</AText>
            <AText style={{ color: m.fg, opacity: 0.8 }}>{m.sub}</AText>
          </View>
        </Pressable>
      ))}
      {!hasApiKey() ? (
        <Pressable onPress={() => router.push('/settings')} style={styles.note}>
          <AText style={styles.noteText}>⚙️ التصحيح بالذكاء الاصطناعي يحتاج مفتاح Claude. اضغط هنا تضيفه.</AText>
        </Pressable>
      ) : null}
      {history.length ? (
        <AText style={styles.muted}>كتبت {history.length} نص قبل.</AText>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  tile: { borderRadius: Radius.lg, padding: Spacing.xl, gap: 4 },
  title: { fontSize: 22, fontWeight: '800', marginTop: Spacing.sm },
  note: { backgroundColor: Palette.surface, borderRadius: Radius.md, padding: Spacing.lg },
  noteText: { color: Palette.yellow },
  muted: { color: Colors.muted, fontSize: 14 },
});
