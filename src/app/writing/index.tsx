import { router, type Href } from 'expo-router';
import { StyleSheet } from 'react-native';

import type { IconName } from '@/components/icon';
import { AText, Heading, ListGroup, ListRow, Notice, Screen } from '@/components/ui';
import { Colors, Palette } from '@/constants/theme';
import { hasApiKey } from '@/lib/ai';
import { useAppState } from '@/lib/store';

const MODES: { title: string; sub: string; icon: IconName; color: string; href: Href }[] = [
  { title: 'كتابة حرة', sub: 'موضوع حسب مستواك، والذكاء الاصطناعي يصحح لك', icon: 'pencil-line', color: Palette.coral, href: '/writing/free' },
  { title: 'إملاء من السماع', sub: 'تسمع جملة وتكتبها، ونقارن كلمة بكلمة', icon: 'headphones', color: Palette.sky, href: '/writing/dictation' },
  { title: 'Pop Quiz', sub: '5 أسئلة سريعة من كلماتك', icon: 'zap', color: Palette.yellow, href: '/writing/quiz' },
];

export default function WritingHome() {
  const history = useAppState((s) => s.writing);
  useAppState((s) => s.apiKey); // re-render when the key changes
  return (
    <Screen>
      <Heading sub="اكتب، اسمع واكتب، أو اختبر نفسك">الكتابة</Heading>
      <ListGroup>
        {MODES.map((m, i) => (
          <ListRow key={m.title} first={i === 0} icon={m.icon} color={m.color} title={m.title} sub={m.sub} href={m.href} />
        ))}
      </ListGroup>
      {!hasApiKey() ? (
        <Notice icon="key-round" text="التصحيح بالذكاء الاصطناعي يحتاج مفتاح Claude. اضغط هنا تضيفه." onPress={() => router.push('/settings')} />
      ) : null}
      {history.length ? (
        <AText style={styles.muted}>كتبت {history.length} نص قبل.</AText>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  muted: { color: Colors.muted, fontSize: 14 },
});
