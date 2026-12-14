import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { InteractiveText } from '@/components/interactive-text';
import { AText, Button, Card, Chip, EText, Row, Screen, FontText } from '@/components/ui';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { diffWords, wordAccuracy } from '@/lib/compare';
import { pickDictation } from '@/lib/dictation';
import { speak } from '@/lib/speech';
import { saveDictationScore, useAppState } from '@/lib/store';
import { goBack } from '@/lib/nav';

const SPEEDS = [0.7, 0.85, 1];
const SPEED_LABEL: Record<number, string> = { 0.7: 'بطيء', 0.85: 'متوسط', 1: 'عادي' };

export default function Dictation() {
  const level = useAppState((s) => s.level) ?? 'A2';
  const items = useMemo(() => pickDictation(level), [level]);
  const [i, setI] = useState(0);
  const [typed, setTyped] = useState('');
  const [checked, setChecked] = useState(false);
  const [rate, setRate] = useState(0.85);
  const [scores, setScores] = useState<number[]>([]);
  const item = items[i];

  useEffect(() => {
    if (item) {
      const t = setTimeout(() => speak(item.en, { rate }), 400);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  if (!item) {
    const avg = scores.length ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 100) : 0;
    return (
      <Screen>
        <Card color={Palette.lime} style={{ alignItems: 'center', padding: Spacing.xxl }}>
          <EText style={[styles.big, { color: Palette.ink }]}>{avg}%</EText>
          <AText style={{ color: Palette.ink, textAlign: 'center' }}>متوسط دقتك في {scores.length} جمل</AText>
        </Card>
        <Button title="جولة ثانية" onPress={() => router.replace('/writing/dictation')} />
        <Button variant="ghost" title="رجوع" onPress={() => goBack('/writing')} />
      </Screen>
    );
  }

  const acc = checked ? wordAccuracy(item.en, typed) : 0;
  const check = () => {
    const a = wordAccuracy(item.en, typed);
    setChecked(true);
    setScores((s) => [...s, a]);
    saveDictationScore(item.id, a);
  };
  const next = () => {
    setTyped('');
    setChecked(false);
    setI((x) => x + 1);
  };

  return (
    <Screen>
      <Row style={{ justifyContent: 'space-between' }}>
        <AText style={styles.muted}>
          جملة {i + 1} من {items.length}
        </AText>
        <AText style={styles.muted}>مستوى {item.level}</AText>
      </Row>

      <Card color={Palette.purple} style={{ gap: Spacing.md }}>
        <AText style={{ color: Palette.white, fontWeight: '800', fontSize: 18 }}>اسمع واكتب اللي تسمعه</AText>
        <Row style={{ justifyContent: 'center' }}>
          <Button variant="light" title="🔊 اسمع" onPress={() => speak(item.en, { rate })} style={{ minWidth: 140 }} />
        </Row>
        <Row style={{ justifyContent: 'center' }}>
          {SPEEDS.map((s) => (
            <Chip key={s} label={SPEED_LABEL[s]} selected={rate === s} selectedColor={Palette.ink} onPress={() => setRate(s)} />
          ))}
        </Row>
      </Card>

      <Card>
        <AText style={styles.mutedSmall}>{checked ? 'الجملة:' : 'مكان الجملة (كل شريط كلمة):'}</AText>
        <InteractiveText
          paragraphs={[[{ en: item.en }]]}
          savedWords={new Set()}
          selection={null}
          onWordPress={() => {}}
          hidden={!checked}
          fontSize={19}
        />
        {checked && item.ar ? <AText style={styles.mutedSmall}>{item.ar}</AText> : null}
      </Card>

      <TextInput
        value={typed}
        onChangeText={setTyped}
        editable={!checked}
        multiline
        autoCapitalize="none"
        autoCorrect={false}
        spellCheck={false}
        placeholder="Type what you hear..."
        placeholderTextColor={Colors.muted}
        style={styles.input}
      />

      {checked ? (
        <Card>
          <AText style={[styles.h2, { color: acc >= 0.9 ? Palette.lime : acc >= 0.6 ? Palette.yellow : Palette.coral }]}>
            دقتك {Math.round(acc * 100)}%
          </AText>
          <AText style={styles.mutedSmall}>أخضر = صح · أحمر = فاتتك · مشطوب = زيادة أو غلط</AText>
          <FontText script="en" style={styles.diff}>
            {diffWords(item.en, typed).map((p, k) => (
              <FontText script="en" key={k} style={p.kind === 'ok' ? styles.ok : p.kind === 'missing' ? styles.missing : styles.wrong}>
                {p.text}{' '}
              </FontText>
            ))}
          </FontText>
        </Card>
      ) : null}

      {checked ? (
        <Button title={i + 1 === items.length ? 'النتيجة' : 'التالي ←'} onPress={next} />
      ) : (
        <View style={{ gap: Spacing.sm }}>
          <Button title="تحقق" onPress={check} disabled={!typed.trim()} />
          <Button variant="ghost" small title="تخطّي" onPress={next} />
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  h2: { fontSize: 18, fontWeight: '800' },
  big: { fontSize: 56, lineHeight: 64, fontWeight: '900', textAlign: 'center' },
  muted: { color: Colors.muted, fontSize: 14 },
  mutedSmall: { color: Colors.muted, fontSize: 13 },
  input: {
    backgroundColor: Palette.surface,
    color: Colors.text,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Palette.line,
    padding: Spacing.lg,
    fontSize: 19,
    minHeight: 90,
    textAlign: 'left',
    writingDirection: 'ltr',
  },
  diff: { fontSize: 19, lineHeight: 32, textAlign: 'left', writingDirection: 'ltr' },
  ok: { color: Palette.lime },
  missing: { color: Palette.ink, backgroundColor: Palette.coral, fontWeight: '800' },
  wrong: { color: Palette.coral, textDecorationLine: 'line-through' },
});
