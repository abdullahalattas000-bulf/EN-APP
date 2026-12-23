import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import type { Sentence } from '@/content/reading-texts';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import type { ReaderFontSize } from '@/lib/store';
import { normalizeWord, tokenAtChar, tokenize } from '@/lib/text';

import { AText, FontText } from './ui';

export interface WordSelection {
  word: string;
  paragraph: number;
  sentence: number;
  token: number;
}

const FONT_METRICS: Record<ReaderFontSize, { size: number; lineHeight: number; trSize: number; trLineHeight: number }> = {
  sm: { size: 17, lineHeight: 30, trSize: 14, trLineHeight: 24 },
  md: { size: 20, lineHeight: 36, trSize: 16, trLineHeight: 28 },
  lg: { size: 24, lineHeight: 43, trSize: 19, trLineHeight: 33 },
};

interface Props {
  paragraphs: Sentence[][];
  /** Arabic translation per paragraph, shown under it when "translate whole text" is on. */
  paragraphTranslations?: (string | null)[] | null;
  savedWords: Set<string>;
  selection: WordSelection | null;
  onWordPress: (sel: WordSelection) => void;
  /** Sentence and character being spoken right now (karaoke highlight). */
  spoken?: { paragraph: number; sentence: number; charIndex: number } | null;
  /** Challenge mode: words are covered by dark bars (shows length, hides the word). */
  hidden?: boolean;
  fontSize?: ReaderFontSize | number;
}

/**
 * Renders English paragraphs where every word is tappable.
 * Saved words are highlighted so the learner notices words they already collected.
 */
export const InteractiveText = memo(function InteractiveText({
  paragraphs,
  paragraphTranslations,
  savedWords,
  selection,
  onWordPress,
  spoken,
  hidden,
  fontSize = 'md',
}: Props) {
  const metrics =
    typeof fontSize === 'number'
      ? {
          size: fontSize,
          lineHeight: Math.round(fontSize * 1.8),
          trSize: Math.max(14, Math.round(fontSize * 0.76)),
          trLineHeight: Math.round(Math.max(14, Math.round(fontSize * 0.76)) * 1.75),
        }
      : FONT_METRICS[fontSize];
  const paragraphStyle = [styles.paragraph, { fontSize: metrics.size, lineHeight: metrics.lineHeight }];
  const translationStyle = [styles.translation, { fontSize: metrics.trSize, lineHeight: metrics.trLineHeight }];
  return (
    <View style={{ gap: Spacing.lg }}>
      {paragraphs.map((sentences, p) => (
        <View key={p} style={{ gap: Spacing.xs }}>
          <FontText style={paragraphStyle}>
            {sentences.map((s, si) => {
              const inSelectedSentence = selection?.paragraph === p && selection.sentence === si;
              const isSpoken = spoken?.paragraph === p && spoken.sentence === si;
              const tokens = tokenize(s.en);
              let spokenToken = isSpoken ? tokenAtChar(tokens, spoken!.charIndex) : -1;
              if (spokenToken >= 0 && tokens[spokenToken].kind === 'space') spokenToken++;
              return (
                <FontText
                  key={si}
                  style={inSelectedSentence ? styles.selectedSentence : isSpoken ? styles.spokenSentence : undefined}>
                  {tokens.map((t, ti) => {
                    if (t.kind === 'space') return <FontText key={ti}>{t.text}</FontText>;
                    const isSelected = inSelectedSentence && selection?.token === ti;
                    const isSaved = savedWords.has(normalizeWord(t.word));
                    const isSpokenWord = ti === spokenToken;
                    return (
                      <FontText key={ti}>
                        {t.before}
                        <FontText
                          suppressHighlighting
                          onPress={() => onWordPress({ word: t.word, paragraph: p, sentence: si, token: ti })}
                          style={[
                            styles.word,
                            isSaved && styles.saved,
                            isSpokenWord && styles.spokenWord,
                            isSelected && styles.selectedWord,
                            hidden && !isSelected && styles.hiddenWord,
                          ]}>
                          {t.word}
                        </FontText>
                        {t.after}
                      </FontText>
                    );
                  })}
                  {si < sentences.length - 1 ? ' ' : ''}
                </FontText>
              );
            })}
          </FontText>
          {paragraphTranslations?.[p] ? <AText style={translationStyle}>{paragraphTranslations[p]}</AText> : null}
        </View>
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  paragraph: {
    fontSize: 20,
    lineHeight: 36,
    color: Colors.text,
    textAlign: 'left',
    writingDirection: 'ltr',
  },
  word: { borderRadius: 4 },
  saved: { backgroundColor: Palette.yellow, color: Palette.ink },
  selectedSentence: { backgroundColor: Colors.primarySoft },
  spokenSentence: { backgroundColor: Colors.successSoft },
  spokenWord: { backgroundColor: Palette.lime, color: Palette.ink },
  hiddenWord: { backgroundColor: Palette.surface2, color: Palette.surface2 },
  selectedWord: { backgroundColor: Palette.purple, color: Palette.white, fontWeight: '700' },
  translation: {
    color: Colors.body,
    fontSize: 16,
    lineHeight: 28,
    backgroundColor: Palette.surface2,
    padding: Spacing.md,
    borderRadius: Radius.sm,
  },
});
