import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the app from /robot-city/
export default defineConfig({
  base: '/robot-city/',
  plugins: [react()],
  // Keep the existing REACT_APP_* variables in .env working
  envPrefix: ['REACT_APP_', 'VITE_'],
  build: {
    sourcemap: false,
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.js'],
  },
});
