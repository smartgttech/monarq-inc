<script setup lang="ts">
/**
 * HomeExpertises — section « Expertises techniques » : un ARBRE en CSS pur.
 *
 *  - Un tronc central (dégradé + flux de lumière qui monte).
 *  - 8 domaines = 8 petites cartes accrochées chacune au bout d'une branche courbe,
 *    en zigzag gauche / droite. L'arbre occupe 80 % de la largeur de l'écran.
 *  - Branches dessinées avec de simples bordures arrondies (aucun SVG, aucune image).
 *  - Animations : pousse des branches + apparition des cartes (v-reveal), léger flottement,
 *    survol lumineux, nœud qui pulse au point d'attache.
 *  - Mobile (< 900 px) : tronc à gauche, toutes les branches partent vers la droite.
 *
 * Textes FR/EN centralisés dans `copy`.
 */
const { locale } = useSitePreferences()

const copy = {
  fr: {
    eyebrow: 'Expertises techniques',
    title: 'Une expertise qui couvre tout le cycle de vie d’un produit.',
    lead: 'Huit domaines, une même racine : l’ingénierie logicielle.',
    items: [
      ['Développement logiciel', 'Applications web et mobiles robustes, du MVP à la production.'],
      ['Architecture applicative', 'Des fondations claires, modulaires et prêtes à évoluer.'],
      ['SaaS et multi-tenancy', 'Plateformes multi-clients avec des données bien isolées.'],
      ['Intelligence artificielle', 'Assistants et analyses intelligentes intégrés à vos outils.'],
      ['Automatisation', 'Les tâches répétitives transformées en flux fiables.'],
      ['API et intégrations', 'Vos outils et vos données connectés de façon sûre.'],
      ['Cloud et infrastructure', 'Hébergement, déploiement et supervision pour durer.'],
      ['UX/UI et design systems', 'Des interfaces claires, cohérentes et accessibles.']
    ]
  },
  en: {
    eyebrow: 'Technical expertise',
    title: 'Expertise that covers the whole product life cycle.',
    lead: 'Eight domains, one root: software engineering.',
    items: [
      ['Software development', 'Robust web and mobile apps, from MVP to production.'],
      ['Application architecture', 'Clear, modular foundations ready to evolve.'],
      ['SaaS and multi-tenancy', 'Multi-customer platforms with properly isolated data.'],
      ['Artificial intelligence', 'Smart assistants and analysis built into your tools.'],
      ['Automation', 'Repetitive tasks turned into reliable workflows.'],
      ['APIs and integrations', 'Your tools and data connected, safely.'],
      ['Cloud and infrastructure', 'Hosting, deployment and monitoring built to last.'],
      ['UX/UI and design systems', 'Clear, consistent and accessible interfaces.']
    ]
  }
} as const

const c = computed(() => copy[locale.value])
// Longueur de chaque branche (en % de la demi-largeur) : varie pour un rendu organique
const reach = [62, 74, 54, 68, 78, 58, 66, 72]
</script>

<template>
  <section id="expertises-techniques" class="tx" aria-labelledby="tx-title">
    <div class="tx-glow" aria-hidden="true" />
    <div class="tx-inner">
      <header class="tx-head" v-reveal>
        <p class="tx-eyebrow"><span />{{ c.eyebrow }}<span /></p>
        <h2 id="tx-title" class="tx-title">{{ c.title }}</h2>
        <p class="tx-lead">{{ c.lead }}</p>
      </header>

      <!-- L'arbre : 80 % de la largeur de l'écran. Liste ordonnée = lecture logique pour les lecteurs d'écran -->
      <ol class="tx-tree">
        <li class="tx-trunk" aria-hidden="true" />
        <li v-for="(item, i) in c.items" :key="item[0]" class="tx-cell" :class="i % 2 ? 'is-right' : 'is-left'" :style="{ gridRow: `${i + 1} / span 2`, '--len': `${reach[i]}%`, '--i': i }" v-reveal>
          <span class="tx-branch" aria-hidden="true" />
          <div class="tx-card">
            <span class="tx-num">{{ String(i + 1).padStart(2, '0') }}</span>
            <h3>{{ item[0] }}</h3>
            <p>{{ item[1] }}</p>
          </div>
        </li>
        <li class="tx-ground" aria-hidden="true" />
      </ol>
    </div>
  </section>
</template>

