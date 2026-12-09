// Web: one "AppFont" family built from Almarai (Arabic) and Inter (Latin) with unicode-range,
// applied to the whole page. Weights map to the real files, so fontWeight works everywhere.
// Import each weight from its own path so only these files are bundled.
import { Almarai_300Light } from '@expo-google-fonts/almarai/300Light';
import { Almarai_400Regular } from '@expo-google-fonts/almarai/400Regular';
import { Almarai_700Bold } from '@expo-google-fonts/almarai/700Bold';
import { Almarai_800ExtraBold } from '@expo-google-fonts/almarai/800ExtraBold';
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { Inter_800ExtraBold } from '@expo-google-fonts/inter/800ExtraBold';
import { Asset } from 'expo-asset';
import { useEffect, useState } from 'react';
import type { TextStyle } from 'react-native';

const ARABIC = 'U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200F';

const FACES: [unknown, number, 'ar' | 'en'][] = [
  [Almarai_300Light, 300, 'ar'],
  [Almarai_400Regular, 400, 'ar'],
  [Almarai_700Bold, 700, 'ar'],
  [Almarai_800ExtraBold, 800, 'ar'],
  [Inter_400Regular, 400, 'en'],
  [Inter_600SemiBold, 600, 'en'],
  [Inter_700Bold, 700, 'en'],
  [Inter_800ExtraBold, 800, 'en'],
];

const STACK = `AppFont, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji'`;

export function fontCss(): string {
  const faces = FACES.map(([mod, weight, script]) => {
    const uri = Asset.fromModule(mod as number).uri;
    const range = script === 'ar' ? `unicode-range: ${ARABIC};` : '';
    return `@font-face { font-family: 'AppFont'; src: url('${uri}') format('truetype'); font-weight: ${weight}; font-style: normal; font-display: swap; ${range} }`;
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
      Promise.all(['400 16px AppFont', '700 16px AppFont', '400 16px AppFont'].map((f, i) => fonts.load(f, i < 2 ? 'ابت' : 'abc'))),
      new Promise((r) => setTimeout(r, 1500)),
    ]).finally(done);
  }, []);
  return ready;
}

/** Web uses the AppFont family for everything; no per-component family needed. */
export function fontFor(_weight: TextStyle['fontWeight'], _script: 'ar' | 'en'): string | undefined {
  return undefined;
}

export const USES_FONT_FACE = true;
