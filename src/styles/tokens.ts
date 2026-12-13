/**
 * InfraEnc Design Tokens (Round 3 — Corporate Cloud-Consultancy System)
 * Deep navy #0B1F3A, crisp white / soft blue-grey #F4F7FA alternating sections,
 * vivid cyan-teal #0A8FA8 accent, 12px card radius, hairline borders, and
 * scoped severity badges inside report visuals.
 */

export const tokens = {
  colors: {
    // Surfaces
    bgWhite: '#FFFFFF',
    bgSoft: '#F4F7FA',
    bgNavy: '#0B1F3A',
    bgNavySurface: '#122A4C',

    // Ink / Text
    inkPrimary: '#0B1F3A',     // Deep navy headings & primary emphasis
    inkBody: '#1E293B',        // Slate-800 body copy
    inkSecondary: '#475569',   // Slate-600 secondary text
    inkMuted: '#64748B',       // Slate-500 captions/eyebrows (AA pass on #FFFFFF / #F4F7FA)
    inkOnDark: '#F8FAFC',
    inkOnDarkMuted: '#CBD5E1',

    // Borders
    borderHairline: '#E2E8F0',
    borderStrong: '#CBD5E1',
    borderDark: '#1E3A5F',

    // Brand Accent (Cyan-Teal — AA contrast >= 4.5:1 on white buttons & text)
    accent: '#087489',
    accentHover: '#065E70',
    accentText: '#066173',     // Darker teal for small text on #FFFFFF / #ECFAFD (>= 6.8:1)
    accentTint: '#ECFAFD',
    accentBorder: '#BAE6F2',
    accentOnDark: '#38BDF8',

    // Report-Only Severity Tokens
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
    fonts: {
      heading: 'var(--font-jakarta), -apple-system, BlinkMacSystemFont, sans-serif',
      sans: 'var(--font-inter), -apple-system, BlinkMacSystemFont, sans-serif',
      mono: 'var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, monospace',
    },
  },

  radii: {
    button: '8px',
    card: '12px',
    pill: '9999px',
  },

  motion: {
    durationFast: '180ms',
    durationReveal: '240ms',
    easing: 'cubic-bezier(0.2, 0, 0, 1)',
  },
} as const;
