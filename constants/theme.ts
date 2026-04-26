export const Colors = {
  background: '#0D0D0D',
  surface: '#1A1A1A',
  surfaceElevated: '#242424',
  border: '#2A2A2A',
  text: {
    primary: '#F5F5F0',
    secondary: '#A8A8A0',
    muted: '#6B6B65',
    accent: '#E8E0D0',
  },
  white: '#FFFFFF',
  black: '#000000',

  // Category gradients
  gradients: {
    philosophy: ['#1A1040', '#0D1B4B'] as [string, string],
    finance: ['#0D2818', '#0A1F2E'] as [string, string],
    poetry: ['#2D0A1F', '#1F0A1A'] as [string, string],
    technology: ['#0A1628', '#0D1F3C'] as [string, string],
    motivation: ['#2D1400', '#1F0A00'] as [string, string],
    lesson: ['#1A1A1A', '#2A2520'] as [string, string],
    quote: ['#1A1015', '#0D0D1A'] as [string, string],
    science: ['#0A1A1F', '#0D2028'] as [string, string],
    history: ['#1F1400', '#2A1A00'] as [string, string],
    psychology: ['#1A0A2D', '#2D0A28'] as [string, string],
    leadership: ['#0A1F0A', '#1A2D0A'] as [string, string],
  },

  // Category accent colors
  accents: {
    philosophy: '#6B7FD4',
    finance: '#4CAF7A',
    poetry: '#D47FA0',
    technology: '#4A9EFF',
    motivation: '#FF8C42',
    lesson: '#C4B5A0',
    quote: '#B8A0D4',
    science: '#4AC4D4',
    history: '#D4A04A',
    psychology: '#C44AD4',
    leadership: '#7AD44A',
  },
} as const;

export const Typography = {
  fonts: {
    display: 'serif', // Playfair Display equivalent
    body: 'sans-serif', // DM Sans equivalent
    mono: 'monospace', // Space Mono equivalent
  },
  sizes: {
    xs: 10,
    sm: 12,
    base: 14,
    md: 16,
    lg: 18,
    xl: 22,
    '2xl': 28,
    '3xl': 36,
    '4xl': 44,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.7,
    loose: 2.0,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
};

export const Radius = {
  sm: 6,
  md: 12,
  lg: 20,
  full: 999,
};

export const Shadows = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  button: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
};
