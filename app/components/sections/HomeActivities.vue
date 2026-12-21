<script setup lang="ts">
/**
 * HomeActivities — section « Nos activités » (landing page)
 *
 * Trois cartes « mise en avant produit », chacune avec une scène 3D en CSS pur
 * qui joue avec la lumière :
 *   01 PRODUCTS → cube de verre en rotation, cœur lumineux, reflets qui balaient les faces
 *   02 STUDIO   → trois calques (croquis → maquette → interface) qui s'écartent, traversés par un faisceau
 *   03 SYSTEMS  → noyau lumineux et orbites inclinées avec satellites
 *
 * Lumière commune : cône de projecteur, reflet au sol, balayage diagonal,
 * halo qui suit le curseur + légère inclinaison 3D de la carte (souris uniquement).
 *
 * Aucune bibliothèque : CSS + 2 petites fonctions pour le pointeur.
 * Les textes FR/EN sont centralisés dans `copy` (même logique que le hero).
 */
const { locale } = useSitePreferences()

const copy = {
  fr: {
    eyebrow: 'Nos activités',
    title: 'Trois façons de vous aider.',
    lead: 'Nos produits, votre projet ou vos outils actuels : choisissez votre point de départ.',
    cta: 'Découvrir',
    items: [
      { type: 'products', n: '01', name: 'MONARQ PRODUCTS', text: 'Nous concevons nos propres produits.', detail: 'Des logiciels en ligne pour des métiers précis.', caps: ['Logiciels en ligne', 'Plateformes', 'Outils métier', 'Innovation'], link: '/expertises/products' },
      { type: 'studio', n: '02', name: 'MONARQ STUDIO', text: 'Nous créons votre application.', detail: 'De l’idée à la mise en ligne : conseil, design et développement.', caps: ['Conseil', 'Design', 'Développement', 'Mise en ligne'], link: '/expertises/studio' },
      { type: 'systems', n: '03', name: 'MONARQ SYSTEMS', text: 'Nous améliorons vos outils actuels.', detail: 'Moins de saisie à la main, des outils reliés entre eux, l’IA quand elle est utile.', caps: ['Automatisation', 'IA', 'Intégration', 'Infrastructure'], link: '/expertises/systems' }
    ]
  },
  en: {
    eyebrow: 'Our activities',
    title: 'Three disciplines. One standard.',
    lead: 'From product to infrastructure, each activity answers a specific need.',
    cta: 'Explore',
    items: [
      { type: 'products', n: '01', name: 'MONARQ PRODUCTS', text: 'We design our own products.', detail: 'SaaS, platforms, business software and specialised technologies.', caps: ['SaaS', 'Platforms', 'Business software', 'Technology'], link: '/expertises/products' },
      { type: 'studio', n: '02', name: 'MONARQ STUDIO', text: 'We build products for businesses.', detail: 'Strategy, design, UX/UI, development and launch.', caps: ['Strategy', 'UX/UI', 'Development', 'Launch'], link: '/expertises/studio' },
      { type: 'systems', n: '03', name: 'MONARQ SYSTEMS', text: 'We transform business systems.', detail: 'Automation, AI, integration, data, infrastructure and modernisation.', caps: ['Automation', 'AI', 'Integration', 'Infrastructure'], link: '/expertises/systems' }
    ]
  }
} as const

const c = computed(() => copy[locale.value])

/**
 * Pointeur : met à jour des variables CSS directement sur la carte (aucun re-render Vue).
 *  --mx/--my : position du halo lumineux · --rx/--ry : inclinaison · --sx/--sy : parallaxe de la scène
 * Réservé à la souris : sur tactile, seules les animations automatiques jouent.
 */
function onMove(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  const el = event.currentTarget as HTMLElement
  const r = el.getBoundingClientRect()
  const x = (event.clientX - r.left) / r.width
  const y = (event.clientY - r.top) / r.height
  el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`)
  el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`)
  el.style.setProperty('--rx', `${((0.5 - y) * 7).toFixed(2)}deg`)
  el.style.setProperty('--ry', `${((x - 0.5) * 9).toFixed(2)}deg`)
  el.style.setProperty('--sx', `${((0.5 - x) * 16).toFixed(1)}px`)
  el.style.setProperty('--sy', `${((0.5 - y) * 10).toFixed(1)}px`)
}
function onLeave(event: PointerEvent) {
  const el = event.currentTarget as HTMLElement
  for (const v of ['--mx', '--my', '--rx', '--ry', '--sx', '--sy']) el.style.removeProperty(v)
}
</script>

