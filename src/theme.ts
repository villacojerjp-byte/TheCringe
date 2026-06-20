// Design tokens for "The Cringe: Chat Wrapped"
// Derived from the App Store screenshots: clean white canvas, bold black/green
// headlines, vivid green brand, and playful pastel stat cards.

export const colors = {
  // Canvas
  bg: '#FFFFFF',
  bgSoft: '#F4F7F4',
  surface: '#FFFFFF',

  // Ink / text
  ink: '#0C0F0B',
  inkSoft: '#1A1F18',
  muted: '#8B9189',
  mutedSoft: '#AEB4AC',
  line: '#ECEFEA',

  // Brand greens
  green: '#15C95E', // primary brand / buttons / accents
  greenBright: '#13D45F', // saturated headline green
  greenDeep: '#0B7A3E', // text on mint
  greenInk: '#0A5C32',

  // Pastel card palette
  mint: '#B4ECCF',
  mintDeep: '#0C7A47',
  yellow: '#FCE39A',
  yellowDeep: '#9A7414',
  peach: '#FBE0A4',
  pink: '#F8AEC0',
  pinkDeep: '#A81F46',
  purple: '#CABBF7',
  purpleDeep: '#5B3CC4',
  lilac: '#E9DEFB',
  teal: '#19C9B4',
  tealDeep: '#0B6C61',

  // Signals
  red: '#FB2C36',
  redSoft: '#FFE0E2',
  amber: '#F6A609',
  white: '#FFFFFF',
} as const;

export const radii = {
  sm: 12,
  md: 18,
  lg: 24,
  xl: 32,
  pill: 999,
} as const;

export const spacing = (n: number) => n * 4;

export const font = {
  display: 'Poppins_800ExtraBold',
  heavy: 'Poppins_700Bold',
  semi: 'Poppins_600SemiBold',
  body: 'Inter_400Regular',
  bodyMed: 'Inter_500Medium',
  bodySemi: 'Inter_600SemiBold',
  bodyBold: 'Inter_700Bold',
} as const;

export const shadow = {
  card: {
    shadowColor: '#1B2A1F',
    shadowOpacity: 0.08,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 10 },
    elevation: 4,
  },
  soft: {
    shadowColor: '#1B2A1F',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  lift: {
    shadowColor: '#0C3A1E',
    shadowOpacity: 0.18,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 14 },
    elevation: 8,
  },
} as const;

// Relationship tag styling
export const relationshipTags: Record<
  string,
  { label: string; bg: string; fg: string }
> = {
  Couple: { label: 'In a couple', bg: '#E7DEFB', fg: '#6B40D6' },
  Crush: { label: 'Crush', bg: '#FCEBA6', fg: '#9A7414' },
  Family: { label: 'Family', bg: '#E1E7FB', fg: '#3E55C4' },
  Friend: { label: 'Friend', bg: '#F6DDF0', fg: '#A6379A' },
  Ex: { label: 'Ex', bg: '#FFD9DC', fg: '#C01F2E' },
  Situationship: { label: 'Situationship', bg: '#D8EFE0', fg: '#0C7A47' },
};
