import { router } from 'expo-router';

import { Heading, ListGroup, ListRow, Notice, Screen } from '@/components/ui';
import { SCENARIOS } from '@/content/speaking';
import { hasApiKey } from '@/lib/ai';
import { useAppState } from '@/lib/store';
import { sttSupported } from '@/lib/stt';

export default function SpeakingHome() {
  useAppState((s) => s.apiKey);
  const done = useAppState((s) => s.speakingDone ?? {});
  return (
    <Screen>
      <Heading sub="تكلم بالمايك، و Claude يرد بصوت ويصحح جملتك ويقترح عليك وش تقول.">المحادثة</Heading>
      {!hasApiKey() ? (
        <Notice icon="key-round" text="المحادثة تحتاج مفتاح Claude. اضغط هنا تضيفه." onPress={() => router.push('/settings')} />
      ) : null}
      {!sttSupported() ? (
        <Notice icon="mic" text="التعرف على الصوت يشتغل في متصفح Chrome أو Safari. هنا تقدر تكتب ردك أو تستخدم مايك الكيبورد." />
      ) : null}
      <ListGroup>
        {SCENARIOS.map((s, i) => (
          <ListRow
            key={s.id}
            first={i === 0}
            icon={s.icon}
            color={s.color}
            title={s.titleAr}
            sub={s.subAr}
            meta={done[s.id] ? `سويتها ${done[s.id]} مرة` : undefined}
            href={{ pathname: '/speaking/[id]', params: { id: s.id } }}
          />
        ))}
      </ListGroup>
    </Screen>
  );
}