<template>
  <section id="nos-activites" class="act" aria-labelledby="act-title">
    <!-- Halos décoratifs statiques -->
    <div class="act-glow act-glow-a" aria-hidden="true" />
    <div class="act-glow act-glow-b" aria-hidden="true" />

    <div class="container act-inner">
      <!-- Titre de section : compact et centré -->
      <header class="act-head" v-reveal>
        <p class="act-eyebrow"><span />{{ c.eyebrow }}<span /></p>
        <h2 id="act-title" class="act-title">{{ c.title }}</h2>
        <p class="act-lead">{{ c.lead }}</p>
      </header>

      <ul class="act-grid">
        <!-- L'élément <li> porte v-reveal (animation d'entrée) ; l'inclinaison 3D est sur .card
             pour que les deux transformations ne se contredisent pas. -->
        <li v-for="(item, i) in c.items" :key="item.type" v-reveal :style="{ '--d': i }">
          <article class="card" :class="`card-${item.type}`" @pointermove="onMove" @pointerleave="onLeave">
            <!-- ───── Scène 3D éclairée ───── -->
            <div class="stage" aria-hidden="true">
              <div class="beam" />
              <div class="floor" />
              <span class="num">{{ item.n }}</span>

              <div class="scene">
                <!-- PRODUCTS : cube de verre + cœur lumineux + tuiles flottantes -->
                <template v-if="item.type === 'products'">
                  <div class="cube">
                    <i class="face f1" /><i class="face f2" /><i class="face f3" /><i class="face f4" /><i class="face f5" /><i class="face f6" />
                    <b class="core" />
                  </div>
                  <span class="tile t1" /><span class="tile t2" />
                </template>

                <!-- STUDIO : croquis → maquette → interface, traversés par un faisceau -->
                <div v-else-if="item.type === 'studio'" class="layers">
                  <i class="layer l1" /><i class="layer l2" /><i class="layer l3" /><i class="scan" />
                </div>

                <!-- SYSTEMS : noyau lumineux + trois orbites -->
                <div v-else class="atom">
                  <b class="core" />
                  <i class="ring r1"><span class="sat" /></i>
                  <i class="ring r2"><span class="sat" /></i>
                  <i class="ring r3"><span class="sat" /></i>
                </div>
              </div>
            </div>

            <!-- ───── Contenu ───── -->
            <div class="card-body">
              <h3 class="name">{{ item.name }}</h3>
              <p class="text">{{ item.text }}</p>
              <p class="detail">{{ item.detail }}</p>
              <ul class="caps">
                <li v-for="cap in item.caps" :key="cap">{{ cap }}</li>
              </ul>
              <!-- Le ::after du lien étend la zone cliquable à toute la carte -->
              <NuxtLink :to="item.link" class="go">{{ c.cta }}<span class="sr-only"> : {{ item.name }}</span> <Icon name="mdi:arrow-top-right" size="16" /></NuxtLink>
            </div>
          </article>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
/* ───────────── Thème : sombre par défaut ; le mode clair est dans le bloc non scopé en bas ───────────── */
.act {
  --a-bg-1: #21152f; --a-bg-2: #1a1027;
  --a-ink: #f7f5f9; --a-muted: #cdc3d6; --a-accent: #ff9a8f;
  --a-line: rgba(247,245,249,.12); --a-card: rgba(255,255,255,.04); --a-chip: rgba(255,255,255,.06);
  position: relative; isolation: isolate; overflow: hidden;
  /* Toute la hauteur de l'écran (svh = tient compte des barres mobiles) */
  min-height: 100vh; min-height: 100svh;
  display: flex; align-items: center;
  /* 64 px d'en-tête fixe + respiration */
  padding: 88px 0 40px;
  scroll-margin-top: 0;
  color: var(--a-ink);
  background: linear-gradient(180deg, var(--a-bg-1), var(--a-bg-2));
}
.act-glow { position: absolute; z-index: -1; border-radius: 50%; filter: blur(80px); pointer-events: none; }
.act-glow-a { top: -10%; left: 50%; width: 60vw; max-width: 820px; aspect-ratio: 1.6; translate: -50% 0; background: radial-gradient(ellipse, rgba(151,101,220,.24), transparent 70%); }
.act-glow-b { bottom: -25%; right: -8%; width: 40vw; max-width: 560px; aspect-ratio: 1; background: radial-gradient(circle, rgba(255,119,111,.14), transparent 70%); }
.act-inner { width: min(calc(100% - 48px), var(--max-width)); }

