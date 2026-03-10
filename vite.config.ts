import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/3cu/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: '3CU - Claude Code Upskilling',
        short_name: '3CU',
        description: 'Lerne Claude Code wie ein Profi',
        theme_color: '#0f172a',
        background_color: '#0f172a',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/3cu/',
        icons: [
          {
            src: '/3cu/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/3cu/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
      },
    }),
  ],
})
