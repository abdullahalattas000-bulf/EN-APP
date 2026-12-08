// Web speech-to-text (Chrome, Edge, Safari): free, built into the browser.
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Listener } from './stt.types';

function Recognition(): any {
  if (typeof window === 'undefined') return null;
  return (
    (window as any).SpeechRecognition ??
    (window as any).webkitSpeechRecognition ??
    null
  );
}

export function sttSupported() {
  return !!Recognition();
}

export function startListening(l: Listener): () => void {
  const R = Recognition();
  if (!R) {
    l.onError?.('المتصفح ما يدعم التعرف على الصوت. جرّب Chrome أو اكتب ردك.');
    l.onEnd?.();
    return () => {};
  }
  const rec = new R();
  rec.lang = 'en-US';
  rec.interimResults = true;
  rec.continuous = false;
  rec.maxAlternatives = 1;
  let finalText = '';
  rec.onresult = (e: any) => {
    let interim = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const r = e.results[i];
      if (r.isFinal) finalText += r[0].transcript;
      else interim += r[0].transcript;
    }
    l.onPartial?.((finalText + interim).trim());
  };
  rec.onerror = (e: any) => {
    if (e.error === 'not-allowed') l.onError?.('اسمح للمتصفح يستخدم المايك.');
    else if (e.error !== 'no-speech' && e.error !== 'aborted')
      l.onError?.('ما قدرنا نسمعك. جرّب مرة ثانية.');
  };
  rec.onend = () => {
    if (finalText.trim()) l.onFinal?.(finalText.trim());
    l.onEnd?.();
  };
  rec.start();
  return () => {
    try {
      rec.stop();
    } catch {}
  };
}
