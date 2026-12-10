import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { ink: '#101828', brand: '#0755c9', muted: '#667085' }, boxShadow: { soft: '0 8px 30px rgba(16,24,40,.06)' } } }, plugins: [] } satisfies Config;
