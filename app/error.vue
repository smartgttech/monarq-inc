<script setup lang="ts">
const props = defineProps<{ error: { statusCode?: number } }>()
const lp = useLocalePath()
const is404 = computed(() => props.error.statusCode === 404)
const c = useCopy({
  fr: { notFound: 'Page introuvable.', generic: 'Une erreur est survenue.', eyebrow: 'Erreur', home: 'Retour à l’accueil', t404: 'Page introuvable', t: 'Erreur' },
  en: { notFound: 'Page not found.', generic: 'Something went wrong.', eyebrow: 'Error', home: 'Back to home', t404: 'Page not found', t: 'Error' }
})
// Une page d'erreur ne doit pas être indexée
useSeoMeta({ title: () => (is404.value ? c.value.t404 : c.value.t), robots: 'noindex, nofollow' })
</script>
<template>
  <main>
    <PageHeroSimple :eyebrow="`${c.eyebrow} ${error.statusCode || ''}`.trim()" :title="is404 ? c.notFound : c.generic" />
    <section class="section section-light"><div class="container"><button class="button button-primary" @click="clearError({ redirect: lp('/') })">{{ c.home }}</button></div></section>
  </main>
</template>
