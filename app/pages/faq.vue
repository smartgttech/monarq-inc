<script setup lang="ts">
/** FAQ : hero sobre + questions en accordéon (details/summary natifs, accessibles au clavier). */
const c = useCopy({
  fr: {
    eyebrow: 'FAQ', title: 'Questions fréquentes.', lead: 'L’essentiel pour démarrer sereinement avec MONARQ.',
    qa: [
      ['MONARQ travaille-t-elle avec les entreprises et les particuliers ?', 'Oui. Nous adaptons nos interventions au contexte, au niveau d’exigence et aux objectifs de chaque client.'],
      ['Peut-on démarrer avec un MVP ?', 'Oui. Notre approche permet de valider rapidement les usages essentiels avant d’investir dans une plateforme complète.'],
      ['Intervenez-vous sur des systèmes existants ?', 'Oui. Nous pouvons auditer, moderniser, intégrer et automatiser des systèmes existants.'],
      ['Comment démarrer un projet avec vous ?', 'Remplissez le formulaire « Démarrer un projet » ou réservez une consultation de 30 minutes : nous clarifions ensemble votre besoin et les prochaines étapes.'],
      ['Comment obtenir un devis ?', 'Décrivez votre besoin dans le formulaire de devis (budget indicatif facultatif). Le périmètre et le prix sont définis en fonction de votre contexte.'],
      ['Assurez-vous la maintenance après la mise en service ?', 'Oui. Nous proposons un suivi évolutif : corrections, améliorations et accompagnement de la croissance de la solution.']
    ]
  },
  en: {
    eyebrow: 'FAQ', title: 'Frequently asked questions.', lead: 'The essentials to get started with MONARQ with confidence.',
    qa: [
      ['Does MONARQ work with both businesses and individuals?', 'Yes. We adapt our work to the context, level of ambition and goals of each client.'],
      ['Can we start with an MVP?', 'Yes. Our approach lets you validate the essential uses quickly before investing in a full platform.'],
      ['Do you work on existing systems?', 'Yes. We can audit, modernise, integrate and automate existing systems.'],
      ['How do I start a project with you?', 'Fill in the “Start a project” form or book a 30-minute consultation: together we clarify your need and the next steps.'],
      ['How do I get a quote?', 'Describe your need in the quote form (an indicative budget is optional). Scope and price are defined according to your context.'],
      ['Do you provide maintenance after launch?', 'Yes. We offer ongoing support: fixes, improvements and help growing the solution.']
    ]
  }
})
usePageSeo('faq')
// Données structurées FAQPage : permet l'affichage des questions/réponses directement dans Google
useSchema(() => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: c.value.qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }))
</script>

<template>
  <div>
    <PageHeroSimple :eyebrow="c.eyebrow" :title="c.title" :description="c.lead" />
    <section class="section section-light"><div class="container faq-list">
      <details v-for="(item, i) in c.qa" :key="item[0]" :open="i === 0" v-reveal="i"><summary>{{ item[0] }}</summary><p>{{ item[1] }}</p></details>
    </div></section>
  </div>
</template>
