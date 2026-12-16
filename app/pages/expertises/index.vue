<script setup lang="ts">
const domains = [
  { number: '01', name: 'MONARQ Products', slug: 'products', promise: 'Créer ce qui n’existe pas encore.', text: 'Nous imaginons et faisons grandir nos propres produits numériques. Chaque produit part d’un usage concret, évolue avec ses utilisateurs et s’inscrit dans la durée.', capabilities: ['SaaS et plateformes', 'Logiciels métier', 'Produits spécialisés'], outcome: 'Des produits utiles, cohérents et prêts à évoluer.', accent: 'products' },
  { number: '02', name: 'MONARQ Studio', slug: 'studio', promise: 'Donner une forme solide aux idées.', text: 'Nous accompagnons les organisations de la première intuition jusqu’à la mise en production : stratégie, expérience, architecture et développement.', capabilities: ['Stratégie produit et MVP', 'UX/UI et développement', 'Architecture et intégration'], outcome: 'Un produit numérique clair, fiable et exploitable.', accent: 'studio' },
  { number: '03', name: 'MONARQ Systems', slug: 'systems', promise: 'Faire mieux fonctionner l’existant.', text: 'Nous connectons les outils, simplifions les opérations et modernisons les fondations techniques pour rendre les organisations plus efficaces.', capabilities: ['Automatisation et IA', 'API et intégrations', 'Données, cloud et modernisation'], outcome: 'Des systèmes connectés, maîtrisés et évolutifs.', accent: 'systems' }
]
const method = [
  { number: '01', title: 'Écouter', text: 'Comprendre le contexte, les utilisateurs, les contraintes et le résultat attendu.' },
  { number: '02', title: 'Clarifier', text: 'Définir la bonne réponse avant de choisir la technologie.' },
  { number: '03', title: 'Construire', text: 'Avancer par étapes, avec des choix explicites et une qualité vérifiable.' },
  { number: '04', title: 'Faire grandir', text: 'Mesurer, ajuster et accompagner la solution après son lancement.' }
]
useSeoMeta({
  title: 'Nos expertises — Products, Studio & Systems',
  description: 'Découvrez les trois domaines MONARQ : création de produits numériques, développement de solutions sur mesure et modernisation des systèmes.',
  ogTitle: 'Les expertises MONARQ',
  ogDescription: 'Trois domaines complémentaires pour concevoir, construire et faire évoluer les technologies qui comptent.'
})
</script>

