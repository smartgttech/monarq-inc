<script setup lang="ts">
/** Services : hero sobre + catalogue des 6 prestations (liste ordonnée) + appel à la consultation. */
const c = useCopy({
  fr: {
    seoTitle: 'Services digitaux — Conseil, conception et développement', seoDesc: 'Conseil digital, UX/UI, développement logiciel, intelligence artificielle, automatisation et maintenance par MONARQ.',
    eyebrow: 'Nos services', title: 'Les bonnes compétences, au bon moment.', lead: 'Du cadrage initial à l’évolution continue, nous réunissons les expertises nécessaires pour transformer vos enjeux en solutions concrètes.',
    head: 'Ce que nous pouvons prendre en charge', headTitle: 'Un accompagnement qui suit votre réalité.', quoteFor: 'Demander un devis pour',
    endEyebrow: 'Un besoin particulier', endTitle: 'Commençons par votre objectif.', endText: 'Le périmètre et les compétences sont définis en fonction de votre contexte, pas l’inverse.', endCta: 'Demander une consultation',
    items: [
      ['Cadrage', 'Conseil & stratégie digitale', 'Clarifier les objectifs, prioriser les opportunités et définir une trajectoire réaliste.'],
      ['Expérience', 'Conception UX/UI', 'Transformer les besoins en parcours simples, interfaces accessibles et expériences cohérentes.'],
      ['Ingénierie', 'Développement de solutions', 'Construire des applications web, plateformes SaaS et logiciels métier sur mesure.'],
      ['Intelligence', 'Intelligence artificielle', 'Intégrer des capacités IA utiles dans des processus et produits maîtrisés.'],
      ['Systèmes', 'Automatisation & intégration', 'Connecter les outils, réduire les tâches répétitives et fiabiliser les échanges de données.'],
      ['Continuité', 'Maintenance & évolution', 'Faire durer les solutions grâce au suivi, à la correction et à l’amélioration continue.']
    ]
  },
  en: {
    seoTitle: 'Digital services — Consulting, design and development', seoDesc: 'Digital consulting, UX/UI, software development, artificial intelligence, automation and maintenance by MONARQ.',
    eyebrow: 'Our services', title: 'The right skills, at the right time.', lead: 'From the first scoping to continuous evolution, we bring together the expertise needed to turn your challenges into concrete solutions.',
    head: 'What we can take on', headTitle: 'Support that follows your reality.', quoteFor: 'Request a quote for',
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
useSeoMeta({ title: () => c.value.seoTitle, description: () => c.value.seoDesc })
</script>

<template>
  <div>
    <PageHeroSimple :eyebrow="c.eyebrow" :title="c.title" :description="c.lead" />
    <section class="section section-light"><div class="container">
      <div class="section-heading" v-reveal><p class="eyebrow">{{ c.head }}</p><h2 class="section-title">{{ c.headTitle }}</h2></div>
      <ol class="service-catalog"><li v-for="(s, i) in c.items" :key="s[1]" v-reveal="i"><span class="service-number">{{ String(i + 1).padStart(2, '0') }}</span><div><p>{{ s[0] }}</p><h2>{{ s[1] }}</h2><span>{{ s[2] }}</span></div><NuxtLink to="/demander-un-devis" :aria-label="`${c.quoteFor} ${s[1]}`"><Icon name="mdi:arrow-up-right" size="20" /></NuxtLink></li></ol>
    </div></section>
    <section class="section section-lavender"><div class="container service-end" v-reveal><div><p class="eyebrow">{{ c.endEyebrow }}</p><h2 class="section-title">{{ c.endTitle }}</h2><p>{{ c.endText }}</p></div><NuxtLink to="/consultation" class="button button-dark">{{ c.endCta }} <Icon name="mdi:arrow-top-right" size="17" /></NuxtLink></div></section>
  </div>
</template>

<style scoped>
.section-heading { max-width: 760px; margin-bottom: 48px; }
.service-catalog { margin: 0; padding: 0; list-style: none; border-top: 1px solid rgba(33,21,47,.15); }
.service-catalog li { display: grid; grid-template-columns: 70px 1fr 40px; align-items: center; gap: 24px; padding: 27px 0; border-bottom: 1px solid rgba(33,21,47,.15); }
.service-number { color: var(--digital); font-size: 11px; font-weight: 800; }
.service-catalog li div > p { margin: 0 0 7px; color: var(--digital); font-size: 9px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
.service-catalog h2 { margin: 0 0 7px; font-size: 20px; }
.service-catalog li div > span { color: #6d6373; font-size: 12px; line-height: 1.7; }
.service-catalog li > a { display: grid; place-items: center; width: 38px; height: 38px; border: 1px solid rgba(33,21,47,.2); border-radius: 50%; transition: color .2s, background .2s; }
.service-catalog li > a:hover { color: white; background: var(--royal); }
.service-end { display: flex; align-items: end; justify-content: space-between; gap: 40px; }
.service-end .section-title { font-size: clamp(32px, 4vw, 48px); }
.service-end p:not(.eyebrow) { color: #665d6c; font-size: 13px; }
.service-end .button { flex: 0 0 auto; width: auto; }
@media (max-width: 650px) { .service-catalog li { grid-template-columns: 36px 1fr 34px; gap: 12px; } .service-catalog h2 { font-size: 17px; } .service-end { align-items: stretch; flex-direction: column; } }
</style>
