<script setup lang="ts">
/** Services : hero sobre + catalogue des 6 prestations (liste ordonnée) + appel à la consultation. */
const c = useCopy({
  fr: {
    eyebrow: 'Nos services', title: 'L’aide dont vous avez besoin.', lead: 'Du premier conseil au suivi après la mise en ligne, nous créons des logiciels, des applications et des automatisations pour votre activité.',
    head: 'Ce que nous pouvons prendre en charge', headTitle: 'Une aide adaptée à votre situation.', quoteFor: 'Demander un devis', quoteAbout: 'pour',
    endEyebrow: 'Un besoin particulier', endTitle: 'Commençons par votre objectif.', endText: 'Nous adaptons le travail à votre besoin, pas l’inverse.', endCta: 'Demander une consultation',
    items: [
      ['Conseil', 'Conseil numérique', 'Savoir quoi faire en premier, avec un plan réaliste.'],
      ['Design', 'Design d’écrans (UX/UI)', 'Des écrans clairs, que vos clients comprennent tout de suite.'],
      ['Développement', 'Applications et logiciels', 'Votre application web ou votre logiciel, fait sur mesure.'],
      ['Intelligence', 'Intelligence artificielle', 'Ajouter l’IA là où elle vous fait vraiment gagner du temps.'],
      ['Systèmes', 'Automatisation & intégration', 'Relier vos outils et supprimer la double saisie.'],
      ['Continuité', 'Maintenance & évolution', 'Corriger, mettre à jour et améliorer après la mise en ligne.']
    ]
  },
  en: {
    eyebrow: 'Our services', title: 'The right skills, at the right time.', lead: 'From the first scoping to continuous evolution, we bring together the expertise needed to turn your challenges into concrete solutions.',
    head: 'What we can take on', headTitle: 'Support that follows your reality.', quoteFor: 'Get a quote', quoteAbout: 'for',
    endEyebrow: 'A specific need', endTitle: 'Let’s start with your goal.', endText: 'Scope and skills are defined by your context, not the other way around.', endCta: 'Book a consultation',
    items: [
      ['Scoping', 'Digital consulting & strategy', 'Clarify goals, prioritise opportunities and define a realistic path.'],
      ['Experience', 'UX/UI design', 'Turn needs into simple journeys, accessible interfaces and consistent experiences.'],
      ['Engineering', 'Solution development', 'Build web applications, SaaS platforms and custom business software.'],
      ['Intelligence', 'Artificial intelligence', 'Integrate useful AI capabilities into well-controlled processes and products.'],
      ['Systems', 'Automation & integration', 'Connect tools, reduce repetitive tasks and make data exchanges reliable.'],
      ['Continuity', 'Maintenance & evolution', 'Make solutions last through monitoring, fixes and continuous improvement.']
    ]
  }
})
usePageSeo('services')
// Ordre des 6 services → numéro du « type de besoin » dans ProjectRequestForm
const NEED = [6, 0, 1, 4, 3, -1]
</script>

<template>
  <div>
    <PageHeroSimple :eyebrow="c.eyebrow" :title="c.title" :description="c.lead" />
    <section class="section section-light"><div class="container">
      <div class="section-heading" v-reveal><p class="eyebrow">{{ c.head }}</p><h2 class="section-title">{{ c.headTitle }}</h2></div>
      <ol class="service-catalog"><li v-for="(s, i) in c.items" :key="s[1]" v-reveal="i"><span class="service-number">{{ String(i + 1).padStart(2, '0') }}</span><div><p>{{ s[0] }}</p><h2>{{ s[1] }}</h2><span>{{ s[2] }}</span></div><NuxtLink :to="{ path: '/demander-un-projet', query: { type: 'devis', besoin: NEED[i] } }">{{ c.quoteFor }}<span class="sr-only"> {{ c.quoteAbout }} {{ s[1] }}</span></NuxtLink></li></ol>
    </div></section>
    <section class="section section-lavender"><div class="container service-end" v-reveal><div><p class="eyebrow">{{ c.endEyebrow }}</p><h2 class="section-title">{{ c.endTitle }}</h2><p>{{ c.endText }}</p></div><NuxtLink to="/consultation" class="button button-dark">{{ c.endCta }} <Icon name="mdi:arrow-top-right" size="17" /></NuxtLink></div></section>
  </div>
</template>

<style scoped>
.section-heading { max-width: 760px; margin-bottom: 48px; }
.service-catalog { margin: 0; padding: 0; list-style: none; border-top: 1px solid rgba(33,21,47,.15); }
.service-catalog li { display: grid; grid-template-columns: 70px 1fr auto; align-items: center; gap: 24px; padding: 27px 0; border-bottom: 1px solid rgba(33,21,47,.15); }
.service-number { color: var(--digital); font-size: 11px; font-weight: 800; }
.service-catalog li div > p { margin: 0 0 7px; color: var(--digital); font-size: 9px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
.service-catalog h2 { margin: 0 0 7px; font-size: 20px; }
.service-catalog li div > span { color: #6d6373; font-size: 12px; line-height: 1.7; }
.service-catalog li > a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 18px; font-size: 12px; font-weight: 700; border: 1px solid rgba(33,21,47,.2); border-radius: 10px; transition: color .2s, background .2s; }
.service-catalog li > a:hover { color: white; background: var(--royal); }
.service-end { display: flex; align-items: end; justify-content: space-between; gap: 40px; }
.service-end .section-title { font-size: clamp(32px, 4vw, 48px); }
.service-end p:not(.eyebrow) { color: #665d6c; font-size: 13px; }
.service-end .button { flex: 0 0 auto; width: auto; }
@media (max-width: 650px) { .service-catalog li { grid-template-columns: 36px 1fr; gap: 12px; } .service-catalog li > a { grid-column: 2; justify-self: start; } .service-catalog h2 { font-size: 17px; } .service-end { align-items: stretch; flex-direction: column; } }
</style>

<!-- Thème sombre : bouton avec contour visible et textes lisibles sur le violet -->
<style>
html[data-theme='dark'] .service-catalog li > a { border-color: rgba(247,245,249,.4); }
html[data-theme='dark'] .service-catalog li div > span { color: #cdc3d6; }
html[data-theme='dark'] .service-catalog li div > p, html[data-theme='dark'] .service-number { color: #c3a6e8; }
</style>
