/**
 * useSchema — ajoute des données structurées JSON-LD (schema.org) à la page.
 * Le générateur est une fonction : il se recalcule quand la langue change.
 */
export function useSchema(build: () => object | object[]) {
  useHead({ script: computed(() => [{ type: 'application/ld+json', innerHTML: JSON.stringify(build()) }]) })
}

/** URL absolue à partir de l'URL publique du site (vide en local : on garde alors le chemin) */
export function useAbsUrl() {
  const { public: { siteUrl } } = useRuntimeConfig()
  const lp = useLocalePath()
  return (path: string) => `${(siteUrl || '').replace(/\/$/, '')}${lp(path)}`
}
