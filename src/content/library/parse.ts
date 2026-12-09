// Compact text format for the content library, parsed once at startup.
//
// Reading:
//   === id | English title | العنوان | category
//   One paragraph per line (blank lines are ignored).
//   # word: ترجمة; other word: ترجمة
//
// Listening:
//   === id | English title | العنوان | category | A=Name, B=Name   (no speakers = monologue)
//   A: what A says          (monologue: one line per paragraph, no "X:" prefix)
//   # word: ترجمة; ...
//   ? Question | correct answer | wrong | wrong | wrong
import type { Level } from '../../lib/placement';
import { splitSentences } from '../../lib/text';
import type { ListeningItem, ListeningLine } from '../listening';
import type { ReadingText } from '../reading-texts';

function blocks(raw: string) {
  return raw
    .split(/^===\s*/m)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((b) => {
      const [head, ...rest] = b.split('\n');
      return { head: head.split('|').map((s) => s.trim()), lines: rest.map((l) => l.trim()).filter(Boolean) };
    });
}

function glossary(line: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const pair of line.slice(1).split(';')) {
    const i = pair.indexOf(':');
    if (i > 0) out[pair.slice(0, i).trim().toLowerCase()] = pair.slice(i + 1).trim();
  }
  return out;
}

export function parseReading(raw: string, level: Level): ReadingText[] {
  return blocks(raw).map(({ head, lines }) => {
    const [id, title, titleAr, category] = head;
    let gloss: Record<string, string> = {};
    const paragraphs = [];
    for (const l of lines) {
      if (l.startsWith('#')) gloss = { ...gloss, ...glossary(l) };
      else paragraphs.push(splitSentences(l).map((en) => ({ en })));
    }
    return { id, title, titleAr, level, category: category || 'daily', paragraphs, glossary: gloss };
  });
}

export function parseListening(raw: string, level: Level): ListeningItem[] {
  return blocks(raw).map(({ head, lines }) => {
    const [id, title, titleAr, category, speakerSpec] = head;
    const speakers: Record<string, string> = {};
    for (const s of (speakerSpec ?? '').split(',')) {
      const [k, v] = s.split('=').map((x) => x?.trim());
      if (k && v) speakers[k] = v;
    }
    const dialogue = Object.keys(speakers).length > 0;
    let gloss: Record<string, string> = {};
    const out: ListeningLine[] = [];
    const questions: ListeningItem['questions'] = [];
    for (const l of lines) {
      if (l.startsWith('#')) gloss = { ...gloss, ...glossary(l) };
      else if (l.startsWith('?')) {
        const [prompt, ...opts] = l.slice(1).split('|').map((s) => s.trim());
        questions.push({ prompt, options: opts.slice(0, 4) as [string, string, string, string] });
      } else {
        const m = dialogue ? l.match(/^([A-Z]):\s*(.+)$/) : null;
        const text = m ? m[2] : l;
        out.push({ speaker: m ? m[1] : undefined, sentences: splitSentences(text).map((en) => ({ en })) });
      }
    }
    return {
      id,
      title,
      titleAr,
      level,
      kind: dialogue ? 'dialogue' : 'monologue',
      category: category || 'daily',
      speakers: dialogue ? speakers : undefined,
      lines: out,
      glossary: gloss,
      questions,
    };
  });
}
