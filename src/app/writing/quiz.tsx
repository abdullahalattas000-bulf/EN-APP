import { useEffect, useMemo } from 'react';

import { Quiz } from '@/components/quiz';
import { Button, Heading, Screen } from '@/components/ui';
import { LISTENING } from '@/content/listening';
import { READING_TEXTS } from '@/content/reading-texts';
import { buildPopQuiz, type QuizWord } from '@/lib/popquiz';
import { getState, markPopQuiz } from '@/lib/store';
import { goBack } from '@/lib/nav';

/** Glossary words from all content, used as wrong options when the learner has few words. */
function glossaryWords(): QuizWord[] {
  const out: QuizWord[] = [];
  for (const t of [...READING_TEXTS, ...LISTENING]) for (const [word, translation] of Object.entries(t.glossary)) out.push({ word, translation });
  return out;
}

export default function PopQuiz() {
  const questions = useMemo(() => {
    const words = getState().words.map((w) => ({ word: w.word, translation: w.translation, sentence: w.sentence }));
    // Few saved words? Fill with glossary words from the texts you can read.
    const targets = words.length >= 4 ? words : [...words, ...glossaryWords()].slice(0, 20);
    return buildPopQuiz(targets, glossaryWords(), 5);
  }, []);

  useEffect(() => {
    markPopQuiz();
  }, []);

  return (
    <Screen>
      <Heading sub="5 أسئلة من الكلمات اللي مرت عليك. جاوب بدون ما تفكر كثير.">Pop Quiz</Heading>
      <Quiz key="quiz" questions={questions} title="الأسئلة" />
      <Button variant="ghost" title="خلصت" onPress={() => goBack('/writing')} />
    </Screen>
  );
}
