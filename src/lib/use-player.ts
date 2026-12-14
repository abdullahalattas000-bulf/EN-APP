// Plays a list of sentences with the device voice and reports which sentence and
// which word are being spoken, for karaoke-style highlighting.
//
// Word position comes from the speech engine's "boundary" events (web, iOS, Android).
// Some voices don't send them, so if none arrive we estimate the position from time.
import * as Speech from 'expo-speech';
import { useCallback, useEffect, useRef, useState } from 'react';

export interface Segment {
  text: string;
  /** Optional speaker key, mapped to a different voice. */
  speaker?: string;
}

export interface PlayerState {
  playing: boolean;
  /** Index of the segment being spoken (or last spoken). */
  index: number;
  /** Character offset of the current word inside the segment, -1 when unknown. */
  charIndex: number;
}

/** A sentence that "finishes" faster than this without ever starting was not really spoken. */
export const SILENT_MS = 300;
export const SILENT_MESSAGE = 'الصوت ما اشتغل. تأكد إن صوت الجهاز مو مكتوم، أو جرّب متصفح ثاني.';

/** True when the speech engine reported "done" without having played anything. */
export function looksSilent(elapsedMs: number, started: boolean) {
  return !started && elapsedMs < SILENT_MS;
}

const CHARS_PER_SECOND = 14; // rough speaking speed at rate 1.0, used only as a fallback

let voicesPromise: Promise<Speech.Voice[]> | null = null;
function englishVoices(): Promise<Speech.Voice[]> {
  if (!voicesPromise) {
    voicesPromise = Speech.getAvailableVoicesAsync()
      .then((vs) => vs.filter((v) => /^en[-_]/i.test(v.language)))
      .catch(() => []);
  }
  return voicesPromise;
}

export function usePlayer(segments: Segment[], rate = 1) {
  const [state, setState] = useState<PlayerState>({ playing: false, index: 0, charIndex: -1 });
  const [audioError, setAudioError] = useState<string | null>(null);
  const token = useRef(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const speakerVoices = useRef<Record<string, { voice?: string; pitch: number }>>({});
  const segmentsRef = useRef(segments);
  segmentsRef.current = segments;

  // Assign each speaker a different voice (or at least a different pitch).
  useEffect(() => {
    let cancelled = false;
    const speakers = [...new Set(segments.map((s) => s.speaker ?? ''))];
    englishVoices().then((voices) => {
      if (cancelled) return;
      const map: Record<string, { voice?: string; pitch: number }> = {};
      speakers.forEach((sp, i) => {
        const v = voices.length > 1 ? voices[i % voices.length] : undefined;
        map[sp] = { voice: v?.identifier, pitch: v ? 1 : i % 2 === 0 ? 1 : 1.3 };
      });
      speakerVoices.current = map;
    });
    return () => {
      cancelled = true;
    };
  }, [segments]);

  const clearTimer = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };

  const stop = useCallback(() => {
    token.current++;
    clearTimer();
    Speech.stop();
    setState((s) => ({ ...s, playing: false, charIndex: -1 }));
  }, []);

  useEffect(() => stop, [stop]);

  /** Play from segment `index`; `single` plays only that one. */
  const playFrom = useCallback(
    (index: number, single = false) => {
      token.current++;
      const my = token.current;
      clearTimer();
      Speech.stop();
      setAudioError(null);

      const speakOne = (i: number) => {
        const segs = segmentsRef.current;
        if (my !== token.current) return;
        if (i >= segs.length) {
          setState({ playing: false, index: Math.max(0, segs.length - 1), charIndex: -1 });
          return;
        }
        const seg = segs[i];
        const voice = speakerVoices.current[seg.speaker ?? ''] ?? { pitch: 1 };
        setState({ playing: true, index: i, charIndex: 0 });
        let gotBoundary = false;
        let gotStart = false;
        const started = Date.now();
        clearTimer();
        timer.current = setInterval(() => {
          if (gotBoundary || my !== token.current) return;
          const est = Math.floor(((Date.now() - started) / 1000) * CHARS_PER_SECOND * rate);
          if (est < seg.text.length) setState((s) => (s.index === i ? { ...s, charIndex: est } : s));
        }, 120);
        Speech.speak(seg.text, {
          language: 'en-US',
          rate,
          pitch: voice.pitch,
          voice: voice.voice,
          onStart: () => {
            gotStart = true;
          },
          onBoundary: (ev: unknown) => {
            const e = ev as { charIndex?: number };
            if (my !== token.current || typeof e?.charIndex !== 'number') return;
            gotBoundary = true;
            gotStart = true;
            setState((s) => (s.index === i ? { ...s, charIndex: e.charIndex! } : s));
          },
          onDone: () => {
            clearTimer();
            if (my !== token.current) return;
            // No sound (muted tab, no voices, blocked autoplay): stop instead of racing through every sentence.
            if (looksSilent(Date.now() - started, gotStart)) {
              setAudioError(SILENT_MESSAGE);
              setState({ playing: false, index: i, charIndex: -1 });
              return;
            }
            if (single) setState({ playing: false, index: i, charIndex: -1 });
            else setTimeout(() => speakOne(i + 1), 350);
          },
          onError: () => {
            clearTimer();
            if (my !== token.current) return;
            setAudioError(SILENT_MESSAGE);
            setState({ playing: false, index: i, charIndex: -1 });
          },
        });
      };
      speakOne(Math.max(0, Math.min(index, segmentsRef.current.length - 1)));
    },
    [rate],
  );

  const toggle = useCallback(() => {
    if (state.playing) stop();
    else playFrom(state.index);
  }, [state.playing, state.index, stop, playFrom]);

  return { ...state, audioError, playFrom, stop, toggle };
}

export { tokenAtChar } from './text';
