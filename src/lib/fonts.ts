// App fonts: Almarai for Arabic, Inter for English.
//
// iOS / Android: each weight is its own font family, so text components pick the family
// from the weight (see fontFor). Web: fonts.web.ts registers one "AppFont" family that
// switches between Almarai and Inter per character (unicode-range), so every text,
// including inputs, gets the right font and normal font weights keep working.
// Import each weight from its own path so only these files are bundled.
import { Almarai_300Light } from '@expo-google-fonts/almarai/300Light';
import { Almarai_400Regular } from '@expo-google-fonts/almarai/400Regular';
import { Almarai_700Bold } from '@expo-google-fonts/almarai/700Bold';
import { Almarai_800ExtraBold } from '@expo-google-fonts/almarai/800ExtraBold';
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { Inter_800ExtraBold } from '@expo-google-fonts/inter/800ExtraBold';
import { useFonts } from 'expo-font';
import type { TextStyle } from 'react-native';

export const FONT_FILES = {
  Almarai_300Light,
  Almarai_400Regular,
  Almarai_700Bold,
  Almarai_800ExtraBold,
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
};

export function useAppFonts(): boolean {
  const [loaded, error] = useFonts(FONT_FILES);
  return loaded || !!error; // never block the app on a font error
}

type Weight = TextStyle['fontWeight'];

function numeric(w: Weight): number {
  if (w === 'bold') return 700;
  if (w === undefined || w === 'normal') return 400;
  return typeof w === 'number' ? w : parseInt(w, 10) || 400;
}

/** Font family for a weight on iOS / Android. Arabic UI text also covers Latin words. */
export function fontFor(weight: Weight, script: 'ar' | 'en'): string {
  const w = numeric(weight);
  if (script === 'ar') {
    if (w >= 800) return 'Almarai_800ExtraBold';
    if (w >= 600) return 'Almarai_700Bold';
    if (w <= 300) return 'Almarai_300Light';
    return 'Almarai_400Regular';
  }
  if (w >= 800) return 'Inter_800ExtraBold';
  if (w >= 700) return 'Inter_700Bold';
  if (w >= 600) return 'Inter_600SemiBold';
  return 'Inter_400Regular';
}

export const USES_FONT_FACE = false;
