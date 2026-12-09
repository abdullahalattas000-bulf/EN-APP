import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import type { Sentence } from '@/content/reading-texts';
import { Colors, Palette, Radius, Spacing } from '@/constants/theme';
import { normalizeWord, tokenAtChar, tokenize } from '@/lib/text';

import { AText, FontText } from './ui';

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
  /** Sentence and character being spoken right now (karaoke highlight). */
  spoken?: { paragraph: number; sentence: number; charIndex: number } | null;
  /** Challenge mode: words are covered by dark bars (shows length, hides the word). */
  hidden?: boolean;
  fontSize?: number;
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
  fontSize = 21,
}: Props) {
  const paragraphStyle = [styles.paragraph, { fontSize, lineHeight: Math.round(fontSize * 1.8) }];
  return (
    <View style={{ gap: Spacing.lg }}>
      {paragraphs.map((sentences, p) => (
        <View key={p} style={{ gap: Spacing.xs }}>
          <FontText script="en" style={paragraphStyle}>
            {sentences.map((s, si) => {
              const inSelectedSentence = selection?.paragraph === p && selection.sentence === si;
              const isSpoken = spoken?.paragraph === p && spoken.sentence === si;
              const tokens = tokenize(s.en);
              let spokenToken = isSpoken ? tokenAtChar(tokens, spoken!.charIndex) : -1;
              if (spokenToken >= 0 && tokens[spokenToken].kind === 'space') spokenToken++;
              return (
                <FontText script="en"
                  key={si}
                  style={inSelectedSentence ? styles.selectedSentence : isSpoken ? styles.spokenSentence : undefined}>
                  {tokens.map((t, ti) => {
                    if (t.kind === 'space') return <FontText script="en" key={ti}>{t.text}</FontText>;
                    const isSelected = inSelectedSentence && selection?.token === ti;
                    const isSaved = savedWords.has(normalizeWord(t.word));
                    const isSpokenWord = ti === spokenToken;
                    return (
                      <FontText script="en" key={ti}>
                        {t.before}
                        <FontText script="en"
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
  spokenSentence: { backgroundColor: '#1F2A1A' },
  spokenWord: { backgroundColor: Palette.lime, color: Palette.ink },
  hiddenWord: { backgroundColor: Palette.surface2, color: Palette.surface2 },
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