<style scoped>
/* ───────────── Thème (sombre par défaut ; clair dans le bloc non scopé en bas) ───────────── */
.tx {
  --x-bg-1: #2a1a40; --x-bg-2: #231535;
  --x-ink: #f7f5f9; --x-muted: #cdc3d6; --x-accent: #ff9a8f;
  --x-card: rgba(255,255,255,.06); --x-line: rgba(247,245,249,.15);
  --x-bark-1: #b48ae8; --x-bark-2: #7650a8; --x-bark-3: #3d2260; --x-branch: #9a6fd6; --x-node: #ff9a8f;
  position: relative; isolation: isolate; overflow: hidden; color: var(--x-ink);
  padding: clamp(64px, 8vw, 96px) 0 clamp(56px, 7vw, 80px);
  background: linear-gradient(180deg, var(--x-bg-1), var(--x-bg-2));
}
.tx-glow { position: absolute; z-index: -1; top: 24%; left: 50%; width: 60vw; max-width: 820px; aspect-ratio: 1; translate: -50% 0; border-radius: 50%; filter: blur(80px); background: radial-gradient(circle, rgba(151,101,220,.22), transparent 70%); pointer-events: none; }
.tx-inner { width: 80%; margin: 0 auto; } /* 80 % de la largeur de l'écran */

