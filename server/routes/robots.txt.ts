/**
 * robots.txt dynamique : le Sitemap doit être une URL ABSOLUE (l'ancien fichier statique
 * contenait « /sitemap.xml », invalide pour les moteurs). L'URL vient de NUXT_PUBLIC_SITE_URL.
 * ⚠ Supprimer public/robots.txt : un fichier statique prend le pas sur cette route.
 */
export default defineEventHandler((event) => {
  const { public: { siteUrl } } = useRuntimeConfig(event)
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  setHeader(event, 'cache-control', 'public, max-age=3600')
  const base = (siteUrl || '').replace(/\/$/, '')
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    base ? `Sitemap: ${base}/sitemap.xml` : ''
  ].filter(Boolean).join('\n') + '\n'
})
