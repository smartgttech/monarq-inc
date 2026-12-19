<script setup lang="ts">
/**
 * HomeCta — section finale « Parlons-en ».
 *
 * Cahier des charges :
 *  - Hauteur 100vh (100svh quand le navigateur le supporte : évite le saut de la barre d'adresse mobile).
 *  - Fond en couleur d'accentuation (corail), plus doux en mode clair.
 *  - Titre légèrement plus grand que les autres sections.
 *  - Texte animé : titre et phrase d'accroche apparaissent mot par mot (transition CSS décalée),
 *    et un bandeau « Parlons-en » défile en continu en bas de section.
 *  - Deux CTA bien visibles (boutons pleins/contour en couleur nuit, très contrastés sur le corail).
 *  - Bilingue FR/EN via `copy` ; clair/sombre via variables CSS + bloc non scopé en bas.
 *
 * Aucune librairie d'animation : transitions et keyframes CSS, déclenchées par v-reveal (`is-visible`).
 */
const { locale } = useSitePreferences()

const copy = {
  fr: {
    eyebrow: 'Parlons-en',
    title: 'Vous avez un projet en tête ?',
    lead: 'Une idée à concrétiser, un système à moderniser ou une solution à trouver ? Parlons-en.',
    start: 'Démarrer un projet',
    book: 'Réserver une consultation',
    marquee: 'Parlons-en'
  },
  en: {
    eyebrow: 'Let’s talk',
    title: 'Have a project in mind?',
    lead: 'An idea to bring to life, a system to modernize or a solution to find? Let’s talk.',
    start: 'Start a project',
    book: 'Book a consultation',
    marquee: 'Let’s talk'
  }
} as const

const c = computed(() => copy[locale.value])

// Découpage en mots pour l'animation : chaque mot reçoit un index (--w) qui décale son départ.
// Les mots de la phrase d'accroche continuent la numérotation après ceux du titre.
const titleWords = computed(() => c.value.title.split(' '))
const leadWords = computed(() => c.value.lead.split(' '))
</script>

<template>
  <section id="parlons-en" class="cta" aria-labelledby="cta-title">
    <div class="cta-ring cta-ring-a" aria-hidden="true" />
    <div class="cta-ring cta-ring-b" aria-hidden="true" />

    <div class="cta-body">
      <div class="cta-inner" v-reveal>
        <p class="cta-eyebrow"><i aria-hidden="true" />{{ c.eyebrow }}</p>

        <h2 id="cta-title" class="cta-title">
          <!-- Un mot = un masque (overflow hidden) + le mot qui monte à l'intérieur -->
          <template v-for="(w, i) in titleWords" :key="`t-${locale}-${i}`">
            <span class="cta-word"><span class="cta-w" :style="{ '--w': i }">{{ w }}</span></span>{{ ' ' }}
          </template>
        </h2>

        <p class="cta-lead">
          <template v-for="(w, i) in leadWords" :key="`l-${locale}-${i}`">
            <span class="cta-lw" :style="{ '--w': i + titleWords.length }">{{ w }}</span>{{ ' ' }}
          </template>
        </p>

        <div class="cta-actions">
          <NuxtLink to="/demander-un-projet" class="cta-btn cta-btn-solid">
            {{ c.start }} <span class="cta-arrow" aria-hidden="true">→</span>
          </NuxtLink>
          <NuxtLink to="/consultation" class="cta-btn cta-btn-outline">{{ c.book }}</NuxtLink>
        </div>
      </div>
    </div>

    <!-- Bandeau défilant (décoratif) : deux groupes identiques → boucle sans coupure à -50 % -->
    <div class="cta-marquee" aria-hidden="true">
      <div class="cta-track">
        <div v-for="g in 2" :key="g" class="cta-group">
          <span v-for="n in 4" :key="n" class="cta-mtext">{{ c.marquee }}<i /></span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ───────────── Thème (sombre par défaut) : corail soutenu ───────────── */
.cta {
  --c-ink: #21152f;
  --c-bg: linear-gradient(135deg, #ff8277 0%, #ff786e 50%, #f9665f 100%);
  --c-glow: rgba(255,255,255,.28);
  --c-ring: rgba(33,21,47,.16);
  --c-btn-bg: #21152f; --c-btn-ink: #fff; --c-btn-hover: #301a4b;
  position: relative; isolation: isolate; overflow: hidden;
  display: flex; flex-direction: column;
  min-height: 100vh; min-height: 100svh;          /* 100vh, avec repli svh pour mobile */
  padding-top: 96px;                              /* dégage l'en-tête fixe */
  background: var(--c-bg), #ff786e; color: var(--c-ink);
}
.cta::before { content: ''; position: absolute; z-index: -1; top: -20%; right: -10%; width: 60vw; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle, var(--c-glow), transparent 65%); pointer-events: none; }

