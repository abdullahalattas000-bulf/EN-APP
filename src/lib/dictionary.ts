// Offline English → Arabic word dictionary built from the Words section (Oxford lists, A1–C2).
//
// Used before the online translator, which sometimes echoes the English word back.
// Understands common inflections: drinks, went, studied, running, bigger, children...
// Pure logic: no React / Expo imports, so it is unit-tested with Node.
import { LEVELS } from './placement';
import { normalizeWord } from './text';
import { vocabFor } from '../content/vocab';

let index: Map<string, string> | null = null;

function getIndex(): Map<string, string> {
  if (index) return index;
  index = new Map();
  for (const level of LEVELS) {
    for (const w of vocabFor(level)) {
      const key = normalizeWord(w.word);
      // Lowest level wins: it is the most common meaning.
      if (w.ar && !index.has(key)) index.set(key, w.ar);
    }
  }
  return index;
}

/** Irregular forms → base word. Only forms whose base is in the lists matter. */
const IRREGULAR: Record<string, string> = {
  am: 'be', is: 'be', are: 'be', was: 'be', were: 'be', been: 'be', being: 'be',
  has: 'have', had: 'have', having: 'have', does: 'do', did: 'do', done: 'do',
  went: 'go', gone: 'go', goes: 'go', ate: 'eat', eaten: 'eat', drank: 'drink', drunk: 'drink',
  saw: 'see', seen: 'see', came: 'come', took: 'take', taken: 'take', gave: 'give', given: 'give',
  got: 'get', gotten: 'get', made: 'make', said: 'say', told: 'tell', knew: 'know', known: 'know',
  thought: 'think', brought: 'bring', bought: 'buy', caught: 'catch', taught: 'teach',
  fought: 'fight', sought: 'seek', found: 'find', felt: 'feel', left: 'leave', kept: 'keep',
  slept: 'sleep', met: 'meet', sat: 'sit', stood: 'stand', understood: 'understand',
  ran: 'run', began: 'begin', begun: 'begin', swam: 'swim', swum: 'swim', sang: 'sing', sung: 'sing',
  rang: 'ring', rung: 'ring', wrote: 'write', written: 'write', rode: 'ride', ridden: 'ride',
  drove: 'drive', driven: 'drive', spoke: 'speak', spoken: 'speak', broke: 'break', broken: 'break',
  chose: 'choose', chosen: 'choose', woke: 'wake', woken: 'wake', wore: 'wear', worn: 'wear',
  tore: 'tear', torn: 'tear', forgot: 'forget', forgotten: 'forget', froze: 'freeze', frozen: 'freeze',
  stole: 'steal', stolen: 'steal', fell: 'fall', fallen: 'fall', flew: 'fly', flown: 'fly',
  grew: 'grow', grown: 'grow', threw: 'throw', thrown: 'throw', drew: 'draw', drawn: 'draw',
  showed: 'show', shown: 'show', hid: 'hide', hidden: 'hide', bit: 'bite', bitten: 'bite',
  sold: 'sell', heard: 'hear', held: 'hold', led: 'lead', fed: 'feed', paid: 'pay', laid: 'lay',
  lay: 'lie', lain: 'lie', lost: 'lose', meant: 'mean', sent: 'send', spent: 'spend', built: 'build',
  lent: 'lend', bent: 'bend', won: 'win', shot: 'shoot', lit: 'light', slid: 'slide',
  became: 'become', forgave: 'forgive', forgiven: 'forgive', rose: 'rise', risen: 'rise',
  shook: 'shake', shaken: 'shake', hung: 'hang', dug: 'dig', stuck: 'stick', struck: 'strike',
  swore: 'swear', sworn: 'swear', blew: 'blow', blown: 'blow', fled: 'flee', dealt: 'deal',
  children: 'child', men: 'man', women: 'woman', people: 'person', feet: 'foot', teeth: 'tooth',
  mice: 'mouse', geese: 'goose', lives: 'life', wives: 'wife', knives: 'knife', leaves: 'leaf',
  halves: 'half', shelves: 'shelf', wolves: 'wolf', thieves: 'thief',
  better: 'good', best: 'good', worse: 'bad', worst: 'bad', more: 'much', most: 'much',
  less: 'little', least: 'little', further: 'far', furthest: 'far', farther: 'far',
  me: 'i', him: 'he', her: 'she', us: 'we', them: 'they',
};

