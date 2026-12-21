<script setup lang="ts">
/** À propos : hero principal (architecture landing) + vision/mission + valeurs en liste ordonnée. */
const c = useCopy({
  fr: {
    eyebrow: 'À propos', title: 'Une entreprise indépendante', accent: 'qui construit des technologies.',
    lead: 'MONARQ conçoit ses propres produits et accompagne les organisations dans la transformation de leurs idées et systèmes.',
    note: 'INDÉPENDANTS, EXIGEANTS', cta: 'Nous contacter', ctaB: 'Nos produits',
    vision: 'Notre vision', visionT: 'Faire de la technologie un avantage clair, utile et durable.',
    mission: 'Notre mission', missionT: 'Comprendre les problèmes réels, concevoir les bonnes solutions et les rendre évolutives.',
    valuesEyebrow: 'Nos valeurs', valuesTitle: 'Ce qui guide chacune de nos décisions.',
    values: [['Utilité', 'Chaque fonctionnalité doit servir un objectif réel.'], ['Exigence', 'Nous construisons pour la qualité, la fiabilité et le temps long.'], ['Clarté', 'Nous rendons les décisions complexes compréhensibles.'], ['Évolution', 'Nous concevons des systèmes capables de grandir.']]
  },
  en: {
    eyebrow: 'About', title: 'An independent company', accent: 'that builds technology.',
    lead: 'MONARQ designs its own products and helps organisations turn their ideas and systems into something better.',
    note: 'INDEPENDENT, DEMANDING', cta: 'Contact us', ctaB: 'Our products',
    vision: 'Our vision', visionT: 'Make technology a clear, useful and lasting advantage.',
    mission: 'Our mission', missionT: 'Understand real problems, design the right solutions and make them able to grow.',
    valuesEyebrow: 'Our values', valuesTitle: 'What guides each of our decisions.',
    values: [['Usefulness', 'Every feature must serve a real goal.'], ['Rigor', 'We build for quality, reliability and the long term.'], ['Clarity', 'We make complex decisions understandable.'], ['Evolution', 'We design systems that are able to grow.']]
  }
})
usePageSeo('about')
const { locale } = useSitePreferences()
const abs = useAbsUrl()
useSchema(() => ({ '@context': 'https://schema.org', '@type': 'AboutPage', name: SEO.about![locale.value].t, url: abs('/a-propos'), about: { '@type': 'Organization', name: 'MONARQ' } }))
</script>

<template>
  <div>
    <PageHero :eyebrow="c.eyebrow" :title="c.title" :accent="c.accent" :description="c.lead" object="butterfly" :note="c.note"
      :ctas="[{ to: '/contact', label: c.cta }, { to: '/produits', label: c.ctaB, variant: 'ghost' }]" />
    <section class="section section-light"><div class="container about-grid"><article v-reveal><span>{{ c.vision }}</span><h2>{{ c.visionT }}</h2></article><article v-reveal="1"><span>{{ c.mission }}</span><h2>{{ c.missionT }}</h2></article></div></section>
    <NumberedSteps :eyebrow="c.valuesEyebrow" :title="c.valuesTitle" :items="c.values" tone="deep" />
  </div>
</template>
