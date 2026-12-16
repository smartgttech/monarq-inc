<script setup lang="ts">
const services = [
  { number: '01', title: 'Conseil & stratégie digitale', text: 'Clarifier les objectifs, prioriser les opportunités et définir une trajectoire réaliste.', domain: 'Cadrage' },
  { number: '02', title: 'Conception UX/UI', text: 'Transformer les besoins en parcours simples, interfaces accessibles et expériences cohérentes.', domain: 'Expérience' },
  { number: '03', title: 'Développement de solutions', text: 'Construire des applications web, plateformes SaaS et logiciels métier sur mesure.', domain: 'Ingénierie' },
  { number: '04', title: 'Intelligence artificielle', text: 'Intégrer des capacités IA utiles dans des processus et produits maîtrisés.', domain: 'Intelligence' },
  { number: '05', title: 'Automatisation & intégration', text: 'Connecter les outils, réduire les tâches répétitives et fiabiliser les échanges de données.', domain: 'Systèmes' },
  { number: '06', title: 'Maintenance & évolution', text: 'Faire durer les solutions grâce au suivi, à la correction et à l’amélioration continue.', domain: 'Continuité' }
]
useSeoMeta({ title: 'Services digitaux — Conseil, conception et développement', description: 'Conseil digital, UX/UI, développement logiciel, intelligence artificielle, automatisation et maintenance par MONARQ.' })
</script>
<template>
  <div>
    <section class="page-hero section-dark services-hero"><div class="container" v-reveal><p class="eyebrow">Nos services</p><h1 class="display">Les bonnes compétences,<br>au bon moment.</h1><p class="lead">Du cadrage initial à l’évolution continue, nous réunissons les expertises nécessaires pour transformer vos enjeux en solutions concrètes.</p></div></section>
    <section class="section section-light"><div class="container"><div class="section-heading" v-reveal><p class="eyebrow">Ce que nous pouvons prendre en charge</p><h2 class="section-title">Un accompagnement qui suit votre réalité.</h2></div><div class="service-catalog"><article v-for="service in services" :key="service.number" v-reveal><span class="service-number">{{ service.number }}</span><div><p>{{ service.domain }}</p><h2>{{ service.title }}</h2><span>{{ service.text }}</span></div><NuxtLink to="/demander-un-devis" :aria-label="`Demander un devis pour ${service.title}`"><Icon name="mdi:arrow-up-right" size="20" /></NuxtLink></article></div></div></section>
    <section class="section section-lavender"><div class="container service-end" v-reveal><div><p class="eyebrow">Un besoin particulier</p><h2 class="section-title">Commençons par votre objectif.</h2><p>Le périmètre et les compétences sont définis en fonction de votre contexte, pas l’inverse.</p></div><NuxtLink to="/consultation" class="button button-dark">Demander une consultation <Icon name="mdi:arrow-top-right" size="17" /></NuxtLink></div></section>
  </div>
</template>
<style scoped>
.services-hero { min-height: 540px; padding-top: 170px; padding-bottom: 80px; }
.services-hero .container { max-width: 1100px; }
.services-hero .display { font-size: clamp(40px, 6vw, 72px); }
.services-hero .lead { max-width: 650px; margin-top: 24px; font-size: 15px; }
.section-heading { max-width: 760px; margin-bottom: 48px; }
.service-catalog { border-top: 1px solid rgba(33,21,47,.15); }
.service-catalog article { display: grid; grid-template-columns: 70px 1fr 40px; align-items: center; gap: 24px; padding: 27px 0; border-bottom: 1px solid rgba(33,21,47,.15); }
.service-number { color: var(--digital); font-size: 11px; font-weight: 800; }
.service-catalog article div > p { margin: 0 0 7px; color: var(--digital); font-size: 9px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
.service-catalog h2 { margin: 0 0 7px; font-size: 20px; }
.service-catalog article div > span { color: #6d6373; font-size: 12px; line-height: 1.7; }
.service-catalog article > a { display: grid; place-items: center; width: 38px; height: 38px; border: 1px solid rgba(33,21,47,.2); border-radius: 50%; transition: color .2s, background .2s; }
.service-catalog article > a:hover { color: white; background: var(--royal); }
.service-end { display: flex; align-items: end; justify-content: space-between; gap: 40px; }
.service-end .section-title { font-size: clamp(32px, 4vw, 48px); }
.service-end p:not(.eyebrow) { color: #665d6c; font-size: 13px; }
.service-end .button { flex: 0 0 auto; width: auto; }
@media(max-width:650px) { .service-catalog article { grid-template-columns: 36px 1fr 34px; gap: 12px; } .service-catalog h2 { font-size: 17px; } .service-end { align-items: stretch; flex-direction: column; } }
</style>
