// Translation service.
//
// Order of lookup:
//   1. Ready-made translations shipped with the content (glossary / sentence `ar`).
//   1b. Words only: the offline dictionary from the Oxford lists (src/lib/dictionary.ts).
//   2. Local cache (anything translated before is free and instant).
//   3. Online provider. Today: MyMemory (free, no key, ~5000 chars/day).
//      The provider is isolated here so we can swap in an AI model later
//      (e.g. Claude Haiku via our own server) without touching the UI.
import { isArabic, lookupWord, pickArabic, type MyMemoryResponse } from './dictionary';
import { cacheTranslation, getState } from './store';
import { normalizeWord } from './text';

export type TranslationKind = 'word' | 'sentence' | 'text';

export class TranslationError extends Error {}

function cacheKey(kind: TranslationKind, text: string) {
  return `${kind}:${kind === 'word' ? normalizeWord(text) : text.trim()}`;
}

async function myMemory(text: string): Promise<string> {
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|ar`;
  let res: Response;
  try {
    res = await fetch(url);
  } catch {
    throw new TranslationError('ما قدرنا نتصل بخدمة الترجمة. تأكد من الإنترنت.');
  }
  if (!res.ok) throw new TranslationError('خدمة الترجمة ما ردّت. جرّب بعد شوي.');
  const data = (await res.json()) as MyMemoryResponse;
  const main = data.responseData?.translatedText?.trim();
  if (Number(data.responseStatus) !== 200 || !main || /MYMEMORY WARNING/i.test(main)) {
    throw new TranslationError('وصلت حد الترجمة المجاني اليومي، أو الخدمة مشغولة.');
  }
  const out = pickArabic(data);
  if (!out) throw new TranslationError('ما لقينا ترجمة عربية لهذي الكلمة. جرّب تضغط على كلمة ثانية من نفس الجملة أو ترجم الجملة كاملة.');
  return out;
}

/** MyMemory limits each request to ~500 bytes, so long texts are sent in chunks of sentences. */
function chunk(sentences: string[], max = 450): string[] {
  const out: string[] = [];
  let cur = '';
  for (const s of sentences) {
    if (cur && (cur + ' ' + s).length > max) {
      out.push(cur);
      cur = s;
    } else {
      cur = cur ? `${cur} ${s}` : s;
    }
  }
  if (cur) out.push(cur);
  return out;
}

export async function translate(
  text: string,
  kind: TranslationKind,
  opts: { glossary?: Record<string, string>; ready?: string; sentences?: string[] } = {},
): Promise<string> {
  if (kind === 'word' && opts.glossary) {
    const hit = opts.glossary[normalizeWord(text)];
    if (hit) return hit;
  }
  if (opts.ready) return opts.ready;
  if (kind === 'word') {
    const local = lookupWord(text);
    if (local) return local;
  }

  const key = cacheKey(kind, text);
  const cached = getState().translationCache[key];
  // Older versions cached English echoes ("drink" -> "drink"); ignore those.
  if (isArabic(cached)) return cached;

  let result: string;
  if (kind === 'text' && opts.sentences && opts.sentences.length > 1) {
    const parts = await Promise.all(chunk(opts.sentences).map(myMemory));
    result = parts.join(' ');
  } else {
    result = await myMemory(text);
  }
  cacheTranslation(key, result);
  return result;
}
