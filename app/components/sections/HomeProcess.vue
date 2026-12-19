<script setup lang="ts">
/**
 * HomeProcess — section « Notre méthode ».
 *
 * Volontairement simple : une liste ordonnée (<ol>) de 4 étapes affichées en colonnes.
 * Chaque étape = un grand numéro, un filet qui « se trace » à l'apparition, un titre, un texte.
 *  - Textes FR/EN centralisés dans `copy` (même logique que HomeExpertises).
 *  - Thème : variables CSS sombres par défaut ; bloc non scopé en bas pour le mode clair.
 *  - Animation : directive v-reveal (classe `is-visible`) + transitions CSS, aucune librairie.
 */
const { locale } = useSitePreferences()

const copy = {
  fr: {
    eyebrow: 'Notre méthode',
    title: 'De la vision à la réalité.',
    steps: [
      ['Comprendre', 'Identifier le besoin réel, les contraintes et les objectifs.'],
      ['Concevoir', 'Transformer la vision en une expérience claire et structurée.'],
      ['Construire', 'Développer avec exigence, fiabilité et évolutivité.'],
      ['Faire évoluer', 'Mesurer, améliorer et accompagner la croissance.']
    ]
  },
  en: {
    eyebrow: 'Our method',
    title: 'From vision to reality.',
    steps: [
      ['Understand', 'Identify the real need, the constraints and the goals.'],
      ['Design', 'Turn the vision into a clear, well-structured experience.'],
      ['Build', 'Develop with rigor, reliability and room to scale.'],
      ['Evolve', 'Measure, improve and support growth.']
    ]
  }
} as const

const c = computed(() => copy[locale.value])
</script>

<template>
  <section id="methode" class="pr" aria-labelledby="pr-title">
    <div class="pr-inner">
      <header class="pr-head" v-reveal>
        <p class="pr-eyebrow"><span />{{ c.eyebrow }}</p>
        <h2 id="pr-title" class="pr-title">{{ c.title }}</h2>
      </header>

      <!-- Liste ordonnée : l'ordre des étapes est porteur de sens pour les lecteurs d'écran -->
      <ol class="pr-list">
        <li v-for="(step, i) in c.steps" :key="step[0]" class="pr-item" :style="{ '--i': i }" v-reveal>
          <span class="pr-num">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3>{{ step[0] }}</h3>
          <p>{{ step[1] }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
/* Thème sombre par défaut */
.pr {
  --p-bg: #2f1b4a; --p-ink: #f7f5f9; --p-muted: #cdc3d6;
  --p-line: rgba(247,245,249,.18); --p-accent: #ff9a8f; --p-num: rgba(247,245,249,.9);
  padding: clamp(64px, 8vw, 104px) 0;
  background: var(--p-bg); color: var(--p-ink);
}
.pr-inner { width: 80%; margin: 0 auto; }

/* En-tête : aligné à gauche, titre compact */
.pr-head { margin-bottom: clamp(36px, 5vw, 64px); }
.pr-eyebrow { display: flex; align-items: center; gap: 12px; margin: 0 0 12px; color: var(--p-accent); font-size: 10px; font-weight: 650; letter-spacing: .16em; text-transform: uppercase; }
.pr-eyebrow span { width: 24px; height: 1px; background: #ff786e; }
.pr-title { margin: 0; font-family: 'Manrope Variable', sans-serif; font-size: clamp(24px, 2.8vw, 38px); font-weight: 650; line-height: 1.12; letter-spacing: -.04em; }

/* 4 colonnes sur desktop */
.pr-list { display: grid; grid-template-columns: repeat(4, 1fr); gap: clamp(20px, 2.4vw, 36px); margin: 0; padding: 0; list-style: none; }
.pr-item { position: relative; padding-top: 22px; border-top: 1px solid var(--p-line); }

/* Filet accentué : se « trace » de gauche à droite quand l'étape devient visible */
.pr-item::before {
  content: ''; position: absolute; top: -1px; left: 0; width: 100%; height: 2px;
  background: var(--p-accent); transform-origin: left; transform: scaleX(1);
  transition: transform .9s cubic-bezier(.2,.8,.2,1) calc(var(--i) * .15s + .2s);
}
.pr-item.reveal:not(.is-visible)::before { transform: scaleX(0); }

.pr-num { display: block; margin-bottom: 14px; color: var(--p-num); font-family: 'Manrope Variable', sans-serif; font-size: clamp(34px, 4vw, 52px); font-weight: 300; line-height: 1; letter-spacing: -.04em; }
.pr-item h3 { margin: 0 0 8px; font-size: clamp(16px, 1.5vw, 19px); font-weight: 650; letter-spacing: -.02em; }
.pr-item p { margin: 0; max-width: 30ch; color: var(--p-muted); font-size: 14px; line-height: 1.65; }

/* Tablette : 2 colonnes — Mobile : 1 colonne */
@media (max-width: 1023px) { .pr-list { grid-template-columns: repeat(2, 1fr); gap: 32px 24px; } }
@media (max-width: 599px) {
  .pr-inner { width: calc(100% - 32px); }
  .pr-list { grid-template-columns: 1fr; gap: 26px; }
  .pr-item p { max-width: none; }
}
</style>

<!-- Mode clair : bloc NON scopé (spécificité supérieure aux règles scoped) -->
<style>
html[data-theme='light'] .pr {
  --p-bg: #ece5f2; --p-ink: #21152f; --p-muted: #5f5668;
  --p-line: rgba(33,21,47,.18); --p-accent: #b8433a; --p-num: #301a4b;
}
</style>
