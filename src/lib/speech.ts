import * as Speech from 'expo-speech';

/** Speak English text with the device's built-in voice (free, works offline on most devices). */
export function speak(text: string, opts: { rate?: number; onDone?: () => void } = {}) {
  Speech.stop();
  Speech.speak(text, {
    language: 'en-US',
    rate: opts.rate ?? 0.95,
    onDone: opts.onDone,
    onStopped: opts.onDone,
    onError: opts.onDone,
  });
}

export function stopSpeaking() {
  Speech.stop();
}
