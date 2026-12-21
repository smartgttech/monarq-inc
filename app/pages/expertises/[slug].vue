<script setup lang="ts">
/**
 * Pages MONARQ Products / Studio / Systems : traitées comme des landing pages.
 * Même palette et mêmes briques que l'accueil : hero principal (objet propre à chaque activité),
 * conviction, compétences, méthode en liste ordonnée, engagements, CTA final plein écran.
 * Contenu bilingue FR/EN par activité.
 */
const route = useRoute()
const { locale } = useSitePreferences()
type Page = { title: string; promise: string; accent: string; text: string; intro: string; items: string[]; steps: string[][]; result: string; commitments: string[][]; note: string }
const content: Record<'fr' | 'en', Record<string, Page>> = {
  fr: {
    products: { title: 'MONARQ Products', promise: 'Créer des produits numériques', accent: 'qui répondent à de vrais usages.', note: 'PRODUITS CONÇUS POUR DURER', text: 'Nous concevons et exploitons nos propres produits numériques : plateformes SaaS, logiciels métier et technologies spécialisées.', intro: 'Un produit ne commence pas par une liste de fonctionnalités. Il commence par un besoin récurrent, une friction à supprimer ou une possibilité à rendre accessible.', items: ['SaaS et plateformes', 'Logiciels métier', 'Outils de productivité', 'Solutions de réservation', 'Technologies spécialisées', 'Écosystèmes numériques'], steps: [['Repérer', 'Identifier un problème concret et vérifier qu’il mérite une réponse.'], ['Valider', 'Confronter l’idée aux usages et définir une première proposition de valeur.'], ['Lancer', 'Construire un produit cohérent, mesurable et prêt à être utilisé.'], ['Améliorer', 'Faire évoluer le produit à partir des retours et des usages réels.']], result: 'Des produits utiles, maintenables et conçus pour progresser.', commitments: [['Utilité d’abord', 'Un produit n’existe que s’il résout un problème réel.'], ['Qualité dans la durée', 'Nous exploitons nos produits : nous les construisons pour qu’ils tiennent.'], ['Écoute des usages', 'Les retours des utilisateurs orientent chaque évolution.']] },
    studio: { title: 'MONARQ Studio', promise: 'Passer d’une vision', accent: 'à un produit numérique concret.', note: 'DE L’IDÉE AU PRODUIT', text: 'Nous accompagnons les organisations dans la conception et le développement d’applications web, de plateformes SaaS et de logiciels sur mesure.', intro: 'Une bonne idée a besoin d’un cadre, d’une expérience claire et d’une architecture solide. Studio réunit ces compétences pour transformer une intention en produit exploitable.', items: ['Discovery et cadrage produit', 'Conception UX/UI', 'Prototypage et MVP', 'Développement frontend', 'Développement backend et API', 'Architecture applicative', 'Intégration de services', 'Maintenance évolutive'], steps: [['Cadrer', 'Aligner les objectifs, les utilisateurs, le périmètre et les contraintes.'], ['Concevoir', 'Structurer les parcours et prototyper les expériences essentielles.'], ['Développer', 'Construire par étapes, tester et documenter les décisions.'], ['Mettre en service', 'Préparer le lancement et organiser les évolutions.']], result: 'Un produit adapté au contexte métier, sans complexité inutile.', commitments: [['Un interlocuteur, une vision', 'Stratégie, design et développement restent connectés du début à la fin.'], ['Des livraisons progressives', 'Vous voyez avancer le produit, étape après étape.'], ['Un code qui vous appartient', 'Architecture claire et décisions documentées pour pouvoir évoluer.']] },
    systems: { title: 'MONARQ Systems', promise: 'Connecter, simplifier', accent: 'et faire évoluer les systèmes.', note: 'DES SYSTÈMES CONNECTÉS', text: 'Nous modernisons les systèmes d’information et fluidifions les opérations grâce à l’automatisation, à l’intelligence artificielle et à l’intégration d’API.', intro: 'Les outils isolés, les tâches répétitives et les systèmes vieillissants freinent la croissance. Systems aide à rendre l’ensemble plus cohérent, plus lisible et plus efficace.', items: ['Automatisation des processus', 'Intelligence artificielle appliquée', 'API et interopérabilité', 'Architecture et modernisation', 'Données et intégration', 'Cloud et infrastructure', 'Sécurité applicative'], steps: [['Cartographier', 'Comprendre les outils, les flux de données et les points de friction.'], ['Prioriser', 'Identifier les améliorations qui apportent une valeur mesurable.'], ['Connecter', 'Intégrer les services et automatiser les opérations ciblées.'], ['Maîtriser', 'Documenter, surveiller et faire évoluer les systèmes.']], result: 'Un environnement numérique mieux connecté, plus fiable et évolutif.', commitments: [['Des gains mesurables', 'Nous priorisons ce qui fait gagner du temps ou réduit les erreurs.'], ['Une transition maîtrisée', 'Moderniser sans interrompre l’activité de l’organisation.'], ['Des systèmes documentés', 'Chaque intégration est expliquée, surveillée et maintenable.']] }
  },
  en: {
    products: { title: 'MONARQ Products', promise: 'Build digital products', accent: 'that answer real uses.', note: 'PRODUCTS BUILT TO LAST', text: 'We design and operate our own digital products: SaaS platforms, business software and specialised technologies.', intro: 'A product does not start with a list of features. It starts with a recurring need, a friction to remove or a possibility to make accessible.', items: ['SaaS and platforms', 'Business software', 'Productivity tools', 'Booking solutions', 'Specialised technologies', 'Digital ecosystems'], steps: [['Spot', 'Identify a concrete problem and check that it deserves an answer.'], ['Validate', 'Test the idea against real uses and define a first value proposition.'], ['Launch', 'Build a coherent, measurable product that is ready to use.'], ['Improve', 'Evolve the product based on feedback and real usage.']], result: 'Useful, maintainable products designed to improve.', commitments: [['Usefulness first', 'A product only exists if it solves a real problem.'], ['Quality over time', 'We operate our products: we build them to last.'], ['Listening to usage', 'User feedback guides every evolution.']] },
    studio: { title: 'MONARQ Studio', promise: 'Move from a vision', accent: 'to a concrete digital product.', note: 'FROM IDEA TO PRODUCT', text: 'We help organisations design and build custom web applications, SaaS platforms and bespoke software.', intro: 'A good idea needs a frame, a clear experience and a solid architecture. Studio brings these skills together to turn an intention into a usable product.', items: ['Product discovery and scoping', 'UX/UI design', 'Prototyping and MVP', 'Frontend development', 'Backend and API development', 'Application architecture', 'Service integration', 'Evolving maintenance'], steps: [['Scope', 'Align goals, users, scope and constraints.'], ['Design', 'Structure the journeys and prototype the essential experiences.'], ['Build', 'Develop step by step, test and document decisions.'], ['Go live', 'Prepare the launch and organise what comes next.']], result: 'A product adapted to your business context, with no needless complexity.', commitments: [['One partner, one vision', 'Strategy, design and development stay connected from start to finish.'], ['Progressive delivery', 'You see the product move forward, step after step.'], ['Code you can build on', 'Clear architecture and documented decisions so it can evolve.']] },
    systems: { title: 'MONARQ Systems', promise: 'Connect, simplify', accent: 'and evolve your systems.', note: 'CONNECTED SYSTEMS', text: 'We modernise information systems and streamline operations through automation, artificial intelligence and API integration.', intro: 'Isolated tools, repetitive tasks and ageing systems hold growth back. Systems helps make the whole more coherent, readable and efficient.', items: ['Process automation', 'Applied artificial intelligence', 'APIs and interoperability', 'Architecture and modernisation', 'Data and integration', 'Cloud and infrastructure', 'Application security'], steps: [['Map', 'Understand the tools, data flows and friction points.'], ['Prioritise', 'Identify the improvements that bring measurable value.'], ['Connect', 'Integrate services and automate targeted operations.'], ['Control', 'Document, monitor and evolve the systems.']], result: 'A better connected, more reliable and scalable digital environment.', commitments: [['Measurable gains', 'We prioritise what saves time or reduces errors.'], ['A controlled transition', 'Modernise without interrupting the organisation’s activity.'], ['Documented systems', 'Every integration is explained, monitored and maintainable.']] }
  }
}
const slug = String(route.params.slug)
if (!content.fr[slug]) throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
const page = computed(() => content[locale.value][slug]!)
// Objet d'ambiance propre à chaque activité (même palette MONARQ)
const objectBySlug = { products: 'orb', studio: 'prism', systems: 'nodes' } as const
const c = useCopy({
  fr: { all: 'Toutes les expertises', eyebrow: 'Expertise', talk: 'Démarrer un projet', how: 'Notre méthode', convEyebrow: 'Notre conviction', capEyebrow: 'Notre champ d’action', capTitle: 'Les compétences mobilisées.', stepsEyebrow: 'Du besoin au résultat', stepsTitle: 'Une progression lisible à chaque étape.', comEyebrow: 'Nos engagements' },
  en: { all: 'All expertise', eyebrow: 'Expertise', talk: 'Start a project', how: 'Our method', convEyebrow: 'Our belief', capEyebrow: 'Where we act', capTitle: 'The skills we bring.', stepsEyebrow: 'From need to result', stepsTitle: 'Clear progress at every step.', comEyebrow: 'Our commitments' }
})
usePageSeo(`expertise-${slug}`)
const abs = useAbsUrl()
useSchema(() => ({ '@context': 'https://schema.org', '@type': 'Service', name: page.value.title, serviceType: SEO[`expertise-${slug}`]![locale.value].t, description: SEO[`expertise-${slug}`]![locale.value].d, provider: { '@type': 'Organization', name: 'MONARQ' }, areaServed: { '@type': 'Country', name: locale.value === 'fr' ? 'Cameroun' : 'Cameroon' }, url: abs(`/expertises/${slug}`) }))
</script>

