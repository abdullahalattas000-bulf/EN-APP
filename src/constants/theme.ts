// Design system: deep aubergine background, calm surfaces, and one bold coloured block per screen
// (the thing to act on). Everything else uses a dark tint of its section's colour.
// See docs/PLAN.md section 4.6 ("نظام التصميم").

export const Palette = {
  black: '#14121D',
  surface: '#1F1C2B',
  surface2: '#2B273A',
  line: '#38334A',
  white: '#F6F4FC',
  grey: '#A8A2BC',
  purple: '#6E4BF3',
  lavender: '#B5A3FF',
  yellow: '#FFD36B',
  coral: '#FF8D80',
  lime: '#B9E48A',
  orange: '#FFB072',
  sky: '#86CDF9',
  ink: '#17141F',
} as const;

export const Colors = {
  bg: Palette.black,
  card: Palette.surface,
  cardAlt: Palette.surface2,
  text: Palette.white,
  /** Long Arabic paragraphs: softer than titles, brighter than `muted`. */
  body: '#D9D5E6',
  muted: Palette.grey,
  border: Palette.line,
  primary: Palette.purple,
  primarySoft: '#2D2554',
  /** Secondary text on a purple card. */
  onPrimarySoft: '#DDD3FF',
  success: Palette.lime,
  successSoft: '#29331F',
  danger: Palette.coral,
  dangerSoft: '#3F2329',
  saved: Palette.yellow,
  highlight: Palette.purple,
  /** Text colour on light accent cards (yellow, lime, coral, orange, sky). */
  onAccent: Palette.ink,
} as const;

const TINTS: Record<string, string> = {
  [Palette.purple]: '#2D2554',
  [Palette.lavender]: '#2F2850',
  [Palette.yellow]: '#40361F',
  [Palette.coral]: '#402730',
  [Palette.lime]: '#293A24',
  [Palette.orange]: '#452F27',
  [Palette.sky]: '#1E374F',
};

/** Dark background made from an accent, for icon tiles and quiet cards in that colour. */
export function tint(color: string): string {
  return TINTS[color] ?? Palette.surface2;
}

export const LevelColors: Record<string, { bg: string; fg: string }> = {
  A1: { bg: Palette.lime, fg: Palette.ink },
  A2: { bg: Palette.yellow, fg: Palette.ink },
  B1: { bg: Palette.orange, fg: Palette.ink },
  B2: { bg: Palette.coral, fg: Palette.ink },
  C1: { bg: Palette.lavender, fg: Palette.ink },
  C2: { bg: Palette.sky, fg: Palette.ink },
};

export const Spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const Radius = { sm: 10, md: 16, lg: 24, pill: 999 } as const;
export const MaxContentWidth = 760;
/** Space to leave at the bottom of screens so content isn't hidden under the bottom nav. */
export const NavClearance = 104;
