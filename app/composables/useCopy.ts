/**
 * useCopy — textes bilingues d'une page ou d'un composant.
 * Usage : const c = useCopy({ fr: {...}, en: {...} })  puis  c.value.title dans le template.
 * Se met à jour tout seul quand le visiteur change de langue (la langue vient de l’adresse : /en = anglais).
 */
export function useCopy<T>(copy: { fr: T; en: T }) {
  const { locale } = useSitePreferences()
  return computed(() => copy[locale.value])
}
