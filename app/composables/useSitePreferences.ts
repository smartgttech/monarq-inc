import type { SiteLocale } from '~/utils/locale'

export type SiteTheme = 'dark' | 'light'

const messages = {
  fr: {
    home: 'Accueil', expertise: 'Expertises', services: 'Services', products: 'Produits', about: 'À propos', contact: 'Contact',
    project: 'Démarrer un projet', start: 'Démarrer un projet', explore: 'Découvrir notre approche',
    eyebrow: 'L’indépendance de penser. La précision de construire.',
    titleA: 'Nous donnons', titleAccent: 'forme', titleB: 'aux idées qui font avancer.',
    description: 'Nous imaginons et construisons des produits numériques, des expériences et des systèmes qui rendent les ambitions possibles.',
    scroll: 'Défiler', bottom: 'De la première intuition\nà ce qui change vraiment.',
    switchThemeLight: 'Passer en mode clair', switchThemeDark: 'Passer en mode sombre', language: 'Langue', domains: 'Nos trois domaines', allExpertises: 'Explorer toutes nos expertises', dropdownLabel: 'Afficher les expertises', mainNav: 'Navigation principale', mobileNav: 'Navigation mobile', closeMenu: 'Fermer le menu', openMenu: 'Ouvrir le menu'
  },
  en: {
    home: 'Home', expertise: 'Expertise', services: 'Services', products: 'Products', about: 'About', contact: 'Contact',
    project: 'Start a project', start: 'Start a project', explore: 'Discover our approach',
    eyebrow: 'Independent thinking. Precision in every build.',
    titleA: 'We give', titleAccent: 'shape', titleB: 'to ideas that move us forward.',
    description: 'We imagine and build digital products, meaningful experiences and systems that turn ambition into possibility.',
    scroll: 'Scroll', bottom: 'From the first spark\nto meaningful change.',
    switchThemeLight: 'Switch to light mode', switchThemeDark: 'Switch to dark mode', language: 'Language', domains: 'Our three disciplines', allExpertises: 'Explore all expertise', dropdownLabel: 'Show expertise', mainNav: 'Main navigation', mobileNav: 'Mobile navigation', closeMenu: 'Close menu', openMenu: 'Open menu'
  }
} as const

export function useSitePreferences() {
  const theme = useCookie<SiteTheme>('monarq-theme', { default: () => 'dark', maxAge: 31536000, sameSite: 'lax' })
  // Langue = préfixe de l'adresse (/en/... = anglais). Même résultat côté serveur et navigateur : Google voit les deux versions.
  const route = useRoute()
  const locale = computed<SiteLocale>(() => localeFromPath(route.path))
  const t = computed(() => messages[locale.value])
  useHead({ htmlAttrs: { 'data-theme': () => theme.value, lang: () => locale.value } })
  return { theme, locale, t }
}