<template>
  <div class="expertise-page">
    <section class="page-hero section-dark expertise-hero">
      <div class="container" v-reveal>
        <p class="eyebrow">Ce que nous faisons</p>
        <h1 class="display">Trois expertises.<br><span class="text-accent">Une même exigence.</span></h1>
        <p class="lead">Une idée devient un produit. Un produit s’intègre à une organisation. Un système bien pensé lui permet d’aller plus loin. MONARQ intervient à chaque étape de cette trajectoire.</p>
        <a class="hero-scroll" href="#domaines">Explorer nos domaines <Icon name="mdi:arrow-down" size="16" /></a>
      </div>
      <div class="expertise-hero-mark" aria-hidden="true"><span>01</span><span>02</span><span>03</span></div>
    </section>

    <section id="domaines" class="section section-light domains-section">
      <div class="container">
        <div class="section-heading" v-reveal>
          <p class="eyebrow">Nos domaines d’intervention</p>
          <h2 class="section-title">De la première idée<br>à l’écosystème complet.</h2>
          <p class="section-intro">Chaque domaine répond à un enjeu différent. Ensemble, ils forment une approche continue de la transformation numérique.</p>
        </div>
        <div class="domain-list">
          <article v-for="domain in domains" :key="domain.slug" class="domain-card" :class="`domain-${domain.accent}`" v-reveal>
            <div class="domain-index">{{ domain.number }} <span> / 03</span></div>
            <div class="domain-main">
              <p class="domain-kicker">{{ domain.name }}</p>
              <h3>{{ domain.promise }}</h3>
              <p class="domain-description">{{ domain.text }}</p>
              <NuxtLink :to="`/expertises/${domain.slug}`" class="text-link">Explorer ce domaine <Icon name="mdi:arrow-up-right" size="17" /></NuxtLink>
            </div>
            <div class="domain-aside">
              <span class="aside-label">Ce que cela couvre</span>
              <ul><li v-for="item in domain.capabilities" :key="item">{{ item }}</li></ul>
              <p class="domain-outcome">{{ domain.outcome }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section section-lavender method-section">
      <div class="container">
        <div class="method-heading" v-reveal><p class="eyebrow">Notre manière d’avancer</p><h2 class="section-title">Pas de technologie<br>pour la technologie.</h2><p class="section-intro">Nous partons du problème, pas d’une solution préfabriquée. La méthode s’adapte au contexte, mais l’exigence reste la même.</p></div>
        <ol class="method-timeline"><li v-for="step in method" :key="step.number" v-reveal><span>{{ step.number }}</span><div><h3>{{ step.title }}</h3><p>{{ step.text }}</p></div></li></ol>
      </div>
    </section>

    <section class="section section-dark expertise-cta">
      <div class="container expertise-cta-inner" v-reveal><div><p class="eyebrow">La suite commence ici</p><h2 class="section-title">Vous avez un défi.<br>Construisons la réponse.</h2><p class="lead">Présentez-nous votre contexte. Nous vous aiderons à identifier le bon point de départ.</p></div><NuxtLink to="/demander-un-projet" class="button button-primary">Parler de votre projet <Icon name="mdi:arrow-top-right" size="17" /></NuxtLink></div>
    </section>
  </div>
</template>

<style scoped>
.expertise-hero { min-height: 610px; padding-top: 190px; padding-bottom: 90px; position: relative; overflow: hidden; }
.expertise-hero .container { position: relative; z-index: 1; max-width: 1120px; }
.expertise-hero .display { max-width: 920px; font-size: clamp(42px, 6.2vw, 76px); }
.text-accent { color: var(--coral); }
.expertise-hero .lead { max-width: 690px; margin-top: 25px; font-size: 16px; }
.hero-scroll { display: inline-flex; align-items: center; gap: 10px; margin-top: 38px; color: #e9e1ee; font-size: 11px; font-weight: 700; }
.expertise-hero-mark { position: absolute; right: max(6vw, calc((100vw - 1440px)/2)); bottom: 65px; display: flex; gap: 10px; opacity: .15; font-size: clamp(36px, 5vw, 72px); font-weight: 800; letter-spacing: -.08em; }
.section-heading { max-width: 780px; margin-bottom: 54px; }
.section-intro { max-width: 620px; margin-top: 18px; color: #6d6373; font-size: 14px; line-height: 1.8; }
.domain-list { border-top: 1px solid rgba(33,21,47,.16); }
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
.method-section .container { display: grid; grid-template-columns: .9fr 1.1fr; gap: 80px; }
.method-heading .section-intro { max-width: 430px; }
.method-timeline { display: grid; gap: 0; margin: 0; padding: 0; list-style: none; }
.method-timeline li { display: grid; grid-template-columns: 54px 1fr; gap: 18px; padding: 22px 0; border-bottom: 1px solid rgba(33,21,47,.14); }
.method-timeline li:first-child { padding-top: 0; }
.method-timeline li > span { color: var(--digital); font-size: 11px; font-weight: 800; }
.method-timeline h3 { margin: 0 0 6px; font-size: 18px; }
.method-timeline p { max-width: 430px; margin: 0; color: #665d6c; font-size: 12px; line-height: 1.75; }
.expertise-cta-inner { display: flex; align-items: end; justify-content: space-between; gap: 40px; }
.expertise-cta .section-title { font-size: clamp(34px, 4vw, 52px); }
.expertise-cta .lead { max-width: 530px; margin-top: 18px; font-size: 14px; }
.expertise-cta .button { flex: 0 0 auto; width: auto; }
@media (max-width: 800px) { .domain-card { grid-template-columns: 45px 1fr; gap: 18px; } .domain-aside { grid-column: 2; } .method-section .container { grid-template-columns: 1fr; gap: 40px; } }
@media (max-width: 600px) { .expertise-hero { min-height: 570px; padding-top: 150px; } .expertise-hero .display { font-size: clamp(39px, 11vw, 56px); } .expertise-hero-mark { right: 20px; bottom: 28px; } .domain-card { padding: 30px 0; } .domain-main h3 { font-size: 26px; } .expertise-cta-inner { align-items: stretch; flex-direction: column; } }
</style>
