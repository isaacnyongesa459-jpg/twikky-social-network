import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/twikky-social-network/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/twikky-mark.svg', 'icons/icon-192.png', 'icons/icon-512.png'],
      manifest: {
        name: 'Twikky Social Network',
        short_name: 'Twikky',
        description: 'Stay in the loop with Twikky.',
        theme_color: '#080808',
        background_color: '#080808',
        display: 'standalone',
        start_url: '/twikky-social-network/home',
        scope: '/twikky-social-network/',
        icons: [
          { src: '/twikky-social-network/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
          { src: '/twikky-social-network/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
        ]
      }
    })
  ]
})
