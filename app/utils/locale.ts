/**
 * Gestion de la langue par l'adresse (URL), pour que Google voie chaque version du site.
 *  - Français (langue par défaut) : adresses actuelles, sans préfixe  → /produits
 *  - Anglais                      : préfixe /en                       → /en/produits
 * Fonctions pures (sans Nuxt) : testées dans tests/locale.test.ts.
 */
export type SiteLocale = 'fr' | 'en'
export const LOCALES: readonly SiteLocale[] = ['fr', 'en']
const EN = '/en'

/** Langue d'une adresse : « /en » ou « /en/... » = anglais, tout le reste = français. */
export function localeFromPath(path: string): SiteLocale {
  const p = path.split(/[?#]/)[0] ?? ''
  return p === EN || p.startsWith(`${EN}/`) ? 'en' : 'fr'
}

/** Retire le préfixe de langue : « /en/faq » → « /faq », « /en » → « / ». Garde ?requête et #ancre. */
export function stripLocale(path: string): string {
  const m = /^\/en(?=$|[/?#])(.*)$/.exec(path)
  if (!m) return path
  const rest = m[1] ?? ''
  return rest === '' || rest.startsWith('?') || rest.startsWith('#') ? `/${rest}` : rest
}

/**
 * Adresse d'une page dans une langue donnée.
 * Ne touche pas aux liens externes, aux ancres seules (#...), ni à mailto:/tel:.
 * Idempotente : une adresse déjà préfixée n'est pas préfixée deux fois.
 */
export function localizePath(path: string, locale: SiteLocale): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path
  const bare = stripLocale(path)
  if (locale === 'fr') return bare
  if (bare === '/') return EN
  if (bare.startsWith('/?') || bare.startsWith('/#')) return `${EN}${bare.slice(1)}`
  return `${EN}${bare}`
}
