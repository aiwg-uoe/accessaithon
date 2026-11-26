import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  trailingSlash: 'never',
  build: { format: 'file' },
  vite: { plugins: [tailwind()] },
});
