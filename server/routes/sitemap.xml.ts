import { products } from '../../app/utils/products'
export default defineEventHandler((event) => {
  const { public: { siteUrl } } = useRuntimeConfig(event)
  const paths = ['/', '/expertises', '/expertises/products', '/expertises/studio', '/expertises/systems', '/produits', ...products.map(p => `/produits/${p.slug}`), '/a-propos', '/contact', '/demander-un-projet', '/demander-un-devis', '/consultation', '/faq', '/confidentialite', '/mentions-legales', '/conditions-generales']
  setHeader(event, 'content-type', 'application/xml')
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(p => `<url><loc>${siteUrl}${p}</loc></url>`).join('')}</urlset>`
})
