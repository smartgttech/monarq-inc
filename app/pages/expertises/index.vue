<script setup lang="ts">
/** Expertises : hero principal, 3 domaines (liens vers les pages Products/Studio/Systems), méthode, CTA final. */
const c = useCopy({
  fr: {
    seoTitle: 'Nos expertises — Products, Studio & Systems', seoDesc: 'Découvrez les trois domaines MONARQ : création de produits numériques, développement de solutions sur mesure et modernisation des systèmes.',
    eyebrow: 'Ce que nous faisons', title: 'Trois expertises.', accent: 'Une même exigence.',
    lead: 'Une idée devient un produit. Un produit s’intègre à une organisation. Un système bien pensé lui permet d’aller plus loin. MONARQ intervient à chaque étape de cette trajectoire.',
    note: 'TROIS EXPERTISES · UNE EXIGENCE', explore: 'Explorer nos domaines', talk: 'Parler de votre projet',
    headEyebrow: 'Nos domaines d’intervention', headTitle: 'De la première idée à l’écosystème complet.', headIntro: 'Chaque domaine répond à un enjeu différent. Ensemble, ils forment une approche continue de la transformation numérique.',
    kicker: 'Explorer ce domaine', covers: 'Ce que cela couvre',
    domains: [
      { slug: 'products', name: 'MONARQ Products', promise: 'Créer ce qui n’existe pas encore.', text: 'Nous imaginons et faisons grandir nos propres produits numériques. Chaque produit part d’un usage concret, évolue avec ses utilisateurs et s’inscrit dans la durée.', caps: ['SaaS et plateformes', 'Logiciels métier', 'Produits spécialisés'], outcome: 'Des produits utiles, cohérents et prêts à évoluer.' },
      { slug: 'studio', name: 'MONARQ Studio', promise: 'Donner une forme solide aux idées.', text: 'Nous accompagnons les organisations de la première intuition jusqu’à la mise en production : stratégie, expérience, architecture et développement.', caps: ['Stratégie produit et MVP', 'UX/UI et développement', 'Architecture et intégration'], outcome: 'Un produit numérique clair, fiable et exploitable.' },
      { slug: 'systems', name: 'MONARQ Systems', promise: 'Faire mieux fonctionner l’existant.', text: 'Nous connectons les outils, simplifions les opérations et modernisons les fondations techniques pour rendre les organisations plus efficaces.', caps: ['Automatisation et IA', 'API et intégrations', 'Données, cloud et modernisation'], outcome: 'Des systèmes connectés, maîtrisés et évolutifs.' }
    ],
    methodEyebrow: 'Notre manière d’avancer', methodTitle: 'Pas de technologie pour la technologie.',
    method: [['Écouter', 'Comprendre le contexte, les utilisateurs, les contraintes et le résultat attendu.'], ['Clarifier', 'Définir la bonne réponse avant de choisir la technologie.'], ['Construire', 'Avancer par étapes, avec des choix explicites et une qualité vérifiable.'], ['Faire grandir', 'Mesurer, ajuster et accompagner la solution après son lancement.']]
  },
  en: {
    seoTitle: 'Our expertise — Products, Studio & Systems', seoDesc: 'Discover MONARQ’s three disciplines: building digital products, developing tailor-made solutions and modernising systems.',
    eyebrow: 'What we do', title: 'Three disciplines.', accent: 'One standard.',
    lead: 'An idea becomes a product. A product fits into an organisation. A well-designed system lets it go further. MONARQ is involved at every step of that journey.',
    note: 'THREE DISCIPLINES · ONE STANDARD', explore: 'Explore our disciplines', talk: 'Talk about your project',
    headEyebrow: 'Where we work', headTitle: 'From the first idea to the complete ecosystem.', headIntro: 'Each discipline answers a different challenge. Together they form a continuous approach to digital transformation.',
    kicker: 'Explore this discipline', covers: 'What it covers',
    domains: [
      { slug: 'products', name: 'MONARQ Products', promise: 'Create what doesn’t exist yet.', text: 'We imagine and grow our own digital products. Each product starts from a real use, evolves with its users and is built to last.', caps: ['SaaS and platforms', 'Business software', 'Specialised products'], outcome: 'Useful, coherent products ready to evolve.' },
      { slug: 'studio', name: 'MONARQ Studio', promise: 'Give ideas a solid shape.', text: 'We support organisations from the first intuition to production: strategy, experience, architecture and development.', caps: ['Product strategy and MVP', 'UX/UI and development', 'Architecture and integration'], outcome: 'A clear, reliable, usable digital product.' },
      { slug: 'systems', name: 'MONARQ Systems', promise: 'Make what exists work better.', text: 'We connect tools, simplify operations and modernise technical foundations to make organisations more efficient.', caps: ['Automation and AI', 'APIs and integrations', 'Data, cloud and modernisation'], outcome: 'Connected, controlled, scalable systems.' }
    ],
    methodEyebrow: 'How we move forward', methodTitle: 'No technology for technology’s sake.',
    method: [['Listen', 'Understand the context, the users, the constraints and the expected result.'], ['Clarify', 'Define the right answer before choosing the technology.'], ['Build', 'Move step by step, with explicit choices and verifiable quality.'], ['Grow', 'Measure, adjust and support the solution after launch.']]
  }
})
useSeoMeta({ title: () => c.value.seoTitle, description: () => c.value.seoDesc, ogTitle: () => c.value.seoTitle, ogDescription: () => c.value.seoDesc })
</script>

