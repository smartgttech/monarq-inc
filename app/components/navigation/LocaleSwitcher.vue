<script setup lang="ts">
/**
 * LocaleSwitcher — FR / EN sous forme de vrais liens <a href> vers la même page dans l'autre langue.
 * Avantages : Google découvre la version anglaise ; clic droit « ouvrir dans un nouvel onglet » possible.
 * `hreflang` et `lang` indiquent la langue de chaque lien aux navigateurs et lecteurs d'écran.
 */
import { LOCALES, type SiteLocale } from '~/utils/locale'

const route = useRoute()
const { locale } = useSitePreferences()
// Même page (même requête et même ancre) dans l'autre langue
const target = (lang: SiteLocale) => localizePath(route.fullPath, lang)
</script>
<template>
  <nav class="locale-switch" aria-label="Language / Langue">
    <template v-for="(lang, i) in LOCALES" :key="lang">
      <span v-if="i > 0" aria-hidden="true">/</span>
      <NuxtLink :to="target(lang)" :hreflang="lang" :lang="lang" :aria-current="locale === lang ? 'true' : undefined" :class="{ 'is-current': locale === lang }">{{ lang.toUpperCase() }}</NuxtLink>
    </template>
  </nav>
</template>
<style scoped>
.locale-switch { display:flex; align-items:center; gap:5px; color:inherit; font-size:9px; letter-spacing:.08em; }
.locale-switch a { display:inline-grid; place-items:center; min-width:23px; min-height:30px; padding:0 2px; color:inherit; opacity:.55; text-decoration:none; }
.locale-switch a:hover { opacity:.85; }
.locale-switch a.is-current { opacity:1; font-weight:800; }
.locale-switch span { opacity:.35; }
</style>
