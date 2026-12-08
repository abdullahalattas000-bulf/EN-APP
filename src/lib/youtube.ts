// YouTube study mode helpers: video id from a link, and transcript parsing.
//
// The learner copies the transcript from YouTube ("…more" → "Show transcript", select all,
// copy) or pastes an .srt / .vtt subtitle file. We turn it into timed lines.

export interface Cue {
  /** Start time in seconds. */
  start: number;
  text: string;
}

export function youtubeId(input: string): string | null {
  const s = input.trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  const m =
    s.match(
      /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([\w-]{11})/i,
    ) ?? null;
  return m ? m[1] : null;
}

/** "1:02:03", "02:03", "2:03.500", "00:00:01,000" → seconds. */
export function parseTimestamp(t: string): number | null {
  const m = t.trim().match(/^(?:(\d+):)?(\d{1,2}):(\d{2})(?:[.,](\d{1,3}))?$/);
  if (!m) return null;
  const [, h, mm, ss, ms] = m;
  return (
    (h ? +h * 3600 : 0) + +mm * 60 + +ss + (ms ? +ms.padEnd(3, '0') / 1000 : 0)
  );
}

const TS = String.raw`(?:\d+:)?\d{1,2}:\d{2}(?:[.,]\d{1,3})?`;

export function parseTranscript(raw: string): Cue[] {
  const lines = raw
    .replace(/\r/g, '')
    .split('\n')
    .map((l) => l.trim());
  const cues: Cue[] = [];
  let pending: number | null = null;
  const push = (start: number, text: string) => {
    const clean = text
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean || /^\[(music|applause|laughter)\]$/i.test(clean)) return;
    const last = cues[cues.length - 1];
    if (last && last.start === start) last.text += ' ' + clean;
    else cues.push({ start, text: clean });
  };

  for (const line of lines) {
    if (
      !line ||
      /^WEBVTT/i.test(line) ||
      /^\d+$/.test(line) ||
      /^(NOTE|Kind:|Language:)/.test(line)
    )
      continue;
    // SRT / VTT: "00:00:01,000 --> 00:00:04,000"
    const range = line.match(new RegExp(`^(${TS})\\s*-->\\s*${TS}`));
    if (range) {
      pending = parseTimestamp(range[1]);
      continue;
    }
    // "0:12 text on the same line"
    const same = line.match(new RegExp(`^(${TS})\\s+(.+)$`));
    if (same) {
      push(parseTimestamp(same[1])!, same[2]);
      pending = null;
      continue;
    }
    // A timestamp alone on its line (YouTube's "Show transcript" copy), text on the next line.
    if (new RegExp(`^${TS}$`).test(line)) {
      pending = parseTimestamp(line);
      continue;
    }
    // YouTube's accessible label, e.g. "2 seconds", "1 minute, 5 seconds"
    if (
      /^\d+ (hours?|minutes?|seconds?)(, \d+ (minutes?|seconds?))*$/.test(line)
    )
      continue;
    if (pending !== null) {
      push(pending, line);
      // keep pending so multi-line SRT cues join; YouTube lines always get a new timestamp
      continue;
    }
    if (cues.length) cues[cues.length - 1].text += ' ' + line;
  }
  return cues.sort((a, b) => a.start - b.start);
}

/** Index of the cue playing at `time` (seconds), -1 before the first. */
export function cueAt(cues: Cue[], time: number): number {
  let lo = 0;
  let hi = cues.length - 1;
  let ans = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (cues[mid].start <= time + 0.15) {
      ans = mid;
      lo = mid + 1;
    } else hi = mid - 1;
  }
  return ans;
}

export function formatTime(s: number) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, '0')}`;
}
