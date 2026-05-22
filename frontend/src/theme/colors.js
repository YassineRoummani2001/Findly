export const Colors = {
  // Primary palette
  background: '#080C14',
  surface: '#0E1520',
  surfaceElevated: '#141C2E',
  card: '#101826',
  cardBorder: 'rgba(0,229,204,0.12)',

  // Teal/neon accents
  teal: '#00E5CC',
  tealDim: '#00B5A0',
  tealGlow: 'rgba(0,229,204,0.25)',
  tealSoft: 'rgba(0,229,204,0.08)',

  // Blue accents
  blue: '#3B82F6',
  blueDim: '#2563EB',
  blueGlow: 'rgba(59,130,246,0.25)',
  indigo: '#6366F1',

  // Status
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  dangerSoft: 'rgba(239,68,68,0.15)',

  // Text
  textPrimary: '#F0F6FF',
  textSecondary: '#8BA4C2',
  textMuted: '#445A75',
  textPlaceholder: '#3A506B',

  // Gradients (arrays for LinearGradient)
  gradientPrimary: ['#00E5CC', '#3B82F6'],
  gradientCard: ['#0E1520', '#101826'],
  gradientBackground: ['#080C14', '#0B1220', '#0E1628'],
  gradientGlow: ['rgba(0,229,204,0.18)', 'rgba(59,130,246,0.08)', 'transparent'],
  gradientTeal: ['rgba(0,229,204,0.9)', 'rgba(0,181,160,0.9)'],
  gradientBlue: ['rgba(59,130,246,0.9)', 'rgba(99,102,241,0.9)'],

  // Glass
  glassBg: 'rgba(14,21,32,0.75)',
  glassBorder: 'rgba(255,255,255,0.07)',
  glassOverlay: 'rgba(0,229,204,0.04)',

  // Overlay
  overlay: 'rgba(8,12,20,0.85)',
  overlayLight: 'rgba(8,12,20,0.5)',
};

export const Shadows = {
  teal: {
    shadowColor: '#00E5CC',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 12,
  },
  blue: {
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 10,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  soft: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 4,
  },
};
