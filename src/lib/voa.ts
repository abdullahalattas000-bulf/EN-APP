// Import a VOA Learning English article (learningenglish.voanews.com) as a reading lesson.
//
// The parser is pure (HTML in, article out) so it can be tested offline. Fetching uses the
// URL directly; in a web browser VOA blocks cross-site requests (CORS), so we fall back to a
// public read-only proxy that only ever sees the public article URL.
import type { Level } from './placement';

export interface VoaArticle {
  title: string;
  paragraphs: string[];
  audioUrl?: string;
  level: Level;
  url: string;
}

const ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  rsquo: '’',
  lsquo: '‘',
  rdquo: '”',
  ldquo: '“',
  mdash: '—',
  ndash: '–',
  hellip: '…',
};

export function decodeEntities(s: string): string {
  return s.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === '#') {
      const code =
        e[1] === 'x' || e[1] === 'X'
          ? parseInt(e.slice(2), 16)
          : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

function stripTags(s: string) {
  return decodeEntities(s.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ''))
    .replace(/\s+/g, ' ')
    .trim();
}

/** Lines after which a VOA article is word lists, credits or comments, not story. */
const END_MARKERS =
  /^(_{3,}|words in this story|quiz -|what do you think\?|we want to hear from you|i'?m [a-z .]+\.?$)/i;

export function levelFromVoaUrl(url: string, html = ''): Level {
  const s = (url + ' ' + html.slice(0, 20000)).toLowerCase();
  if (/level-?one|lets-learn|let's learn|beginning/.test(s)) return 'A2';
  if (
    /level-?three|as-it-is|science-technology|arts-culture|health-lifestyle/.test(
      s,
    )
  )
    return 'B2';
  return 'B1';
}

export function parseVoaHtml(html: string, url: string): VoaArticle {
  const og = html.match(
    /<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i,
  )?.[1];
  const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1];
  const title =
    stripTags(og ?? h1 ?? '').replace(/\s*[|-]\s*VOA.*$/i, '') || 'VOA article';

  // VOA puts the story inside <div class="wsw">…</div>; fall back to the whole page.
  const start = html.search(/<div[^>]+class=["'][^"']*\bwsw\b/i);
  const body = start >= 0 ? html.slice(start) : html;
  const paragraphs: string[] = [];
  for (const m of body.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)) {
    const text = stripTags(m[1]);
    if (!text) continue;
    if (END_MARKERS.test(text) && paragraphs.length >= 2) break;
    if (text.length < 25 && !/[.!?]$/.test(text)) continue; // captions, bylines, share labels
    paragraphs.push(text);
  }

  const audioUrl =
    html
      .match(/https?:\/\/[^"'\s<>]+?\.mp3(?:\?[^"'\s<>]*)?/i)?.[0]
      ?.replace(/&amp;/g, '&') ?? undefined;

  return {
    title,
    paragraphs,
    audioUrl,
    level: levelFromVoaUrl(url, html),
    url,
  };
}

export function isVoaUrl(url: string) {
  return /^https?:\/\/([a-z0-9-]+\.)*voanews\.com\//i.test(url.trim());
}

export class VoaError extends Error {}

/** Error / bot-check pages (from VOA's CDN or the proxy) that must not be saved as a lesson. */
export function isBlockedPage(html: string): boolean {
  const head = html.slice(0, 5000).toLowerCase();
  const title = head.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1] ?? '';
  return (
    /access denied|forbidden|request blocked|attention required|just a moment|captcha|error 40[134]|page not found|too many requests/.test(
      title,
    ) ||
    /you don't have permission to access|reference #\d|cf-browser-verification|errors\.edgesuite\.net|request could not be satisfied/.test(
      head,
    )
  );
}

const BLOCKED_MESSAGE =
  'موقع VOA رفض الطلب، فما قدرنا نجيب المقال. افتح المقال في المتصفح، انسخ نصه، والصقه في «الصق نصك».';

async function getText(url: string) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(String(r.status));
  return r.text();
}

export async function fetchVoaArticle(url: string): Promise<VoaArticle> {
  url = url.trim();
  if (!isVoaUrl(url))
    throw new VoaError('الرابط لازم يكون من learningenglish.voanews.com');
  let html: string | null = null;
  try {
    html = await getText(url);
  } catch {
    html = null;
  }
  if (html === null || isBlockedPage(html)) {
    try {
      html = await getText(
        `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
      );
    } catch {
      if (html === null)
        throw new VoaError(
          'ما قدرنا نجيب المقال. تأكد من الإنترنت، أو انسخ النص والصقه في «الصق نصك».',
        );
    }
  }
  if (isBlockedPage(html)) throw new VoaError(BLOCKED_MESSAGE);
  const article = parseVoaHtml(html, url);
  if (article.paragraphs.length === 0)
    throw new VoaError('ما لقينا نص المقال في هذي الصفحة.');
  return article;
}
