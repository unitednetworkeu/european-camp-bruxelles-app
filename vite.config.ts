import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build`   -> sito per Cloudflare Pages (PWA installabile e offline)
// `npm run preview:single` -> un unico file HTML per le anteprime di prova
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    mode === 'single'
      ? viteSingleFile()
      : VitePWA({
          registerType: 'autoUpdate',
          includeAssets: ['favicon-64.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'icon-512-maskable.png', 'logo.png', 'logo-large.png'],
          manifest: {
            name: 'European Camp Bruxelles – Guida',
            short_name: 'EC Bruxelles',
            description: 'Video, schede e visite guidate di Bruges e Gand per gli studenti dell’European Camp Bruxelles',
            theme_color: '#002b7f',
            background_color: '#002b7f',
            display: 'standalone',
            start_url: '/',
            icons: [
              { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
              { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
              { src: 'icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
            ],
          },
          workbox: {
            globPatterns: ['**/*.{js,css,html,svg,png,jpg,webp,json}'],
            // le audioguide non si scaricano all'installazione: solo la lingua scelta, con "Prepara la visita offline"
            globIgnores: ['audio/**', 'video/**'],
            maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
            // immagini e dati Open Access del Met: salvati sul telefono al primo caricamento
            runtimeCaching: [
              {
                urlPattern: ({ url }) => url.pathname.startsWith('/video/'),
                handler: 'CacheFirst',
                options: {
                  cacheName: 'ecb-video-v2',
                  rangeRequests: true,
                  expiration: { maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 180 },
                  cacheableResponse: { statuses: [200] },
                },
              },
              {
                urlPattern: ({ url }) => url.pathname.startsWith('/audio/'),
                handler: 'CacheFirst',
                options: {
                  cacheName: 'ecb-audio',
                  rangeRequests: true,
                  expiration: { maxEntries: 400, maxAgeSeconds: 60 * 60 * 24 * 180 },
                  cacheableResponse: { statuses: [200] },
                },
              },
              {
                urlPattern: /^https:\/\/upload\.wikimedia\.org\/.*/i,
                handler: 'CacheFirst',
                options: {
                  cacheName: 'foto-tappe',
                  expiration: { maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 180 },
                  cacheableResponse: { statuses: [0, 200] },
                },
              },
              {
                urlPattern: /^https:\/\/(images|collectionapi)\.metmuseum\.org\/.*/i,
                handler: 'CacheFirst',
                options: {
                  cacheName: 'met-open-access',
                  expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 180 },
                  cacheableResponse: { statuses: [0, 200] },
                },
              },
            ],
          },
        }),
  ],
}))
