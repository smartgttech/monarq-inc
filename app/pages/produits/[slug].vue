<script setup lang="ts">
/** Fiche produit : hero principal + 3 points forts (liste ordonnée) + CTA. Bilingue FR/EN. */
const route = useRoute()
const { locale } = useSitePreferences()
const product = products.find(p => p.slug === route.params.slug)
if (!product) throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
const txt = computed(() => productCopy[locale.value][product.slug]!)
const c = useCopy({
  fr: { back: 'Tous les produits', adv: 'Ce que ça change', advTitle: 'Ce que ce produit vous apporte.', visit: 'Ouvrir la plateforme', ask: 'Nous interroger sur ce produit', domain: 'Activité', note: 'UN PRODUIT MONARQ', talk: 'Un projet similaire ?' },
  en: { back: 'All products', adv: 'What it changes', advTitle: 'What this product brings you.', visit: 'Open the platform', ask: 'Ask us about this product', domain: 'Field', note: 'A MONARQ PRODUCT', talk: 'A similar project?' }
})
usePageSeo(`product-${product.slug}`)
// SoftwareApplication : décrit le produit aux moteurs de recherche
const abs = useAbsUrl()
useSchema(() => ({ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: product.name, description: txt.value.text, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', inLanguage: locale.value, publisher: { '@type': 'Organization', name: 'MONARQ' }, url: abs(`/produits/${product.slug}`) }))
const ctas = computed(() => [
  product.url ? { to: product.url, label: c.value.visit } : { to: '/contact', label: c.value.ask },
  { to: '/demander-un-projet', label: c.value.talk, variant: 'ghost' as const }
])
</script>

<template>
  <div v-if="product">
    <PageHero :eyebrow="`${statusLabel[locale][product.status]} · ${txt.domain}`" :title="product.name" :description="txt.text" object="orb" :note="c.note" :back="{ to: '/produits', label: c.back }" :ctas="ctas" />
    <NumberedRows :eyebrow="c.adv" :title="c.advTitle" :items="txt.points" tone="plain" />
    <FinalCta :context="product.slug" />
  </div>
</template>
