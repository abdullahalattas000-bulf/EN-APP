import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { Sentence } from '@/content/reading-texts';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { normalizeWord, tokenize } from '@/lib/text';

import { AText } from './ui';

export interface WordSelection {
  word: string;
  paragraph: number;
  sentence: number;
  token: number;
}

interface Props {
  paragraphs: Sentence[][];
  /** Arabic translation per paragraph, shown under it when "translate whole text" is on. */
  paragraphTranslations?: (string | null)[] | null;
  savedWords: Set<string>;
  selection: WordSelection | null;
  onWordPress: (sel: WordSelection) => void;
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
}: Props) {
  return (
    <View style={{ gap: Spacing.lg }}>
      {paragraphs.map((sentences, p) => (
        <View key={p} style={{ gap: Spacing.xs }}>
          <Text style={styles.paragraph}>
            {sentences.map((s, si) => {
              const inSelectedSentence = selection?.paragraph === p && selection.sentence === si;
              return (
                <Text key={si} style={inSelectedSentence ? styles.selectedSentence : undefined}>
                  {tokenize(s.en).map((t, ti) => {
                    if (t.kind === 'space') return <Text key={ti}>{t.text}</Text>;
                    const isSelected = inSelectedSentence && selection?.token === ti;
                    const isSaved = savedWords.has(normalizeWord(t.word));
                    return (
                      <Text key={ti}>
                        {t.before}
                        <Text
                          suppressHighlighting
                          onPress={() => onWordPress({ word: t.word, paragraph: p, sentence: si, token: ti })}
                          style={[styles.word, isSaved && styles.saved, isSelected && styles.selectedWord]}>
                          {t.word}
                        </Text>
                        {t.after}
                      </Text>
                    );
                  })}
                  {si < sentences.length - 1 ? ' ' : ''}
                </Text>
              );
            })}
          </Text>
          {paragraphTranslations?.[p] ? <AText style={styles.translation}>{paragraphTranslations[p]}</AText> : null}
        </View>
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  paragraph: {
    fontSize: 21,
    lineHeight: 38,
    color: Colors.text,
    textAlign: 'left',
    writingDirection: 'ltr',
  },
  word: { borderRadius: 4 },
  saved: { backgroundColor: Palette.yellow, color: Palette.ink },
  selectedSentence: { backgroundColor: '#2A2542' },
  selectedWord: { backgroundColor: Palette.purple, color: Palette.white, fontWeight: '700' },
  translation: {
    color: Colors.muted,
    fontSize: 16,
    lineHeight: 28,
    backgroundColor: Palette.surface2,
    padding: Spacing.md,
    borderRadius: Radius.sm,
  },
});