/* ───────────── Titre de section (centré, compact) ───────────── */
.act-head { max-width: 640px; margin: 0 auto clamp(20px, 3.6vh, 38px); text-align: center; }
.act-eyebrow { display: flex; align-items: center; justify-content: center; gap: 12px; margin: 0 0 14px; color: var(--a-accent); font-size: 10px; font-weight: 650; letter-spacing: .16em; text-transform: uppercase; }
.act-eyebrow span { width: 24px; height: 1px; background: #ff786e; }
.act-title { margin: 0; font-family: 'Manrope Variable', sans-serif; font-size: clamp(22px, 2.3vw, 31px); font-weight: 650; line-height: 1.15; letter-spacing: -.045em; }
.act-lead { margin: 10px 0 0; color: var(--a-muted); font-size: 13.5px; line-height: 1.6; }

/* ───────────── Grille de cartes ───────────── */
/* Disposition « bento » : 1 grande carte verticale à gauche + 2 cartes horizontales empilées à droite.
   Gap de 5 px. La hauteur s'adapte à l'écran pour que la section tienne dans 100vh. */
.act-grid {
  display: grid; grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr); grid-template-rows: repeat(2, minmax(min-content, 1fr)); gap: 5px;
  min-height: clamp(440px, calc(100svh - 270px), 640px); margin: 0; padding: 0; list-style: none;
}
.act-grid > li { display: flex; }
.act-grid > li:first-child { grid-row: 1 / span 2; }

