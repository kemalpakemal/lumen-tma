import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  base: process.env.GITHUB_PAGES === 'true'
    ? '/lumen-tma/'
    : command === 'build' ? '/lumen-tma-preview/' : '/',
  plugins: [react()],
  server: { host: '0.0.0.0' }
}));
