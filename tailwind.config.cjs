module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg)', card: 'var(--card)', line: 'var(--line)',
        ink: 'var(--ink)', muted: 'var(--mut)', accent: 'var(--blue)', soft: 'var(--soft)',
      },
      screens: { tablet: '851px', desktop: '981px' },
    },
  },
  plugins: [],
}