.card {
  --acc: #ff786e; --acc2: #7650a8;
  position: relative; flex: 1; display: flex; flex-direction: column; overflow: hidden;
  border: 1px solid var(--a-line); border-radius: 20px; background: var(--a-card);
  box-shadow: 0 34px 60px -36px rgba(0,0,0,.55);
  /* Inclinaison pilotée par le pointeur (valeurs 0 au repos) */
  transform: perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform .35s cubic-bezier(.2,.8,.2,1), border-color .35s ease, box-shadow .45s ease;
}
.card-studio { --acc: #a77be0; --acc2: #ff786e; }
.card-systems { --acc: #f17b9e; --acc2: #7650a8; }
/* Halo de lumière qui suit le curseur */
.card::before { content: ''; position: absolute; inset: 0; z-index: 4; pointer-events: none; opacity: 0; transition: opacity .4s ease; background: radial-gradient(380px circle at var(--mx, 50%) var(--my, 0%), rgba(255,160,150,.16), transparent 60%); }
@media (hover: hover) {
  .card:hover { border-color: rgba(255,120,110,.5); box-shadow: 0 40px 70px -34px rgba(255,120,110,.28); }
  .card:hover::before { opacity: 1; }
}

/* ───────────── Scène 3D (toujours sombre : c'est une scène éclairée) ───────────── */
.stage {
  position: relative; display: grid; place-items: center; overflow: hidden; perspective: 720px;
  height: clamp(190px, 28vh, 280px);
  border-bottom: 1px solid rgba(255,255,255,.08);
  background: radial-gradient(ellipse at 50% 0%, rgba(167,123,224,.34), transparent 62%), linear-gradient(180deg, #2d1c47, #1a1027);
}
/* Balayage de lumière diagonal sur toute la scène (décalé d'une carte à l'autre) */
.stage::after { content: ''; position: absolute; inset: 0; z-index: 3; pointer-events: none; background: linear-gradient(110deg, transparent 38%, rgba(255,255,255,.11) 50%, transparent 62%); background-size: 300% 100%; background-position: 130% 0; animation: stage-sweep 8s ease-in-out infinite; animation-delay: calc(var(--d, 0) * 1.6s); }
/* Grande carte (Products) : la scène occupe toute la hauteur disponible */
.card-products .stage { flex: 1; height: auto; min-height: 240px; }
.card-products .text { font-size: 21px; }
/* Cartes compactes (Studio, Systems) : disposition horizontale */
.card-studio, .card-systems { flex-direction: row; }
.card-studio .stage, .card-systems .stage { flex: 0 0 46%; height: auto; min-height: 0; border-bottom: 0; border-right: 1px solid rgba(255,255,255,.08); }
.card-studio .card-body, .card-systems .card-body { justify-content: center; padding: 18px 22px; gap: 8px; }
.card-studio .text, .card-systems .text { font-size: 16.5px; }
.card-studio .detail, .card-systems .detail { font-size: 12.5px; line-height: 1.55; }
.card-studio .go, .card-systems .go { margin-top: 4px; min-height: 34px; padding-top: 4px; }
.num { position: absolute; top: 14px; left: 16px; z-index: 4; color: rgba(255,226,222,.75); font-family: 'Manrope Variable', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: .12em; }
/* Cône de projecteur qui oscille doucement */
.beam { position: absolute; top: -12%; left: 50%; width: 74%; height: 125%; translate: -50% 0; transform-origin: 50% 0; clip-path: polygon(42% 0, 58% 0, 100% 100%, 0 100%); background: linear-gradient(180deg, rgba(255,255,255,.26), transparent 78%); filter: blur(9px); mix-blend-mode: screen; opacity: .55; animation: beam-sway 9s ease-in-out infinite alternate; transition: opacity 1.4s ease calc(.4s + var(--d, 0) * .18s); }
/* Reflet de la lumière au sol */
.floor { position: absolute; bottom: 12%; left: 50%; width: 58%; height: 13%; translate: -50% 0; border-radius: 50%; background: radial-gradient(ellipse, var(--acc), transparent 70%); filter: blur(13px); opacity: .5; animation: floor-pulse 6s ease-in-out infinite; }

.scene {
  position: relative; width: 200px; height: 170px; display: grid; place-items: center; transform-style: preserve-3d;
  /* parallaxe douce selon le curseur */
  translate: var(--sx, 0px) var(--sy, 0px);
  transition: translate .4s ease-out, opacity 1s ease calc(.25s + var(--d, 0) * .18s), scale 1.3s cubic-bezier(.16,1,.3,1) calc(.25s + var(--d, 0) * .18s);
}
/* « Allumage » de la scène à l'apparition (seulement si v-reveal est actif) */
.reveal:not(.is-visible) .scene { opacity: 0; scale: .8; }
.reveal:not(.is-visible) .beam { opacity: 0; }

/* ── PRODUCTS : cube de verre ── */
.cube { position: relative; width: 78px; height: 78px; transform-style: preserve-3d; animation: cube-spin 20s linear infinite; }
.face { position: absolute; inset: 0; overflow: hidden; border: 1px solid rgba(255,255,255,.4); background: linear-gradient(135deg, rgba(255,255,255,.26), rgba(118,80,168,.3) 45%, rgba(255,120,110,.24)); box-shadow: inset 0 0 22px rgba(255,255,255,.14); }
.face::after { content: ''; position: absolute; inset: 0; background: linear-gradient(115deg, transparent 38%, rgba(255,255,255,.6) 50%, transparent 62%); background-size: 260% 100%; background-position: 130% 0; animation: sheen 5.5s ease-in-out infinite; }
.f1 { transform: translateZ(39px); } .f2 { transform: rotateY(90deg) translateZ(39px); } .f3 { transform: rotateY(180deg) translateZ(39px); }
.f4 { transform: rotateY(-90deg) translateZ(39px); } .f5 { transform: rotateX(90deg) translateZ(39px); } .f6 { transform: rotateX(-90deg) translateZ(39px); }
.cube .core { position: absolute; inset: 24px; border-radius: 50%; background: radial-gradient(circle, #fff, var(--acc) 42%, transparent 72%); filter: blur(3px); animation: core-pulse 3.2s ease-in-out infinite; }
.tile { position: absolute; width: 26px; height: 26px; border-radius: 7px; background: linear-gradient(135deg, rgba(255,255,255,.55), var(--acc2)); box-shadow: 0 10px 22px rgba(0,0,0,.4), 0 0 18px rgba(255,120,110,.45); animation: tile-float 6s ease-in-out infinite; }
.t1 { left: 6px; top: 22px; } .t2 { right: 4px; bottom: 26px; width: 20px; height: 20px; border-radius: 6px; animation-delay: -3s; }

/* ── STUDIO : trois calques écartés ── */
.layers { position: relative; width: 132px; height: 92px; transform-style: preserve-3d; transform: rotateX(58deg) rotateZ(-34deg); }
.layer { position: absolute; inset: 0; border-radius: 10px; border: 1px solid rgba(255,255,255,.42); animation: layer-lift 6s ease-in-out infinite alternate; }
.l1 { --z0: 0px; --z1: 0px; border-style: dashed; background: repeating-linear-gradient(0deg, transparent 0 11px, rgba(255,255,255,.14) 12px), rgba(167,123,224,.14); }
.l2 { --z0: 20px; --z1: 36px; background: linear-gradient(rgba(167,123,224,.5), rgba(167,123,224,.5)) 10px 10px / 40px 28px no-repeat, linear-gradient(rgba(167,123,224,.35), rgba(167,123,224,.35)) 58px 10px / 64px 12px no-repeat, linear-gradient(rgba(167,123,224,.35), rgba(167,123,224,.35)) 58px 28px / 64px 12px no-repeat, rgba(48,26,75,.6); }
.l3 { --z0: 40px; --z1: 72px; overflow: hidden; background: linear-gradient(rgba(255,255,255,.55), rgba(255,255,255,.55)) 10px 10px / 40px 28px no-repeat, linear-gradient(rgba(255,255,255,.3), rgba(255,255,255,.3)) 58px 10px / 64px 12px no-repeat, linear-gradient(135deg, rgba(255,255,255,.28), rgba(255,120,110,.45)); box-shadow: 0 0 30px rgba(255,120,110,.4); }
.l3::before { content: ''; position: absolute; right: 10px; bottom: 10px; width: 34px; height: 12px; border-radius: 6px; background: #ff786e; box-shadow: 0 0 14px #ff786e; }
.l3::after { content: ''; position: absolute; inset: 0; background: linear-gradient(115deg, transparent 38%, rgba(255,255,255,.6) 50%, transparent 62%); background-size: 260% 100%; background-position: 130% 0; animation: sheen 5.5s ease-in-out infinite; }
.scan { position: absolute; inset: -8px; border-radius: 14px; background: linear-gradient(180deg, transparent, rgba(255,255,255,.4), transparent); animation: scan-rise 5s ease-in-out infinite; }

/* ── SYSTEMS : noyau + orbites ── */
.atom { position: relative; width: 150px; height: 150px; transform-style: preserve-3d; }
.atom .core { position: absolute; inset: 50px; border-radius: 50%; background: radial-gradient(circle at 32% 25%, #fff, rgba(255,191,185,.9) 8%, var(--acc) 28%, #5b3a8a 64%, #1c0f2d); box-shadow: 0 0 42px var(--acc), inset -8px -8px 18px rgba(8,3,18,.6); animation: core-pulse 4s ease-in-out infinite; }
.ring { position: absolute; inset: 0; border-radius: 50%; border: 2px solid rgba(255,226,222,.6); box-shadow: 0 0 14px rgba(255,150,140,.35), inset 0 0 12px rgba(255,150,140,.2); animation: ring-spin 14s linear infinite; --tx: 72deg; --ty: 0deg; }
.r2 { inset: -14px; --tx: 72deg; --ty: 62deg; border-color: rgba(190,150,240,.75); animation-duration: 19s; animation-direction: reverse; }
.r3 { inset: 16px; --tx: 70deg; --ty: -58deg; animation-duration: 11s; }
.sat { position: absolute; top: -5px; left: 50%; width: 10px; height: 10px; margin-left: -5px; border-radius: 50%; background: radial-gradient(circle at 30% 30%, #fff, var(--acc)); box-shadow: 0 0 14px var(--acc); }

/* ───────────── Contenu de la carte ───────────── */
.card-body { flex: 1; display: flex; flex-direction: column; gap: 10px; padding: 22px 24px 24px; }
.name { margin: 0; color: var(--a-accent); font-family: 'Manrope Variable', sans-serif; font-size: 11px; font-weight: 750; letter-spacing: .16em; }
.text { margin: 0; font-family: 'Manrope Variable', sans-serif; font-size: 18px; font-weight: 650; line-height: 1.3; letter-spacing: -.03em; text-wrap: balance; }
.detail { margin: 0; color: var(--a-muted); font-size: 13px; line-height: 1.65; }
.caps { display: flex; flex-wrap: wrap; gap: 6px; margin: 4px 0 0; padding: 0; list-style: none; }
.caps li { padding: 5px 10px; border: 1px solid var(--a-line); border-radius: 999px; background: var(--a-chip); font-size: 11px; font-weight: 600; }
.go { position: static; display: inline-flex; align-items: center; gap: 8px; align-self: flex-start; min-height: 40px; margin-top: auto; padding-top: 10px; color: var(--a-ink); font-size: 13px; font-weight: 700; transition: gap .25s ease, color .25s ease; }
.go::after { content: ''; position: absolute; inset: 0; z-index: 5; }
.card:hover .go { gap: 13px; color: var(--a-accent); }
.go :deep(svg) { color: #ff786e; }
.go:focus-visible { outline: 3px solid #ff9d95; outline-offset: 6px; border-radius: 6px; }

/* ───────────── Animations (transform / opacity uniquement) ───────────── */
@keyframes cube-spin { from { transform: rotateX(-22deg) rotateY(0deg); } to { transform: rotateX(-22deg) rotateY(360deg); } }
@keyframes sheen { 0%, 35% { background-position: 130% 0; } 70%, 100% { background-position: -30% 0; } }
@keyframes stage-sweep { 0%, 30% { background-position: 130% 0; } 75%, 100% { background-position: -30% 0; } }
@keyframes beam-sway { from { rotate: -6deg; } to { rotate: 6deg; } }
@keyframes floor-pulse { 0%, 100% { opacity: .35; scale: .9 1; } 50% { opacity: .65; scale: 1.1 1; } }
@keyframes core-pulse { 0%, 100% { opacity: .75; scale: .9; } 50% { opacity: 1; scale: 1.08; } }
@keyframes tile-float { 0%, 100% { transform: translate3d(0, 0, 30px) rotate(-6deg); } 50% { transform: translate3d(0, -12px, 30px) rotate(8deg); } }
@keyframes layer-lift { from { transform: translateZ(var(--z0)); } to { transform: translateZ(var(--z1)); } }
@keyframes scan-rise { 0% { transform: translateZ(-6px); opacity: 0; } 25%, 70% { opacity: 1; } 100% { transform: translateZ(84px); opacity: 0; } }
@keyframes ring-spin { from { transform: rotateX(var(--tx)) rotateY(var(--ty)) rotateZ(0deg); } to { transform: rotateX(var(--tx)) rotateY(var(--ty)) rotateZ(360deg); } }

/* ───────────── Responsive ───────────── */
@media (max-width: 1023px) {
  /* Cartes empilées : la section dépasse alors naturellement la hauteur de l'écran */
  .act { align-items: flex-start; padding: 96px 0 56px; }
  .act-inner { width: min(calc(100% - 32px), var(--max-width)); }
  .act-grid { grid-template-columns: 1fr; grid-template-rows: none; gap: 5px; min-height: 0; max-width: 560px; margin-inline: auto; }
  .act-grid > li:first-child { grid-row: auto; }
  .card-studio, .card-systems { flex-direction: column; }
  .card-products .stage, .card-studio .stage, .card-systems .stage { flex: none; height: 220px; min-height: 0; border-right: 0; border-bottom: 1px solid rgba(255,255,255,.08); }
  .card-studio .card-body, .card-systems .card-body { justify-content: flex-start; padding: 22px 24px 24px; }
}
</style>

<!-- Mode clair : bloc NON scopé (spécificité supérieure aux règles scoped, cf. section Notre approche).
     La scène 3D reste sombre dans les deux thèmes : c'est une scène éclairée. -->
<style>
html[data-theme='light'] .act {
  --a-bg-1: #efeaf4; --a-bg-2: #f7f5f9;
  --a-ink: #21152f; --a-muted: #5f5668; --a-accent: #b8433a;
  --a-line: rgba(33,21,47,.12); --a-card: #fff; --a-chip: #f3eff7;
}
html[data-theme='light'] .act .card { box-shadow: 0 30px 60px -34px rgba(48,26,75,.4); }
html[data-theme='light'] .act .act-glow { opacity: .5; }
</style>
