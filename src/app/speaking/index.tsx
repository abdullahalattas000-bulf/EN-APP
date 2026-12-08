import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AText, IconBubble, Screen } from '@/components/ui';
import { SCENARIOS } from '@/content/speaking';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { hasApiKey } from '@/lib/ai';
import { useAppState } from '@/lib/store';
import { sttSupported } from '@/lib/stt';

export default function SpeakingHome() {
  useAppState((s) => s.apiKey);
  const done = useAppState((s) => s.speakingDone ?? {});
  return (
    <Screen>
      <AText style={styles.muted}>
        تكلم بالمايك، و Claude يرد عليك بصوت مع النص مكتوب، ويصحح جملتك إذا فيها
        غلط، ويقترح عليك وش تقول.
      </AText>
      {!hasApiKey() ? (
        <Pressable onPress={() => router.push('/settings')} style={styles.note}>
          <AText style={{ color: Palette.yellow }}>
            ⚙️ المحادثة تحتاج مفتاح Claude. اضغط هنا تضيفه.
          </AText>
        </Pressable>
      ) : null}
      {!sttSupported() ? (
        <View style={styles.note}>
          <AText style={{ color: Colors.muted }}>
            🎙️ التعرف على الصوت يشتغل في متصفح Chrome أو Safari. هنا تقدر تكتب
            ردك أو تستخدم مايك الكيبورد.
          </AText>
        </View>
      ) : null}
      <View style={styles.grid}>
        {SCENARIOS.map((s) => (
          <Pressable
            key={s.id}
            style={styles.cell}
            onPress={() =>
              router.push({ pathname: '/speaking/[id]', params: { id: s.id } })
            }
          >
            <View style={[styles.tile, { backgroundColor: s.color }]}>
              <IconBubble icon={s.icon} />
              <AText style={[styles.title, { color: s.fg }]}>{s.titleAr}</AText>
              <AText style={[styles.sub, { color: s.fg }]}>{s.subAr}</AText>
              {done[s.id] ? (
                <AText style={[styles.sub, { color: s.fg }]}>
                  ✓ {done[s.id]} مرة
                </AText>
              ) : null}
            </View>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  muted: { color: Colors.muted, fontSize: 15 },
  note: {
    backgroundColor: Palette.surface,
    borderRadius: Radius.md,
    padding: Spacing.lg,
  },
  grid: { flexDirection: 'row-reverse', flexWrap: 'wrap', gap: Spacing.md },
  cell: { width: '47%', flexGrow: 1 },
  tile: {
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    gap: 2,
    minHeight: 150,
  },
  title: { fontSize: 18, fontWeight: '800', marginTop: Spacing.sm },
  sub: { fontSize: 13, opacity: 0.85 },
});