/* Anneaux décoratifs */
.cta-ring { position: absolute; z-index: -1; border: 1px solid var(--c-ring); border-radius: 50%; pointer-events: none; }
.cta-ring-a { width: min(70vw, 760px); aspect-ratio: 1; left: -12%; bottom: -30%; }
.cta-ring-b { width: min(46vw, 500px); aspect-ratio: 1; right: 6%; top: 8%; animation: cta-drift 9s ease-in-out infinite alternate; }

/* ───────────── Contenu centré ───────────── */
.cta-body { flex: 1; display: grid; place-items: center; padding: 24px 0 32px; }
.cta-inner { width: 80%; max-width: 1100px; }

.cta-eyebrow { display: flex; align-items: center; gap: 12px; margin: 0 0 22px; font-size: 11px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; }
.cta-eyebrow i { width: 9px; height: 9px; border-radius: 50%; background: var(--c-ink); animation: cta-pulse 2.4s ease-in-out infinite; }

/* Titre légèrement plus grand que les autres sections */
.cta-title { margin: 0; font-family: 'Manrope Variable', sans-serif; font-size: clamp(34px, 5.4vw, 72px); font-weight: 700; line-height: 1.04; letter-spacing: -.045em; text-wrap: balance; }
.cta-word { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: .1em; margin-bottom: -.1em; }
.cta-w { display: inline-block; transition: transform .9s cubic-bezier(.16,1,.3,1), opacity .6s ease; transition-delay: calc(var(--w) * 90ms + 150ms); }

.cta-lead { max-width: 640px; margin: 26px 0 0; font-size: clamp(15px, 1.5vw, 19px); line-height: 1.6; font-weight: 500; }
.cta-lw { display: inline-block; transition: transform .7s cubic-bezier(.16,1,.3,1), opacity .6s ease; transition-delay: calc(var(--w) * 55ms + 300ms); }

/* État initial des mots (seulement si v-reveal est actif : sans JS le texte reste visible) */
.cta-inner.reveal:not(.is-visible) .cta-w { transform: translateY(115%); opacity: 0; }
.cta-inner.reveal:not(.is-visible) .cta-lw { transform: translateY(12px); opacity: 0; }

/* ───────────── CTA ───────────── */
.cta-actions { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 38px; }
.cta-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 54px; padding: 0 28px; border: 2px solid var(--c-ink); border-radius: 12px; font-size: 14px; font-weight: 700; letter-spacing: .01em; text-decoration: none; transition: transform .25s ease, background-color .25s ease, color .25s ease, box-shadow .25s ease; }
.cta-btn:hover { transform: translateY(-3px); }
.cta-btn:focus-visible { outline: 3px solid var(--c-ink); outline-offset: 3px; }
.cta-btn-solid { background: var(--c-btn-bg); color: var(--c-btn-ink); box-shadow: 0 16px 30px -14px rgba(33,21,47,.6); }
.cta-btn-solid:hover { background: var(--c-btn-hover); }
.cta-btn-outline { background: transparent; color: var(--c-ink); }
.cta-btn-outline:hover { background: var(--c-ink); color: #fff; }
.cta-arrow { transition: transform .25s ease; }
.cta-btn-solid:hover .cta-arrow { transform: translateX(5px); }

/* ───────────── Bandeau défilant ───────────── */
.cta-marquee { overflow: hidden; padding: 0 0 clamp(14px, 2vw, 28px); }
.cta-track { display: flex; width: max-content; animation: cta-scroll 32s linear infinite; }
.cta-group { display: flex; flex-shrink: 0; align-items: center; }
.cta-mtext { display: inline-flex; align-items: center; gap: clamp(24px, 3vw, 48px); padding-right: clamp(24px, 3vw, 48px); font-family: 'Manrope Variable', sans-serif; font-size: clamp(54px, 11vw, 160px); font-weight: 800; line-height: 1; letter-spacing: -.05em; white-space: nowrap; color: transparent; -webkit-text-stroke: 2px var(--c-ink); }
.cta-mtext i { width: .16em; height: .16em; border-radius: 50%; background: var(--c-ink); }

@keyframes cta-scroll { to { transform: translateX(-50%); } }
@keyframes cta-pulse { 0%, 100% { scale: 1; opacity: 1; } 50% { scale: 1.6; opacity: .55; } }
@keyframes cta-drift { from { translate: 0 0; } to { translate: -18px 22px; } }

/* ───────────── Mobile ───────────── */
@media (max-width: 767px) {
  .cta { padding-top: 84px; }
  .cta-inner { width: calc(100% - 32px); }
  .cta-actions { flex-direction: column; }
  .cta-btn { width: 100%; }
  .cta-mtext { -webkit-text-stroke-width: 1.5px; }
}
</style>

<!-- Mode clair : bloc NON scopé — corail plus clair, même encre nuit pour garder le contraste -->
<style>
html[data-theme='light'] .cta {
  --c-bg: linear-gradient(135deg, #ffb0a8 0%, #ff9f96 50%, #ff8f85 100%);
  --c-glow: rgba(255,255,255,.55);
  --c-ring: rgba(33,21,47,.14);
}
</style>
