// Content library: 30 reading texts and 30 listening scripts per CEFR level (with the
// hand-written ones in reading-texts.ts / listening.ts). Every text is original.
import type { Level } from '../../lib/placement';
import type { ListeningItem } from '../listening';
import type { ReadingText } from '../reading-texts';
import listeningA1 from './listening-a1';
import listeningA2 from './listening-a2';
import listeningB1 from './listening-b1';
import listeningB2 from './listening-b2';
import listeningB2b from './listening-b2b';
import listeningC1 from './listening-c1';
import listeningC1b from './listening-c1b';
import listeningC2 from './listening-c2';
import listeningC2b from './listening-c2b';
import { parseListening, parseReading } from './parse';
import readingA1 from './reading-a1';
import readingA2 from './reading-a2';
import readingB1 from './reading-b1';
import readingB2 from './reading-b2';
import readingC1 from './reading-c1';
import readingC1b from './reading-c1b';
import readingC2 from './reading-c2';
import readingC2b from './reading-c2b';

const READING_RAW: [Level, string][] = [
  ['A1', readingA1],
  ['A2', readingA2],
  ['B1', readingB1],
  ['B2', readingB2],
  ['C1', readingC1],
  ['C1', readingC1b],
  ['C2', readingC2],
  ['C2', readingC2b],
];
const LISTENING_RAW: [Level, string][] = [
  ['A1', listeningA1],
  ['A2', listeningA2],
  ['B1', listeningB1],
  ['B2', listeningB2],
  ['B2', listeningB2b],
  ['C1', listeningC1],
  ['C1', listeningC1b],
  ['C2', listeningC2],
  ['C2', listeningC2b],
];

export const LIBRARY_READING: ReadingText[] = READING_RAW.flatMap(([level, raw]) => parseReading(raw, level));
export const LIBRARY_LISTENING: ListeningItem[] = LISTENING_RAW.flatMap(([level, raw]) => parseListening(raw, level));
