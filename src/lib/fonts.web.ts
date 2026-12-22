// Web: one "AppFont" family built from Readex Pro (Arabic and Latin), applied to the whole page.
// Weights map to the real files, so fontWeight works everywhere, including inputs.
// Import each weight from its own path so only these files are bundled.
import { ReadexPro_300Light } from '@expo-google-fonts/readex-pro/300Light';
import { ReadexPro_400Regular } from '@expo-google-fonts/readex-pro/400Regular';
import { ReadexPro_500Medium } from '@expo-google-fonts/readex-pro/500Medium';
import { ReadexPro_600SemiBold } from '@expo-google-fonts/readex-pro/600SemiBold';
import { ReadexPro_700Bold } from '@expo-google-fonts/readex-pro/700Bold';
import { Asset } from 'expo-asset';
import { useEffect, useState } from 'react';
import type { TextStyle } from 'react-native';

const FACES: [unknown, number][] = [
  [ReadexPro_300Light, 300],
  [ReadexPro_400Regular, 400],
  [ReadexPro_500Medium, 500],
  [ReadexPro_600SemiBold, 600],
  [ReadexPro_700Bold, 700],
];

const STACK = `AppFont, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji'`;

export function fontCss(): string {
  const faces = FACES.map(([mod, weight]) => {
    const uri = Asset.fromModule(mod as number).uri;
    return `@font-face { font-family: 'AppFont'; src: url('${uri}') format('truetype'); font-weight: ${weight}; font-style: normal; font-display: swap; }`;
  }).join('\n');
  // RN-web gives every Text / TextInput its own font-family class, so override with !important.
  return `${faces}\nhtml, body, div, span, input, textarea, button { font-family: ${STACK} !important; }`;
}

let injected = false;
export function useAppFonts(): boolean {
  const [ready, setReady] = useState(injected);
  useEffect(() => {
    if (!injected) {
      const style = document.createElement('style');
      style.id = 'app-fonts';
      style.textContent = fontCss();
      document.head.appendChild(style);
      injected = true;
    }
    // Wait briefly for the fonts so text doesn't jump, but never block the app.
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    const done = () => setReady(true);
    if (!fonts) return done();
    Promise.race([
      Promise.all(['400 16px AppFont', '600 16px AppFont', '700 16px AppFont'].map((f) => fonts.load(f, 'ابت abc'))),
      new Promise((r) => setTimeout(r, 1500)),
    ]).finally(done);
  }, []);
  return ready;
}

/** Web uses the AppFont family for everything; no per-component family needed. */
export function fontFor(_weight: TextStyle['fontWeight']): string | undefined {
  return undefined;
}

export const USES_FONT_FACE = true;
