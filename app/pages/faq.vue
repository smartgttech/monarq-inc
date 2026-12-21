<script setup lang="ts">
/** FAQ : hero sobre + questions en accordéon (details/summary natifs, accessibles au clavier). */
const c = useCopy({
  fr: {
    eyebrow: 'FAQ', title: 'Questions fréquentes.', lead: 'L’essentiel pour démarrer sereinement avec MONARQ.',
    qa: [
      ['MONARQ travaille-t-elle avec les entreprises et les particuliers ?', 'Oui. Nous adaptons le travail à votre situation et à vos objectifs.'],
      ['Peut-on commencer par une petite première version (MVP) ?', 'Oui. Vous testez l’essentiel avec de vrais utilisateurs avant d’investir dans la version complète.'],
      ['Pouvez-vous améliorer nos outils actuels ?', 'Oui. Nous pouvons les examiner, les mettre à jour, les relier entre eux et automatiser des tâches.'],
      ['Comment démarrer un projet avec vous ?', 'Remplissez le formulaire « Démarrer un projet » ou réservez une consultation de 30 minutes : nous clarifions ensemble votre besoin et les prochaines étapes.'],
      ['Comment obtenir un devis ?', 'Décrivez votre besoin dans le formulaire de devis (budget indicatif facultatif). Le travail à faire et le prix dépendent de votre besoin.'],
      ['Assurez-vous la maintenance après la mise en service ?', 'Oui. Nous corrigeons, améliorons et faisons grandir votre outil.'],
      ['Quelle différence entre Products, Studio et Systems ?', 'Products : nos propres logiciels. Studio : nous créons votre application. Systems : nous améliorons vos outils actuels.'],
      ['Vos produits sont-ils déjà disponibles ?', 'Chaque produit affiche son état : disponible, en développement ou bientôt disponible. Contactez-nous pour en savoir plus.']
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
      ['Do you provide maintenance after launch?', 'Yes. We offer ongoing support: fixes, improvements and help growing the solution.'],
      ['What is the difference between Products, Studio and Systems?', 'Products: our own software. Studio: we build your app. Systems: we improve the tools you already use.'],
      ['Are your products available?', 'Each product shows its status: available, in development or coming soon. Contact us to learn more.']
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
