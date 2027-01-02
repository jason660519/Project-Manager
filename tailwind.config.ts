import type { Config } from 'tailwindcss';
import {
  EDITOR_BG,
  EDITOR_PANEL,
  EDITOR_BAR,
  EDITOR_TAB,
  EDITOR_SIDEBAR,
  EDITOR_SIDEBAR_R,
  EDITOR_ADDR,
} from './lib/tokens/editor-colors';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        editor: {
          bg: EDITOR_BG,
          panel: EDITOR_PANEL,
          bar: EDITOR_BAR,
          tab: EDITOR_TAB,
          sidebar: EDITOR_SIDEBAR,
          'sidebar-r': EDITOR_SIDEBAR_R,
          addr: EDITOR_ADDR,
        },
        // Orca semantic tokens — quiet monochrome chrome, color reserved for state.
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
        card: {
          DEFAULT: 'var(--card)',
          foreground: 'var(--card-foreground)',
        },
        popover: {
          DEFAULT: 'var(--popover)',
          foreground: 'var(--popover-foreground)',
        },
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
        },
        secondary: {
          DEFAULT: 'var(--secondary)',
          foreground: 'var(--secondary-foreground)',
        },
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-foreground)',
        },
        destructive: {
          DEFAULT: 'var(--destructive)',
          foreground: 'var(--destructive-foreground)',
        },
        sidebar: {
          DEFAULT: 'var(--sidebar)',
          foreground: 'var(--sidebar-foreground)',
          border: 'var(--sidebar-border)',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      fontFamily: {
        sans: ['Geist', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: [
          'SF Mono',
          'SFMono-Regular',
          'Cascadia Mono',
          'Menlo',
          'Consolas',
          'Liberation Mono',
          'ui-monospace',
          'monospace',
        ],
      },
      fontSize: {
        // Matches Orca's text-2xs / text-3xs steps.
        '2xs': ['0.6875rem', { lineHeight: '1' }],
        '3xs': ['0.625rem', { lineHeight: '0.875rem' }],
      },
    },
  },
  plugins: [],
};

export default config;
