// iOS / Android: on-device speech recognition needs a native module (expo-speech-recognition)
// and a development build, so for now the app falls back to typing (or the keyboard's own mic).
import type { Listener } from './stt.types';

export function sttSupported() {
  return false;
}

export function startListening(l: Listener): () => void {
  l.onError?.(
    'التعرف على الصوت متاح الحين في نسخة الويب. استخدم مايك الكيبورد أو اكتب ردك.',
  );
  l.onEnd?.();
  return () => {};
}
