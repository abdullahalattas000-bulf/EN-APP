// Design system: dark background, bold colourful rounded cards, pill buttons and chips,
// floating bottom navigation. See docs/PLAN.md section 5 ("نظام التصميم").

export const Palette = {
  black: '#0E0E10',
  surface: '#1B1B1F',
  surface2: '#26262C',
  line: '#2F2F36',
  white: '#F7F7F8',
  grey: '#9B9BA6',
  purple: '#6C3BF5',
  yellow: '#F6CB4C',
  coral: '#F0675A',
  lime: '#C9E57F',
  orange: '#F28C45',
  ink: '#111114',
} as const;

export const Colors = {
  bg: Palette.black,
  card: Palette.surface,
  cardAlt: Palette.surface2,
  text: Palette.white,
  muted: Palette.grey,
  border: Palette.line,
  primary: Palette.purple,
  primarySoft: '#2B2150',
  success: Palette.lime,
  successSoft: '#26301A',
  danger: Palette.coral,
  dangerSoft: '#3A1E1B',
  saved: Palette.yellow,
  highlight: Palette.purple,
  /** Text colour on light accent cards (yellow, lime, coral, orange). */
  onAccent: Palette.ink,
} as const;

/** Accent cards cycle through these. `fg` is the text colour that reads well on `bg`. */
export const Accents = [
  { bg: Palette.purple, fg: Palette.white },
  { bg: Palette.yellow, fg: Palette.ink },
  { bg: Palette.coral, fg: Palette.ink },
  { bg: Palette.lime, fg: Palette.ink },
  { bg: Palette.orange, fg: Palette.ink },
] as const;

export const LevelColors: Record<string, { bg: string; fg: string }> = {
  A1: { bg: Palette.lime, fg: Palette.ink },
  A2: { bg: Palette.yellow, fg: Palette.ink },
  B1: { bg: Palette.orange, fg: Palette.ink },
  B2: { bg: Palette.coral, fg: Palette.ink },
  C1: { bg: Palette.purple, fg: Palette.white },
  C2: { bg: Palette.white, fg: Palette.ink },
};

export const Spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const Radius = { sm: 12, md: 18, lg: 26, pill: 999 } as const;
export const MaxContentWidth = 760;
/** Space to leave at the bottom of screens so content isn't hidden under the floating nav. */
export const NavClearance = 110;
