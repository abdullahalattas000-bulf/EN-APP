// App font: Readex Pro for both Arabic and English, so mixed lines look like one typeface.
// It extends Lexend, which was designed to make reading easier.
//
// iOS / Android: each weight is its own font family, so text components pick the family
// from the weight (see fontFor). Web: fonts.web.ts registers one "AppFont" family.
// Import each weight from its own path so only these files are bundled.
import { ReadexPro_300Light } from '@expo-google-fonts/readex-pro/300Light';
import { ReadexPro_400Regular } from '@expo-google-fonts/readex-pro/400Regular';
import { ReadexPro_500Medium } from '@expo-google-fonts/readex-pro/500Medium';
import { ReadexPro_600SemiBold } from '@expo-google-fonts/readex-pro/600SemiBold';
import { ReadexPro_700Bold } from '@expo-google-fonts/readex-pro/700Bold';
import { useFonts } from 'expo-font';
import type { TextStyle } from 'react-native';

export const FONT_FILES = {
  ReadexPro_300Light,
  ReadexPro_400Regular,
  ReadexPro_500Medium,
  ReadexPro_600SemiBold,
  ReadexPro_700Bold,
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

/** Font family for a weight on iOS / Android. */
export function fontFor(weight: Weight): string {
  const w = numeric(weight);
  if (w >= 700) return 'ReadexPro_700Bold';
  if (w >= 600) return 'ReadexPro_600SemiBold';
  if (w >= 500) return 'ReadexPro_500Medium';
  if (w <= 300) return 'ReadexPro_300Light';
  return 'ReadexPro_400Regular';
}

export const USES_FONT_FACE = false;
