<script setup lang="ts">
/**
 * HomeWhy — section « Pourquoi MONARQ ».
 *
 * Volontairement simple : liste ordonnée éditoriale, une ligne par argument
 * (numéro | titre | texte) séparées par des filets fins. Survol : la ligne glisse légèrement.
 *  - Textes FR/EN centralisés dans `copy`.
 *  - Thème sombre par défaut ; bloc non scopé en bas pour le mode clair.
 *  - Animation : v-reveal + transitions CSS, aucune librairie.
 */
const { locale } = useSitePreferences()

const copy = {
  fr: {
    eyebrow: 'Pourquoi MONARQ',
    title: 'Une approche construite pour durer.',
    items: [
      ['Vision produit', 'Nous partons des usages et des objectifs commerciaux.'],
      ['Ingénierie logicielle', 'Nous construisons des systèmes robustes et maintenables.'],
      ['Approche intégrée', 'Stratégie, design, développement et exploitation restent connectés.'],
      ['Évolution continue', 'Nous créons pour accompagner les prochaines étapes de croissance.']
    ]
  },
  en: {
    eyebrow: 'Why MONARQ',
    title: 'An approach built to last.',
    items: [
      ['Product vision', 'We start from real usage and business goals.'],
      ['Software engineering', 'We build robust, maintainable systems.'],
      ['Integrated approach', 'Strategy, design, development and operations stay connected.'],
      ['Continuous evolution', 'We build to support the next stages of growth.']
    ]
  }
} as const

const c = computed(() => copy[locale.value])
</script>

<template>
  <section id="pourquoi-monarq" class="wy" aria-labelledby="wy-title">
    <div class="wy-inner">
      <header class="wy-head" v-reveal>
        <p class="wy-eyebrow"><span />{{ c.eyebrow }}</p>
        <h2 id="wy-title" class="wy-title">{{ c.title }}</h2>
      </header>

      <ol class="wy-list">
        <li v-for="(item, i) in c.items" :key="item[0]" class="wy-item" v-reveal>
          <span class="wy-num">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3>{{ item[0] }}</h3>
          <p>{{ item[1] }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
/* Thème sombre par défaut */
.wy {
  --w-bg: #21152f; --w-ink: #f7f5f9; --w-muted: #cdc3d6;
  --w-line: rgba(247,245,249,.16); --w-accent: #ff9a8f;
  padding: clamp(64px, 8vw, 104px) 0;
  background: var(--w-bg); color: var(--w-ink);
}
.wy-inner { width: 80%; margin: 0 auto; }

.wy-head { margin-bottom: clamp(28px, 4vw, 48px); }
.wy-eyebrow { display: flex; align-items: center; gap: 12px; margin: 0 0 12px; color: var(--w-accent); font-size: 10px; font-weight: 650; letter-spacing: .16em; text-transform: uppercase; }
.wy-eyebrow span { width: 24px; height: 1px; background: #ff786e; }
.wy-title { margin: 0; font-family: 'Manrope Variable', sans-serif; font-size: clamp(24px, 2.8vw, 38px); font-weight: 650; line-height: 1.12; letter-spacing: -.04em; }

/* Une ligne par argument : numéro | titre | texte */
.wy-list { margin: 0; padding: 0; list-style: none; border-bottom: 1px solid var(--w-line); }
.wy-item {
  display: grid; grid-template-columns: 72px minmax(0, 1fr) minmax(0, 1.5fr); align-items: baseline; gap: 24px;
  padding: clamp(18px, 2.2vw, 28px) 0; border-top: 1px solid var(--w-line);
  transition: padding-left .35s cubic-bezier(.16,1,.3,1);
}
.wy-num { color: var(--w-accent); font-family: 'Manrope Variable', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: .12em; }
.wy-item h3 { margin: 0; font-family: 'Manrope Variable', sans-serif; font-size: clamp(18px, 2vw, 26px); font-weight: 650; letter-spacing: -.03em; }
.wy-item p { margin: 0; color: var(--w-muted); font-size: 14.5px; line-height: 1.65; }

@media (hover: hover) { .wy-item:hover { padding-left: 14px; } }

/* Mobile : numéro + titre sur une ligne, texte dessous */
@media (max-width: 767px) {
  .wy-inner { width: calc(100% - 32px); }
  .wy-item { grid-template-columns: 44px 1fr; gap: 6px 12px; }
  .wy-item p { grid-column: 2; }
}
</style>

<!-- Mode clair : bloc NON scopé -->
<style>
html[data-theme='light'] .wy {
  --w-bg: #f7f5f9; --w-ink: #21152f; --w-muted: #5f5668;
  --w-line: rgba(33,21,47,.16); --w-accent: #b8433a;
}
</style>
