import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  future: {
    compatibilityVersion: 4
  },
  components: [{ path: '~/components', pathPrefix: false }],
  typescript: { strict: true },
  runtimeConfig: { djangoApiUrl: '', public: { siteUrl: process.env.NUXT_PUBLIC_SITE_URL || '' } },
  modules: ['@nuxt/icon'],
  icon: { clientBundle: { scan: true } },
  css: ['@fontsource-variable/manrope', '@fontsource-variable/inter', '~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'fr', 'data-theme': 'dark' },
      titleTemplate: '%s — MONARQ',
      // Favicons : .ico (navigateurs anciens + crawlers), .svg (moderne, net à toutes les tailles), icône iOS, manifeste PWA
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' }
      ],
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'application-name', content: 'MONARQ' },
        { name: 'theme-color', content: '#21152F' },
        { name: 'description', content: 'MONARQ conçoit des produits numériques, développe des solutions sur mesure et modernise les systèmes des organisations.' },
        { name: 'color-scheme', content: 'dark light' }
      ]
    }
  }
})
