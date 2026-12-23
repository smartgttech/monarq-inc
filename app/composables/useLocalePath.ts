/**
 * useLocalePath — renvoie une fonction qui met une adresse dans la langue de la page affichée.
 * Exemple (page anglaise) : lp('/produits') → '/en/produits'.
 */
export function useLocalePath() {
  const { locale } = useSitePreferences()
  return (path: string) => localizePath(path, locale.value)
}
