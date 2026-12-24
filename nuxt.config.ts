import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  future: {
    compatibilityVersion: 4
  },
  components: [{ path: '~/components', pathPrefix: false }],
  typescript: { strict: true },
  runtimeConfig: {
    // E-mails (privé, jamais envoyé au navigateur) — valeurs réelles via variables d'environnement Vercel NUXT_*
    smtpHost: 'smtp.gmail.com', smtpPort: 465, smtpUser: '', smtpPass: '',
    mailTo: 'hosjosplatform@gmail.com', mailFrom: '', sendConfirmation: true,
    // Anti-robot Cloudflare Turnstile (gratuit) : clé SECRÈTE ici (NUXT_TURNSTILE_SECRET), clé publique plus bas
    turnstileSecret: '',
    public: {
      // URL publique : variable explicite, sinon l'URL de production fournie par Vercel (évite un sitemap/canonical vides)
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : ''),
      gscVerification: process.env.NUXT_PUBLIC_GSC_VERIFICATION || '',
      turnstileSiteKey: '' // NUXT_PUBLIC_TURNSTILE_SITE_KEY (clé publique, visible dans la page : normal)
    }
  },
  hooks: {
    // Chaque page existe aussi en anglais sous /en (même fichier, autre adresse) → versions indexables séparément
    'pages:extend'(pages) {
      for (const page of [...pages]) {
        pages.push({ ...page, name: `${page.name}___en`, path: page.path === '/' ? '/en' : `/en${page.path}` })
      }
    }
  },
  routeRules: {
    // Ancienne page de devis → formulaire unique (redirection définitive)
    '/demander-un-devis': { redirect: { to: '/demander-un-projet?type=devis', statusCode: 301 } },
    '/en/demander-un-devis': { redirect: { to: '/en/demander-un-projet?type=devis', statusCode: 301 } },
    // En-têtes de sécurité de base
    '/**': { headers: { 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()' } }
  },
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
