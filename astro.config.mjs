import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  devToolbar: {
    enabled: false
  },
  vite: {
    ssr: {
      noExternal: ['@fontsource/*', 'swiper', 'tailwindcss']
    },
    optimizeDeps: {
      include: ['swiper', 'swiper/modules', '@astrojs/tailwind', 'tailwindcss'],
      exclude: ['@fontsource/*']
    }
  },
  server: {
    port: 4321,
    host: true
  },
  output: 'static',
  build: {
    inlineStylesheets: 'auto'
  }
});