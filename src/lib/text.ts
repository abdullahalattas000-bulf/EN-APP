// Pure text helpers: splitting English text into sentences and tappable tokens.
// No React / Expo imports here so it can be unit-tested with plain Node.

export type Token =
  | { kind: 'word'; text: string; word: string; before: string; after: string }
  | { kind: 'space'; text: string };

const WORD_RE = /^([^A-Za-z0-9’']*)([A-Za-z0-9][A-Za-z0-9’'-]*[A-Za-z0-9]|[A-Za-z0-9])([^A-Za-z0-9]*)$/;

/** Split a sentence into word tokens (with surrounding punctuation) and whitespace tokens. */
export function tokenize(sentence: string): Token[] {
  const parts = sentence.split(/(\s+)/).filter((p) => p.length > 0);
  return parts.map((part): Token => {
    if (/^\s+$/.test(part)) return { kind: 'space', text: part };
    const m = part.match(WORD_RE);
    if (!m) return { kind: 'space', text: part };
    return { kind: 'word', text: part, before: m[1], word: m[2], after: m[3] };
  });
}

/** Normalise a word for lookups and for "already saved" checks. */
export function normalizeWord(word: string): string {
  return word.toLowerCase().replace(/’/g, "'").replace(/^'+|'+$/g, '');
}

const ABBREVIATIONS = ['Mr.', 'Mrs.', 'Ms.', 'Dr.', 'St.', 'e.g.', 'i.e.', 'etc.', 'vs.', 'a.m.', 'p.m.', 'U.S.', 'U.K.'];

/**
 * Split a paragraph into sentences. A sentence ends at . ! ? (optionally followed by
 * closing quotes/brackets) and then whitespace. Common abbreviations are not split.
 */
export function splitSentences(paragraph: string): string[] {
  const text = paragraph.replace(/\s+/g, ' ').trim();
  if (!text) return [];
  const out: string[] = [];
  let start = 0;
  const re = /[.!?]+["'”’)\]]*(\s+|$)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    const end = m.index + m[0].length;
    const candidate = text.slice(start, m.index + m[0].trimEnd().length);
    const lastWord = candidate.split(' ').pop() ?? '';
    const isAbbrev = ABBREVIATIONS.some((a) => lastWord.endsWith(a));
    if (isAbbrev && end < text.length) continue;
    // "Stop!" she said. -> do not split when the next word starts with a lowercase letter.
    if (end < text.length && /[a-z]/.test(text[end])) continue;
    out.push(candidate.trim());
    start = end;
  }
  if (start < text.length) out.push(text.slice(start).trim());
  return out.filter((s) => s.length > 0);
}

/** Split pasted text into paragraphs (blank lines or single newlines), then into sentences. */
export function textToParagraphs(text: string): string[][] {
  return text
    .split(/\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0)
    .map(splitSentences)
    .filter((p) => p.length > 0);
}

/** Index of the token (from `tokenize`) that contains character `charIndex`, or -1. */
export function tokenAtChar(tokens: { text: string }[], charIndex: number): number {
  if (charIndex < 0) return -1;
  let pos = 0;
  for (let i = 0; i < tokens.length; i++) {
    const end = pos + tokens[i].text.length;
    if (charIndex < end) return i;
    pos = end;
  }
  return -1;
}
