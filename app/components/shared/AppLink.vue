<script setup lang="ts">
/**
 * AppLink — remplace NuxtLink partout sur le site.
 * Rend un vrai <a href="..."> (lisible par Google, même sans JavaScript) dont l'adresse
 * est automatiquement dans la langue de la page : /produits en français, /en/produits en anglais.
 * Accepte une adresse (string) ou un objet { path, query } ; les autres attributs
 * (class, exact-active-class, @click...) sont transmis à NuxtLink.
 */
import type { RouteLocationRaw } from 'vue-router'

const props = defineProps<{ to: RouteLocationRaw }>()
const lp = useLocalePath()

const localized = computed<RouteLocationRaw>(() => {
  const to = props.to
  if (typeof to === 'string') return lp(to)
  if ('path' in to && typeof to.path === 'string') return { ...to, path: lp(to.path) }
  return to // lien par nom de route : laissé tel quel
})
</script>

<template>
  <NuxtLink :to="localized"><slot /></NuxtLink>
</template>
