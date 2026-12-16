<script setup lang="ts">
const route = useRoute()
const pages: Record<string, { title: string; promise: string; text: string; intro: string; items: string[]; steps: { title: string; text: string }[]; result: string }> = {
  products: { title: 'MONARQ Products', promise: 'Créer des produits numériques qui répondent à de vrais usages.', text: 'Nous imaginons, concevons et exploitons nos propres produits numériques.', intro: 'Un produit ne commence pas par une liste de fonctionnalités. Il commence par un besoin récurrent, une friction à supprimer ou une possibilité à rendre accessible.', items: ['SaaS et plateformes', 'Logiciels métier', 'Outils de productivité', 'Solutions de réservation', 'Technologies spécialisées', 'Écosystèmes numériques'], steps: [{ title: 'Repérer', text: 'Identifier un problème concret et vérifier qu’il mérite une réponse.' }, { title: 'Valider', text: 'Confronter l’idée aux usages et définir une première proposition de valeur.' }, { title: 'Lancer', text: 'Construire un produit cohérent, mesurable et prêt à être utilisé.' }, { title: 'Améliorer', text: 'Faire évoluer le produit à partir des retours et des usages réels.' }], result: 'Des produits utiles, maintenables et conçus pour progresser.' },
  studio: { title: 'MONARQ Studio', promise: 'Passer d’une vision à un produit numérique concret.', text: 'Nous accompagnons les organisations dans la conception et le développement de solutions sur mesure.', intro: 'Une bonne idée a besoin d’un cadre, d’une expérience claire et d’une architecture solide. Studio réunit ces compétences pour transformer une intention en produit exploitable.', items: ['Discovery et cadrage produit', 'Conception UX/UI', 'Prototypage et MVP', 'Développement frontend', 'Développement backend et API', 'Architecture applicative', 'Intégration de services', 'Maintenance évolutive'], steps: [{ title: 'Cadrer', text: 'Aligner les objectifs, les utilisateurs, le périmètre et les contraintes.' }, { title: 'Concevoir', text: 'Structurer les parcours et prototyper les expériences essentielles.' }, { title: 'Développer', text: 'Construire par étapes, tester et documenter les décisions.' }, { title: 'Mettre en service', text: 'Préparer le lancement et organiser les évolutions.' }], result: 'Un produit adapté au contexte métier, sans complexité inutile.' },
  systems: { title: 'MONARQ Systems', promise: 'Connecter, simplifier et faire évoluer les systèmes.', text: 'Nous modernisons les fondations numériques et fluidifions les opérations des organisations.', intro: 'Les outils isolés, les tâches répétitives et les systèmes vieillissants freinent la croissance. Systems aide à rendre l’ensemble plus cohérent, plus lisible et plus efficace.', items: ['Automatisation des processus', 'Intelligence artificielle appliquée', 'API et interopérabilité', 'Architecture et modernisation', 'Données et intégration', 'Cloud et infrastructure', 'Sécurité applicative'], steps: [{ title: 'Cartographier', text: 'Comprendre les outils, les flux de données et les points de friction.' }, { title: 'Prioriser', text: 'Identifier les améliorations qui apportent une valeur mesurable.' }, { title: 'Connecter', text: 'Intégrer les services et automatiser les opérations ciblées.' }, { title: 'Maîtriser', text: 'Documenter, surveiller et faire évoluer les systèmes.' }], result: 'Un environnement numérique mieux connecté, plus fiable et évolutif.' }
}
const slug = computed(() => String(route.params.slug))
const page = computed(() => pages[slug.value])
if (!page.value) throw createError({ statusCode: 404, statusMessage: 'Expertise introuvable', fatal: true })
useSeoMeta({ title: () => `${page.value!.title} — Expertise MONARQ`, description: () => page.value!.text, ogTitle: () => page.value!.title, ogDescription: () => page.value!.text })
</script>