/** Possible base forms of `w`, most likely first (not including `w` itself). */
export function baseForms(w: string): string[] {
  const out: string[] = [];
  const add = (s: string) => {
    if (s.length > 1 && s !== w && !out.includes(s)) out.push(s);
  };
  if (IRREGULAR[w]) add(IRREGULAR[w]);
  if (w.endsWith("'s")) add(w.slice(0, -2));
  if (w.endsWith("s'")) add(w.slice(0, -1));

  const doubled = (stem: string) => (/([b-df-hj-np-tv-z])\1$/.test(stem) ? stem.slice(0, -1) : null);

  if (w.endsWith('ies') && w.length > 4) add(w.slice(0, -3) + 'y');
  if (w.endsWith('es')) add(w.slice(0, -2));
  if (w.endsWith('s') && !w.endsWith('ss')) add(w.slice(0, -1));

  if (w.endsWith('ied') && w.length > 4) add(w.slice(0, -3) + 'y');
  if (w.endsWith('ed')) {
    const stem = w.slice(0, -2);
    const d = doubled(stem);
    if (d) add(d);
    add(stem);
    add(w.slice(0, -1)); // liked -> like
  }
  if (w.endsWith('ing') && w.length > 4) {
    const stem = w.slice(0, -3);
    const d = doubled(stem);
    if (d) add(d);
    add(stem);
    add(stem + 'e'); // making -> make
    if (stem.endsWith('y')) add(stem.slice(0, -1) + 'ie'); // lying -> lie
  }
  if (w.endsWith('ier')) add(w.slice(0, -3) + 'y');
  if (w.endsWith('iest')) add(w.slice(0, -4) + 'y');
  if (w.endsWith('er')) {
    const stem = w.slice(0, -2);
    const d = doubled(stem);
    if (d) add(d);
    add(stem);
    add(w.slice(0, -1));
  }
  if (w.endsWith('est')) {
    const stem = w.slice(0, -3);
    const d = doubled(stem);
    if (d) add(d);
    add(stem);
    add(w.slice(0, -2));
  }
  if (w.endsWith('ily')) add(w.slice(0, -3) + 'y');
  if (w.endsWith('ly')) add(w.slice(0, -2));
  return out;
}

/** Arabic meaning of an English word from the offline lists, or undefined. */
export function lookupWord(word: string): string | undefined {
  const w = normalizeWord(word);
  if (!w) return undefined;
  const idx = getIndex();
  const hit = idx.get(w);
  if (hit) return hit;
  for (const base of baseForms(w)) {
    const b = idx.get(base);
    if (b) return b;
  }
  return undefined;
}

export function dictionarySize() {
  return getIndex().size;
}

// ---------- checking online translations ----------

const ARABIC = /[\u0600-\u06FF]/;

/** A translation is only useful if it actually contains Arabic (MyMemory sometimes echoes the English back). */
export function isArabic(s: string | undefined | null): s is string {
  return !!s && ARABIC.test(s);
}

export interface MyMemoryResponse {
  responseStatus?: number | string;
  responseData?: { translatedText?: string };
  matches?: { translation?: string; quality?: number | string; match?: number }[];
}

/** Pick an Arabic translation from a MyMemory response: the main one, else the best alternative. */
export function pickArabic(data: MyMemoryResponse): string | null {
  const main = data.responseData?.translatedText?.trim();
  if (isArabic(main) && !/MYMEMORY WARNING/i.test(main)) return main;
  const alt = (data.matches ?? [])
    .filter((m) => isArabic(m.translation?.trim()))
    .sort((a, b) => (b.match ?? 0) - (a.match ?? 0))[0];
  return alt?.translation?.trim() ?? null;
}
