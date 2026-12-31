module.exports = {
  content: ['./bcon-site/*.html'],
  theme: { extend: {
    colors: { paper: '#FFFFFF', 'paper-alt': '#F6F6F6', ink: '#111111', 'ink-muted': '#525252', hairline: '#E2E2E2', 'hairline-dark': '#2E2E2E' },
    fontFamily: { display: ['"Space Grotesk"', 'sans-serif'], body: ['"Plus Jakarta Sans"', 'sans-serif'], mono: ['"IBM Plex Mono"', 'monospace'] },
    opacity: { 85: '0.85' },
  } },
  plugins: [require('@tailwindcss/forms')],
};
