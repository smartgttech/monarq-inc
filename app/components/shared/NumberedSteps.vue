<script setup lang="ts">
/**
 * NumberedSteps — liste ordonnée en colonnes (même rendu que « Notre méthode » de la landing),
 * réutilisable par les pages internes. `tone` : « deep » (violet profond) ou « plain » (fond nuit / clair).
 * Textes fournis par la page (donc bilingues). Thème sombre par défaut, bloc non scopé pour le clair.
 */
withDefaults(defineProps<{ eyebrow: string; title: string; items: readonly (readonly string[])[]; tone?: 'deep' | 'plain' }>(), { tone: 'deep' })
</script>

<template>
  <section class="ns" :class="`ns-${tone}`" :aria-label="title">
    <div class="ns-inner">
      <header class="ns-head" v-reveal>
        <p class="ns-eyebrow"><span />{{ eyebrow }}</p>
        <h2 class="ns-title">{{ title }}</h2>
      </header>
      <ol class="ns-list">
        <li v-for="(item, i) in items" :key="item[0]" class="ns-item" :style="{ '--i': i }" v-reveal>
          <span class="ns-num">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3>{{ item[0] }}</h3>
          <p>{{ item[1] }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.ns { --n-ink: #f7f5f9; --n-muted: #cdc3d6; --n-line: rgba(247,245,249,.18); --n-accent: #ff9a8f; --n-num: rgba(247,245,249,.9); padding: clamp(64px, 8vw, 104px) 0; background: var(--n-bg); color: var(--n-ink); }
.ns-deep { --n-bg: #2f1b4a; }
.ns-plain { --n-bg: #21152f; }
.ns-inner { width: 80%; margin: 0 auto; }
.ns-head { margin-bottom: clamp(36px, 5vw, 64px); }
.ns-eyebrow { display: flex; align-items: center; gap: 12px; margin: 0 0 12px; color: var(--n-accent); font-size: 10px; font-weight: 650; letter-spacing: .16em; text-transform: uppercase; }
.ns-eyebrow span { width: 24px; height: 1px; background: #ff786e; }
.ns-title { margin: 0; font-family: 'Manrope Variable', sans-serif; font-size: clamp(24px, 2.8vw, 38px); font-weight: 650; line-height: 1.12; letter-spacing: -.04em; }
.ns-list { display: grid; grid-template-columns: repeat(4, 1fr); gap: clamp(20px, 2.4vw, 36px); margin: 0; padding: 0; list-style: none; }
.ns-item { position: relative; padding-top: 22px; border-top: 1px solid var(--n-line); }
.ns-item::before { content: ''; position: absolute; top: -1px; left: 0; width: 100%; height: 2px; background: var(--n-accent); transform-origin: left; transition: transform .9s cubic-bezier(.2,.8,.2,1) calc(var(--i) * .15s + .2s); }
.ns-item.reveal:not(.is-visible)::before { transform: scaleX(0); }
.ns-num { display: block; margin-bottom: 14px; color: var(--n-num); font-family: 'Manrope Variable', sans-serif; font-size: clamp(34px, 4vw, 52px); font-weight: 300; line-height: 1; letter-spacing: -.04em; }
.ns-item h3 { margin: 0 0 8px; font-size: clamp(16px, 1.5vw, 19px); font-weight: 650; letter-spacing: -.02em; }
.ns-item p { margin: 0; max-width: 30ch; color: var(--n-muted); font-size: 14px; line-height: 1.65; }
@media (max-width: 1023px) { .ns-list { grid-template-columns: repeat(2, 1fr); gap: 32px 24px; } }
@media (max-width: 599px) { .ns-inner { width: calc(100% - 32px); } .ns-list { grid-template-columns: 1fr; gap: 26px; } .ns-item p { max-width: none; } }
</style>

<!-- Mode clair -->
<style>
html[data-theme='light'] .ns { --n-ink: #21152f; --n-muted: #5f5668; --n-line: rgba(33,21,47,.18); --n-accent: #b8433a; --n-num: #301a4b; }
html[data-theme='light'] .ns-deep { --n-bg: #ece5f2; }
html[data-theme='light'] .ns-plain { --n-bg: #f7f5f9; }
</style>
