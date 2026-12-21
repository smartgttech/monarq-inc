/**
 * usePageSeo — balises SEO d'une page à partir de utils/seo.ts :
 * <title>, meta description, Open Graph/Twitter (déduits par plugins/seo.ts) et fil d'Ariane JSON-LD (BreadcrumbList).
 * `key` = clé dans SEO ; `path` = chemin canonique de la page (pour le fil d'Ariane).
 */
export function usePageSeo(key: string, path?: string) {
  const { locale } = useSitePreferences()
  const route = useRoute()
  const abs = useAbsUrl()
  const entry = computed(() => SEO[key]![locale.value])
  useSeoMeta({ title: () => entry.value.t, description: () => entry.value.d })
  if (key === 'home') return entry
  useSchema(() => {
    const parent = SEO_PARENT[key]
    const crumbs = [{ name: SEO.home![locale.value].n, path: '/' }]
    if (parent) crumbs.push({ name: SEO[parent.key]![locale.value].n, path: parent.path })
    crumbs.push({ name: entry.value.n, path: path || route.path })
    return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })) }
  })
  return entry
}
