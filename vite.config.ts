import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'

export default defineConfig({
  server: { port: 3000 },
  resolve: { tsconfigPaths: true },
  plugins: [
    tanstackStart({
      // Render every page to static HTML at build time so crawlers get full content.
      prerender: { enabled: true, crawlLinks: true },
      pages: [{ path: '/', sitemap: { priority: 1, changefreq: 'monthly' } }],
      sitemap: { enabled: true, host: 'https://ground100industries.com' },
    }),
    viteReact(),
  ],
})