<template>
  <div class="expertise-page">
    <PageHero :eyebrow="c.eyebrow" :title="c.title" :accent="c.accent" :description="c.lead" object="prism" :note="c.note"
      :ctas="[{ to: '#domaines', label: c.explore }, { to: '/demander-un-projet', label: c.talk, variant: 'ghost' }]" />

    <section id="domaines" class="section section-light domains-section">
      <div class="container">
        <div class="section-heading" v-reveal>
          <p class="eyebrow">{{ c.headEyebrow }}</p>
          <h2 class="section-title">{{ c.headTitle }}</h2>
          <p class="section-intro">{{ c.headIntro }}</p>
        </div>
        <ol class="domain-list">
          <li v-for="(d, i) in c.domains" :key="d.slug" class="domain-card" v-reveal="i">
            <div class="domain-index">{{ String(i + 1).padStart(2, '0') }} <span> / 03</span></div>
            <div class="domain-main">
              <p class="domain-kicker">{{ d.name }}</p>
              <h3>{{ d.promise }}</h3>
              <p class="domain-description">{{ d.text }}</p>
              <NuxtLink :to="`/expertises/${d.slug}`" class="text-link">{{ c.kicker }} <Icon name="mdi:arrow-up-right" size="17" /></NuxtLink>
            </div>
            <div class="domain-aside">
              <span class="aside-label">{{ c.covers }}</span>
              <ul><li v-for="item in d.caps" :key="item">{{ item }}</li></ul>
              <p class="domain-outcome">{{ d.outcome }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <NumberedSteps :eyebrow="c.methodEyebrow" :title="c.methodTitle" :items="c.method" tone="deep" />
    <HomeCta />
  </div>
</template>

<style scoped>
.section-heading { max-width: 780px; margin-bottom: 54px; }
.section-intro { max-width: 620px; margin-top: 18px; color: #6d6373; font-size: 14px; line-height: 1.8; }
.domain-list { margin: 0; padding: 0; list-style: none; border-top: 1px solid rgba(33,21,47,.16); }
.domain-card { display: grid; grid-template-columns: 100px minmax(0,1.25fr) minmax(220px,.75fr); gap: 35px; padding: 42px 0; border-bottom: 1px solid rgba(33,21,47,.16); }
.domain-index { color: var(--digital); font-size: 12px; font-weight: 750; }
.domain-index span { color: #9c93a2; }
.domain-kicker, .aside-label { margin: 0 0 14px; color: var(--digital); font-size: 10px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; }
.domain-main h3 { max-width: 580px; margin: 0; font-size: clamp(24px, 3vw, 37px); line-height: 1.12; letter-spacing: -.045em; }
.domain-description { max-width: 590px; margin: 16px 0 0; color: #6d6373; font-size: 13px; line-height: 1.8; }
.text-link { display: inline-flex; align-items: center; gap: 8px; margin-top: 22px; color: var(--royal); font-size: 12px; font-weight: 800; }
.domain-aside { padding: 7px 0 0 22px; border-left: 1px solid rgba(33,21,47,.13); }
.domain-aside ul { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }
.domain-aside li { color: #51475a; font-size: 12px; }
.domain-aside li::before { content: '↗'; margin-right: 9px; color: var(--coral); }
.domain-outcome { margin: 24px 0 0; color: #83778d; font-size: 11px; line-height: 1.65; }
@media (max-width: 800px) { .domain-card { grid-template-columns: 45px 1fr; gap: 18px; } .domain-aside { grid-column: 2; } }
@media (max-width: 600px) { .domain-card { padding: 30px 0; } .domain-main h3 { font-size: 26px; } }
</style>
