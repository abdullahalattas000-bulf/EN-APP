// Comparing what the learner typed with the correct answer.
// Used by spelling (letters) and later by dictation (words). Pure logic.

export interface DiffPart {
  text: string;
  /** ok = typed correctly, wrong = typed but not expected, missing = expected but not typed */
  kind: 'ok' | 'wrong' | 'missing';
}

/** Longest-common-subsequence diff between two token arrays. */
export function diff(expected: string[], typed: string[], eq: (a: string, b: string) => boolean = (a, b) => a === b): DiffPart[] {
  const n = expected.length;
  const m = typed.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = eq(expected[i], typed[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const out: DiffPart[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (eq(expected[i], typed[j])) {
      out.push({ text: typed[j], kind: 'ok' });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      out.push({ text: expected[i], kind: 'missing' });
      i++;
    } else {
      out.push({ text: typed[j], kind: 'wrong' });
      j++;
    }
  }
  while (i < n) out.push({ text: expected[i++], kind: 'missing' });
  while (j < m) out.push({ text: typed[j++], kind: 'wrong' });
  return out;
}

export function diffLetters(expected: string, typed: string): DiffPart[] {
  return diff([...expected.toLowerCase()], [...typed.trim().toLowerCase()]);
}

export function spellingCorrect(expected: string, typed: string): boolean {
  return expected.trim().toLowerCase() === typed.trim().toLowerCase();
}

const cleanWord = (w: string) => w.toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9']/g, '');

/** Split a sentence into comparable words (punctuation and case ignored). */
export function words(sentence: string): string[] {
  return sentence.split(/\s+/).map(cleanWord).filter(Boolean);
}

export function diffWords(expected: string, typed: string): DiffPart[] {
  return diff(words(expected), words(typed));
}

/** Share of expected words the learner got (0..1). */
export function wordAccuracy(expected: string, typed: string): number {
  const exp = words(expected);
  if (exp.length === 0) return 1;
  const ok = diff(exp, words(typed)).filter((p) => p.kind === 'ok').length;
  return ok / exp.length;
}

/** True if the sentence uses the word (or a simple inflection of it: -s, -es, -ed, -ing, -d). */
export function containsWord(sentence: string, word: string): boolean {
  const w = cleanWord(word);
  if (!w) return false;
  const stem = w.replace(/(e|s|es|ed|ing)$/, '');
  return words(sentence).some((t) => t === w || (stem.length >= 3 && t.startsWith(stem) && t.length - stem.length <= 4));
}