<template>
  <div class="expertise-detail">
    <PageHero :eyebrow="`${c.eyebrow} / ${page.title}`" :title="page.promise" :accent="page.accent" :description="page.text" :object="objectBySlug[slug as keyof typeof objectBySlug]" :note="page.note"
      :back="{ to: '/expertises', label: c.all }" :ctas="[{ to: '/demander-un-projet', label: c.talk }, { to: '#methode', label: c.how, variant: 'ghost' }]" />

    <section class="section section-light"><div class="container detail-intro" v-reveal><p class="eyebrow">{{ c.convEyebrow }}</p><h2 class="section-title">{{ page.intro }}</h2></div></section>

    <section class="section section-lavender"><div class="container">
      <div class="section-heading" v-reveal><p class="eyebrow">{{ c.capEyebrow }}</p><h2 class="section-title">{{ c.capTitle }}</h2></div>
      <ol class="service-grid"><li v-for="(item, index) in page.items" :key="item" v-reveal="index % 4"><span>{{ String(index + 1).padStart(2, '0') }}</span><h3>{{ item }}</h3></li></ol>
    </div></section>

    <div id="methode"><NumberedSteps :eyebrow="c.stepsEyebrow" :title="c.stepsTitle" :items="page.steps" tone="deep" /></div>
    <NumberedRows :eyebrow="c.comEyebrow" :title="page.result" :items="page.commitments" tone="plain" />
    <HomeCta />
  </div>
</template>

<style scoped>
.detail-intro { max-width: 1050px; }
.detail-intro .section-title { max-width: 950px; font-size: clamp(26px, 3.6vw, 44px); line-height: 1.2; }
.section-heading { margin-bottom: 40px; }
.service-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 0; padding: 0; list-style: none; }
.service-grid li { min-height: 160px; display: flex; flex-direction: column; padding: 22px; border: 1px solid rgba(33,21,47,.12); border-radius: 12px; background: rgba(250,248,251,.5); transition: transform .3s ease, border-color .3s ease; }
.service-grid li:hover { transform: translateY(-4px); border-color: var(--digital); }
.service-grid li span { color: var(--digital); font-size: 11px; font-weight: 800; }
.service-grid li h3 { margin: auto 0 0; font-size: 17px; }
@media (max-width: 760px) { .service-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 480px) { .service-grid { grid-template-columns: 1fr; } }
</style>
