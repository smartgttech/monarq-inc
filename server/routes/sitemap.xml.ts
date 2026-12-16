import { products } from '../../app/utils/products'

export default defineEventHandler((event) => {
  const { public: { siteUrl } } = useRuntimeConfig(event)
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  setHeader(event, 'cache-control', 'public, max-age=3600, s-maxage=3600')
  if (!siteUrl) return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>`
  const paths = ['/', '/expertises', '/expertises/products', '/expertises/studio', '/expertises/systems', '/services', '/produits', ...products.map(p => `/produits/${p.slug}`), '/a-propos', '/contact', '/demander-un-projet', '/demander-un-devis', '/consultation', '/faq', '/confidentialite', '/mentions-legales', '/conditions-generales']
  const base = siteUrl.replace(/\/$/, '')
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(path => `<url><loc>${base}${path}</loc></url>`).join('')}</urlset>`
})
