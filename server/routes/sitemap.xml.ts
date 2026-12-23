import { products } from '../../app/utils/products'
import { localizePath } from '../../app/utils/locale'

/**
 * sitemap.xml : chaque page est listée en français ET en anglais (/en/...),
 * avec les liens « xhtml:link » qui indiquent à Google que ce sont deux versions de la même page.
 */
export default defineEventHandler((event) => {
  const { public: { siteUrl } } = useRuntimeConfig(event)
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  setHeader(event, 'cache-control', 'public, max-age=3600, s-maxage=3600')
  if (!siteUrl) return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>`
  const paths = ['/', '/expertises', '/expertises/products', '/expertises/studio', '/expertises/systems', '/services', '/produits', ...products.map(p => `/produits/${p.slug}`), '/a-propos', '/contact', '/demander-un-projet', '/consultation', '/faq', '/confidentialite', '/mentions-legales', '/conditions-generales']
  const base = siteUrl.replace(/\/$/, '')
  const alt = (hreflang: string, href: string) => `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>`
  const entries = paths.flatMap((path) => {
    const fr = `${base}${localizePath(path, 'fr')}`
    const en = `${base}${localizePath(path, 'en')}`
    const links = alt('fr', fr) + alt('en', en) + alt('x-default', fr)
    return [fr, en].map(loc => `<url><loc>${loc}</loc>${links}</url>`)
  })
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.join('')}</urlset>`
})
