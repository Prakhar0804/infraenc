/**
 * InfraEnc Design Tokens
 * Editorial engineering aesthetic: warm paper, near-black ink, hairline rules,
 * single deep-teal accent, and scoped severity tokens for report visuals only.
 */

export const tokens = {
  colors: {
    // Surfaces
    bgPaper: '#F7F5F0',
    bgElevated: '#FAF9F5',
    bgSubtle: '#EFECE5',
    bgDark: '#101418',
    bgDarkSurface: '#181E24',

    // Ink / Text
    inkPrimary: '#14171F',
    inkSecondary: '#4A505C',
    inkMuted: '#616773',
    inkOnDark: '#F4F2EC',
    inkOnDarkMuted: '#A7AFB9',

    // Borders
    borderHairline: '#E3DFD6',
    borderStrong: '#C8C2B4',
    borderDark: '#262D35',

    // Single Brand Accent (Deep Engineering Teal — AA contrast >= 5.2:1 on paper & tint)
    accent: '#0B6B58',
    accentHover: '#085243',
    accentInk: '#FFFFFF',
    accentTint: '#ECF6F3',
    accentBorder: '#B3D9CE',

    // Report-Only Severity Tokens (scoped to findings & risk matrix visuals)
    severity: {
      highFg: '#8C1D18',
      highBg: '#FBEAEA',
      highBorder: '#E5B8B5',

      mediumFg: '#854D0E',
      mediumBg: '#FEF6DF',
      mediumBorder: '#E6CF91',

      lowFg: '#175447',
      lowBg: '#E6F3EF',
      lowBorder: '#B6D9CE',
    },
  },

  typography: {
    fonts: {
      serif: 'var(--font-newsreader), Georgia, Cambria, serif',
      sans: 'var(--font-inter-tight), -apple-system, BlinkMacSystemFont, sans-serif',
      mono: 'var(--font-jetbrains-mono), ui-monospace, SFMono-Regular, monospace',
    },
    scale: {
      display: {
        size: 'clamp(2.125rem, 3.6vw, 3.25rem)',
        lineHeight: '1.12',
        letterSpacing: '-0.025em',
        weight: '500',
      },
      h1: {
        size: 'clamp(1.875rem, 2.8vw, 2.625rem)',
        lineHeight: '1.16',
        letterSpacing: '-0.02em',
        weight: '500',
      },
      h2: {
        size: 'clamp(1.5rem, 2.1vw, 2rem)',
        lineHeight: '1.22',
        letterSpacing: '-0.015em',
        weight: '500',
      },
      h3: {
        size: '1.25rem',
        lineHeight: '1.3',
        letterSpacing: '-0.01em',
        weight: '500',
      },
      lead: {
        size: '1.125rem',
        lineHeight: '1.6',
        letterSpacing: '0em',
        weight: '400',
      },
      body: {
        size: '1rem',
        lineHeight: '1.65',
        letterSpacing: '0em',
        weight: '400',
      },
      small: {
        size: '0.875rem',
        lineHeight: '1.5',
        letterSpacing: '0.005em',
        weight: '400',
      },
      monoLabel: {
        size: '0.75rem',
        lineHeight: '1.4',
        letterSpacing: '0.06em',
        weight: '500',
      },
    },
  },

  layout: {
    containerMax: '1200px',
    proseMax: '65ch',
    gridColumns: 12,
    gutter: '24px',
    pagePadding: {
      mobile: '20px',
      tablet: '32px',
      desktop: '48px',
    },
  },

  spacing: {
    1: '4px',
    2: '8px',
    3: '12px',
    4: '16px',
    6: '24px',
    8: '32px',
    12: '48px',
    16: '64px',
    24: '96px',
    32: '128px',
  },

  radii: {
    none: '0px',
    sm: '4px',
    md: '6px',
  },

  borders: {
    hairline: '1px solid #E3DFD6',
    strong: '1px solid #C8C2B4',
    focusRing: '2px solid #0E7C66',
  },

  motion: {
    durationFast: '150ms',
    durationBase: '220ms',
    easing: 'cubic-bezier(0.2, 0, 0, 1)',
  },
} as const;

