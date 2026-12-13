/**
 * InfraEnc Design System Tokens (Round 4 — Hard UI Reset)
 * Bold enterprise-cloud consultancy rhythm:
 * Dark #071A33 / Deep #051226 / Dark Card #0B2A52 /
 * Light #FFFFFF / Tinted #EEF4FA / Electric Cyan #14B8D4 / Amber #F5A524
 */

export const tokens = {
  colors: {
    // Surfaces (strict alternating bands)
    dark: '#071A33',
    deep: '#051226',
    darkCard: '#0B2A52',
    darkBorder: '#163A66',
    light: '#FFFFFF',
    tinted: '#EEF4FA',
    lightBorder: '#DCE6F2',

    // Primary Electric Cyan & Accessible Pairings
    cyan: '#14B8D4',
    cyanHover: '#0EA5C0',
    cyanInk: '#076A7E', // >= 5.4:1 on #FFFFFF, #EEF4FA, and #E6F9FC
    cyanTint: '#E6F9FC',
    cyanBorder: '#A5E8F5',

    // Secondary Warm Amber
    amber: '#F5A524',
    amberInk: '#9A5B00', // >= 4.8:1 on #FFFFFF and #FEF6E6
    amberTint: '#FEF6E6',
    amberBorder: '#FCDCA2',

    // Text Ink
    inkPrimary: '#071A33',
    inkBody: '#1E293B',
    inkSecondary: '#475569',
    inkOnDark: '#F8FAFC',
    inkOnDarkMuted: '#CBD5E1',

    // Scoped Report Severity Tokens (illustrative sample & report cards only)
    severity: {
      highFg: '#991B1B',
      highBg: '#FEF2F2',
      highBorder: '#FECACA',
      mediumFg: '#92400E',
      mediumBg: '#FFFBEB',
      mediumBorder: '#FDE68A',
      lowFg: '#065F46',
      lowBg: '#ECFDF5',
      lowBorder: '#A7F3D0',
    },
  },

  typography: {
    heading: 'var(--font-jakarta), -apple-system, BlinkMacSystemFont, sans-serif',
    sans: 'var(--font-inter), -apple-system, BlinkMacSystemFont, sans-serif',
    mono: 'var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, monospace',
  },
} as const;

