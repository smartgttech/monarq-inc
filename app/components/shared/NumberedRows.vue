<script setup lang="ts">
/**
 * NumberedRows — liste ordonnée éditoriale (même rendu que « Pourquoi MONARQ » de la landing) :
 * une ligne par entrée (numéro | titre | texte). Textes fournis par la page (bilingues).
 */
withDefaults(defineProps<{ eyebrow: string; title: string; items: readonly (readonly string[])[]; tone?: 'deep' | 'plain' }>(), { tone: 'plain' })
</script>

<template>
  <section class="nr" :class="`nr-${tone}`" :aria-label="title">
    <div class="nr-inner">
      <header class="nr-head" v-reveal>
        <p class="nr-eyebrow"><span />{{ eyebrow }}</p>
        <h2 class="nr-title">{{ title }}</h2>
      </header>
      <ol class="nr-list">
        <li v-for="(item, i) in items" :key="item[0]" class="nr-item" v-reveal="i">
          <span class="nr-num">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3>{{ item[0] }}</h3>
          <p>{{ item[1] }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.nr { --r-ink: #f7f5f9; --r-muted: #cdc3d6; --r-line: rgba(247,245,249,.16); --r-accent: #ff9a8f; padding: clamp(64px, 8vw, 104px) 0; background: var(--r-bg); color: var(--r-ink); }
.nr-plain { --r-bg: #21152f; }
.nr-deep { --r-bg: #2f1b4a; }
.nr-inner { width: 80%; margin: 0 auto; }
.nr-head { margin-bottom: clamp(28px, 4vw, 48px); }
.nr-eyebrow { display: flex; align-items: center; gap: 12px; margin: 0 0 12px; color: var(--r-accent); font-size: 10px; font-weight: 650; letter-spacing: .16em; text-transform: uppercase; }
.nr-eyebrow span { width: 24px; height: 1px; background: #ff786e; }
.nr-title { margin: 0; font-family: 'Manrope Variable', sans-serif; font-size: clamp(24px, 2.8vw, 38px); font-weight: 650; line-height: 1.12; letter-spacing: -.04em; }
.nr-list { margin: 0; padding: 0; list-style: none; border-bottom: 1px solid var(--r-line); }
.nr-item { display: grid; grid-template-columns: 72px minmax(0, 1fr) minmax(0, 1.5fr); align-items: baseline; gap: 24px; padding: clamp(18px, 2.2vw, 28px) 0; border-top: 1px solid var(--r-line); transition: padding-left .35s cubic-bezier(.16,1,.3,1); }
.nr-num { color: var(--r-accent); font-family: 'Manrope Variable', sans-serif; font-size: 13px; font-weight: 700; letter-spacing: .12em; }
.nr-item h3 { margin: 0; font-family: 'Manrope Variable', sans-serif; font-size: clamp(18px, 2vw, 26px); font-weight: 650; letter-spacing: -.03em; }
.nr-item p { margin: 0; color: var(--r-muted); font-size: 14.5px; line-height: 1.65; }
@media (hover: hover) { .nr-item:hover { padding-left: 14px; } }
@media (max-width: 767px) { .nr-inner { width: calc(100% - 32px); } .nr-item { grid-template-columns: 44px 1fr; gap: 6px 12px; } .nr-item p { grid-column: 2; } }
</style>

<!-- Mode clair -->
<style>
html[data-theme='light'] .nr { --r-ink: #21152f; --r-muted: #5f5668; --r-line: rgba(33,21,47,.16); --r-accent: #b8433a; }
html[data-theme='light'] .nr-plain { --r-bg: #f7f5f9; }
html[data-theme='light'] .nr-deep { --r-bg: #ece5f2; }
</style>
