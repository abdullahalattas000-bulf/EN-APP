import { Link, router } from 'expo-router';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import {
  AText,
  Button,
  EText,
  Heading,
  LevelBadge,
  Row,
  Screen,
} from '@/components/ui';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { useAppState } from '@/lib/store';

export default function YouTubeList() {
  const videos = useAppState((s) => s.videos ?? []);
  return (
    <Screen>
      <Row style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <Heading sub="أي فيديو إنقليزي يصير درس">يوتيوب</Heading>
        <Button
          small
          title="+ أضف فيديو"
          onPress={() => router.push('/youtube/add')}
        />
      </Row>

      {videos.length === 0 ? (
        <View style={styles.empty}>
          <AText style={styles.emptyTitle}>كيف يشتغل؟</AText>
          <AText style={styles.emptyText}>1. انسخ رابط فيديو من يوتيوب.</AText>
          <AText style={styles.emptyText}>
            2. في يوتيوب اضغط «...المزيد» تحت الفيديو ثم «عرض النص» (Show
            transcript)، وانسخ النص كامل.
          </AText>
          <AText style={styles.emptyText}>
            3. الصقهم هنا، ويصير عندك ترجمة تمشي مع الفيديو، وتضغط أي كلمة
            تترجمها وتحفظها.
          </AText>
        </View>
      ) : null}

      {videos.map((v) => (
        <Link
          key={v.id}
          href={{ pathname: '/youtube/[id]', params: { id: v.id } }}
          asChild
        >
          <Pressable>
            <View style={styles.item}>
              <Image
                source={{
                  uri: `https://i.ytimg.com/vi/${v.videoId}/mqdefault.jpg`,
                }}
                style={styles.thumb}
              />
              <View style={{ padding: Spacing.lg, gap: 4 }}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <AText style={styles.meta}>
                    {v.cues.length ? `${v.cues.length} سطر` : 'بدون نص'}
                  </AText>
                  <LevelBadge level={v.level} />
                </Row>
                <EText style={styles.title}>{v.title}</EText>
              </View>
            </View>
          </Pressable>
        </Link>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  empty: {
    backgroundColor: Palette.coral,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    gap: Spacing.sm,
  },
  emptyTitle: { color: Palette.ink, fontSize: 20, fontWeight: '800' },
  emptyText: { color: Palette.ink, fontSize: 15 },
  item: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    overflow: 'hidden',
  },
  thumb: { width: '100%', aspectRatio: 16 / 9, backgroundColor: '#000' },
  title: { fontSize: 17, fontWeight: '700' },
  meta: { color: Colors.muted, fontSize: 13 },
});