/* ───────────── En-tête (textes réduits) ───────────── */
.tx-head { max-width: 560px; margin: 0 auto clamp(26px, 4vw, 44px); text-align: center; }
.tx-eyebrow { display: flex; align-items: center; justify-content: center; gap: 12px; margin: 0 0 12px; color: var(--x-accent); font-size: 10px; font-weight: 650; letter-spacing: .16em; text-transform: uppercase; }
.tx-eyebrow span { width: 24px; height: 1px; background: #ff786e; }
.tx-title { margin: 0; font-family: 'Manrope Variable', sans-serif; font-size: clamp(20px, 2.1vw, 28px); font-weight: 650; line-height: 1.18; letter-spacing: -.04em; text-wrap: balance; }
.tx-lead { margin: 10px 0 0; color: var(--x-muted); font-size: 13px; line-height: 1.6; }

/* ───────────── Arbre ───────────── */
/* 9 rangées de 78 px ; chaque carte occupe 2 rangées, décalée d'une rangée sur deux → zigzag */
.tx-tree { position: relative; display: grid; grid-template-columns: 1fr 54px 1fr; grid-template-rows: repeat(9, 78px); margin: 0; padding: 0; list-style: none; }

/* Tronc : fin au sommet, qui s'évase en racines à la base */
.tx-trunk { grid-column: 2; grid-row: 1 / -1; position: relative; overflow: hidden; clip-path: polygon(35% 0, 65% 0, 67% 68%, 75% 90%, 100% 100%, 0 100%, 25% 90%, 33% 68%); background: repeating-linear-gradient(90deg, rgba(255,255,255,.07) 0 2px, transparent 2px 7px), linear-gradient(180deg, var(--x-bark-1), var(--x-bark-2) 55%, var(--x-bark-3)); }
/* Flux de lumière qui remonte le tronc en continu */
.tx-trunk::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 0%, rgba(255,255,255,.5) 12%, transparent 26%); background-size: 100% 320%; animation: tx-flow 6s linear infinite; }
/* Lueur de la cime */
.tx-trunk::before { content: ''; position: absolute; top: 0; left: 50%; width: 8px; height: 8px; translate: -50% 0; border-radius: 50%; background: #fff; box-shadow: 0 0 18px 6px var(--x-node); z-index: 1; }
.tx-ground { grid-column: 1 / -1; grid-row: 9; align-self: end; height: 2px; background: linear-gradient(90deg, transparent, var(--x-line) 30%, var(--x-line) 70%, transparent); }

/* Cellule = une branche + sa carte. Les cellules sont en colonne 1 (gauche) ou 3 (droite) */
.tx-cell { position: relative; }
.tx-cell.is-left { grid-column: 1; }
.tx-cell.is-right { grid-column: 3; }
.tx-cell.is-right { grid-row-start: calc(var(--i) + 1); }

/* Branche : coin arrondi dessiné avec des bordures. Part du tronc (horizontale) et se courbe vers le haut */
.tx-branch { position: absolute; bottom: 14px; height: 52px; width: calc(var(--len) + 20px); border-bottom: 4px solid var(--x-branch); transition: border-color .3s ease, filter .3s ease; }
.is-left .tx-branch { right: -20px; border-left: 4px solid var(--x-branch); border-bottom-left-radius: 100%; transform-origin: right bottom; }
.is-right .tx-branch { left: -20px; border-right: 4px solid var(--x-branch); border-bottom-right-radius: 100%; transform-origin: left bottom; }
/* Nœud lumineux au bout de la branche (point d'attache de la carte) */
.tx-branch::after { content: ''; position: absolute; top: -7px; width: 10px; height: 10px; border-radius: 50%; background: var(--x-node); box-shadow: 0 0 12px var(--x-node); animation: tx-pulse 3.2s ease-in-out infinite; animation-delay: calc(var(--i) * -.45s); }
.is-left .tx-branch::after { left: -7px; }
.is-right .tx-branch::after { right: -7px; }

/* Carte : centrée sur le bout de la branche */
.tx-card { position: absolute; top: 0; width: 232px; padding: 12px 14px 13px; border: 1px solid var(--x-line); border-radius: 14px; background: var(--x-card); backdrop-filter: blur(6px); box-shadow: 0 14px 30px -18px rgba(0,0,0,.55); transition: transform .35s cubic-bezier(.16,1,.3,1), border-color .3s ease, box-shadow .35s ease; animation: tx-float 6s ease-in-out infinite alternate; animation-delay: calc(var(--i) * -.8s); }
.is-left .tx-card { right: calc(var(--len) - 116px); }
.is-right .tx-card { left: calc(var(--len) - 116px); }
.tx-num { display: block; margin-bottom: 4px; color: var(--x-accent); font-family: 'Manrope Variable', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: .12em; }
.tx-card h3 { margin: 0 0 3px; font-size: 13px; font-weight: 650; letter-spacing: -.02em; line-height: 1.25; }
.tx-card p { margin: 0; color: var(--x-muted); font-size: 11.5px; line-height: 1.5; }

/* Survol : la carte se soulève, la branche s'illumine */
@media (hover: hover) {
  .tx-cell:hover .tx-card { transform: translateY(-4px) scale(1.03); border-color: rgba(255,120,110,.55); box-shadow: 0 20px 40px -16px rgba(255,120,110,.35); }
  .tx-cell:hover .tx-branch { border-color: #ff9a8f; filter: drop-shadow(0 0 6px rgba(255,154,143,.6)); }
}

/* Apparition (seulement si v-reveal est actif) : la branche pousse depuis le tronc, puis la carte s'ouvre */
.tx-branch { transition: clip-path 1s cubic-bezier(.2,.8,.2,1) .15s, border-color .3s ease, filter .3s ease; }
.reveal:not(.is-visible) .is-left .tx-branch, .is-left.reveal:not(.is-visible) .tx-branch { clip-path: inset(0 0 0 100%); }
.is-right.reveal:not(.is-visible) .tx-branch { clip-path: inset(0 100% 0 0); }
.tx-cell.reveal:not(.is-visible) .tx-card { opacity: 0; scale: .85; }
.tx-card { transition: transform .35s cubic-bezier(.16,1,.3,1), border-color .3s ease, box-shadow .35s ease, opacity .6s ease .7s, scale .7s cubic-bezier(.16,1,.3,1) .7s; }
.tx-branch { clip-path: inset(-20px); }

@keyframes tx-flow { from { background-position: 0 100%; } to { background-position: 0 -220%; } }
@keyframes tx-pulse { 0%, 100% { opacity: .65; scale: .85; } 50% { opacity: 1; scale: 1.25; } }
@keyframes tx-float { from { translate: 0 0; } to { translate: 0 -5px; } }

/* ───────────── Mobile : tronc à gauche, branches vers la droite ───────────── */
@media (max-width: 899px) {
  .tx-inner { width: calc(100% - 32px); }
  .tx-tree { grid-template-columns: 30px 1fr; grid-template-rows: none; row-gap: 14px; }
  .tx-trunk { grid-column: 1; grid-row: 1 / span 8; }
  .tx-ground { display: none; }
  .tx-cell, .tx-cell.is-left, .tx-cell.is-right { grid-column: 2; grid-row: auto !important; display: flex; align-items: center; gap: 0; }
  .tx-branch, .is-left .tx-branch, .is-right .tx-branch { position: static; flex: 0 0 28px; height: 0; width: 28px; border-left: 0; border-right: 0; border-radius: 0; border-bottom: 4px solid var(--x-branch); }
  .tx-branch::after, .is-left .tx-branch::after, .is-right .tx-branch::after { top: -7px; left: auto; right: -5px; }
  .tx-card, .is-left .tx-card, .is-right .tx-card { position: relative; inset: auto; flex: 1; width: auto; }
  .is-left.reveal:not(.is-visible) .tx-branch, .is-right.reveal:not(.is-visible) .tx-branch { clip-path: inset(0 100% 0 0); }
}
</style>

<!-- Mode clair : bloc NON scopé (spécificité supérieure aux règles scoped) -->
<style>
html[data-theme='light'] .tx {
  --x-bg-1: #efeaf4; --x-bg-2: #f7f5f9;
  --x-ink: #21152f; --x-muted: #5f5668; --x-accent: #b8433a;
  --x-card: #fff; --x-line: rgba(33,21,47,.14);
  --x-bark-1: #9a6fd6; --x-bark-2: #6a3fa0; --x-bark-3: #3d2260; --x-branch: #7650a8; --x-node: #ff786e;
}
html[data-theme='light'] .tx .tx-card { box-shadow: 0 16px 30px -20px rgba(48,26,75,.45); }
html[data-theme='light'] .tx .tx-glow { opacity: .45; }
</style>
