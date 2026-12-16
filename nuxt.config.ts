import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  future: {
    compatibilityVersion: 4
  },
  components: [{ path: '~/components', pathPrefix: false }],
  typescript: { strict: true },
  runtimeConfig: { djangoApiUrl: '', public: { siteUrl: 'http://localhost:3000' } },
  modules: ['@nuxt/icon'],
  icon: { clientBundle: { scan: true } },
  css: ['@fontsource-variable/manrope', '@fontsource-variable/inter', '~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'fr' },
      titleTemplate: '%s — MONARQ',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#21152F' }
      ]
    }
  }
})
