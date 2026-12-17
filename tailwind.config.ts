import type { Config } from 'tailwindcss'

// Tokens: ver DESIGN.md (seções 2, 3 e 5).
export default <Config>{
  content: ['./app/**/*.{vue,js,ts}'],
  future: {
    // hover: só em dispositivos com mouse (@media (hover:hover) and (pointer:fine))
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0F1C24', deep: '#0B151B', raised: '#16262F' },
        paper: '#F2F0EA',
        fog: { 200: '#D5DDE0', 300: '#B9C6CC', 400: '#8FA3AC', 500: '#7F939C' },
        muted: '#44545C',
        line: { dark: 'rgba(242, 240, 234, 0.10)', light: '#C9CFCB' },
        signal: { DEFAULT: '#FF7A45', ink: '#C2410C', mark: '#D9541E' },
      },
      fontFamily: {
        sans: ['Geist', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        'display': ['80px', { lineHeight: '0.98', letterSpacing: '-0.035em' }],
        'display-sm': ['44px', { lineHeight: '1.02', letterSpacing: '-0.03em' }],
        'h2': ['48px', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'h2-sm': ['34px', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        'h3': ['24px', { lineHeight: '1.25', letterSpacing: '-0.02em' }],
        'h3-sm': ['20px', { lineHeight: '1.3', letterSpacing: '-0.015em' }],
        'lead': ['19px', { lineHeight: '1.55' }],
        'lead-sm': ['17px', { lineHeight: '1.55' }],
        'label': ['13px', { lineHeight: '1.4', letterSpacing: '0.04em' }],
      },
      maxWidth: {
        container: '1200px',
        prose: '560px',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
  plugins: [],
}