<template>
  <div v-if="page" class="expertise-detail">
    <section class="page-hero section-dark detail-hero"><div class="container" v-reveal><NuxtLink to="/expertises" class="back-link"><Icon name="mdi:arrow-left" size="15" /> Toutes les expertises</NuxtLink><p class="eyebrow">Expertise / {{ page.title }}</p><h1 class="display">{{ page.promise }}</h1><p class="lead">{{ page.text }}</p></div></section>
    <section class="section section-light"><div class="container detail-intro" v-reveal><p class="eyebrow">Notre conviction</p><h2 class="section-title">{{ page.intro }}</h2></div></section>
    <section class="section section-lavender"><div class="container"><div class="section-heading" v-reveal><p class="eyebrow">Notre champ d’action</p><h2 class="section-title">Les compétences mobilisées.</h2></div><div class="service-grid"><article v-for="(item,index) in page.items" :key="item" v-reveal><span>{{ String(index+1).padStart(2,'0') }}</span><h2>{{ item }}</h2></article></div></div></section>
    <section class="section section-light"><div class="container detail-process"><div v-reveal><p class="eyebrow">Du besoin au résultat</p><h2 class="section-title">Une progression<br>lisible à chaque étape.</h2></div><ol class="detail-steps"><li v-for="(step,index) in page.steps" :key="step.title" v-reveal><span>{{ String(index+1).padStart(2,'0') }}</span><div><h3>{{ step.title }}</h3><p>{{ step.text }}</p></div></li></ol></div></section>
    <section class="section section-dark"><div class="container detail-result" v-reveal><div><p class="eyebrow">Ce que nous visons</p><h2 class="section-title">{{ page.result }}</h2></div><NuxtLink to="/demander-un-projet" class="button button-primary">Échanger sur votre besoin <Icon name="mdi:arrow-top-right" size="17" /></NuxtLink></div></section>
  </div>
</template>

<style scoped>
.detail-hero { min-height: 590px; padding-top: 170px; padding-bottom: 90px; }
.detail-hero .container { max-width: 1100px; }
.back-link { display: inline-flex; align-items: center; gap: 8px; margin-bottom: 48px; color: #c9bdcf; font-size: 11px; }
.detail-hero .display { max-width: 900px; font-size: clamp(40px, 6vw, 72px); }
.detail-hero .lead { max-width: 680px; margin-top: 24px; font-size: 15px; }
.detail-intro { max-width: 1050px; }
.detail-intro .section-title { max-width: 950px; font-size: clamp(28px, 4vw, 48px); line-height: 1.18; }
.section-heading { margin-bottom: 40px; }
.service-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; }
.service-grid article { min-height: 170px; display: flex; flex-direction: column; padding: 22px; border: 1px solid rgba(33,21,47,.12); border-radius: 12px; background: rgba(250,248,251,.5); }
.service-grid article span { color: var(--digital); font-size: 11px; font-weight: 800; }
.service-grid article h2 { margin: auto 0 0; font-size: 17px; }
.detail-process { display: grid; grid-template-columns: .9fr 1.1fr; gap: 70px; }
.detail-steps { display: grid; gap: 0; margin: 0; padding: 0; list-style: none; }
.detail-steps li { display: grid; grid-template-columns: 45px 1fr; gap: 15px; padding: 20px 0; border-bottom: 1px solid rgba(33,21,47,.14); }
.detail-steps li:first-child { padding-top: 0; }
.detail-steps li > span { color: var(--digital); font-size: 11px; font-weight: 800; }
.detail-steps h3 { margin: 0 0 7px; font-size: 18px; }
.detail-steps p { margin: 0; color: #665d6c; font-size: 12px; line-height: 1.7; }
.detail-result { display: flex; align-items: end; justify-content: space-between; gap: 40px; }
.detail-result .section-title { max-width: 730px; font-size: clamp(32px, 4vw, 52px); }
.detail-result .button { flex: 0 0 auto; width: auto; }
@media (max-width: 760px) { .service-grid { grid-template-columns: repeat(2,1fr); } .detail-process { grid-template-columns: 1fr; gap: 35px; } .detail-result { align-items: stretch; flex-direction: column; } }
@media (max-width: 480px) { .service-grid { grid-template-columns: 1fr; } .detail-hero { padding-top: 140px; } }
</style>
