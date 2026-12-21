<script setup lang="ts">
/**
 * PageHeroSimple — hero sobre des pages secondaires (FAQ, formulaires, pages légales, erreur).
 * Même langage que la landing (titre mot par mot, filet corail) sans décor 3D.
 * Thème : sombre par défaut, bloc non scopé en bas pour le clair.
 */
defineProps<{ eyebrow?: string; title: string; description?: string }>()
</script>

<template>
  <section class="hs" aria-labelledby="hs-title">
    <div class="hs-glow" aria-hidden="true" />
    <div :key="title" class="container hs-inner">
      <p v-if="eyebrow" class="hs-eyebrow"><span />{{ eyebrow }}</p>
      <h1 id="hs-title" class="hs-title"><span v-for="(w, i) in title.split(' ')" :key="i" class="hs-mask"><span class="hs-word" :style="{ '--k': i }">{{ w }}</span>{{ ' ' }}</span></h1>
      <i class="hs-rule" aria-hidden="true" />
      <p v-if="description" class="hs-desc">{{ description }}</p>
    </div>
  </section>
</template>

<style scoped>
.hs { --h-bg: #21152f; --h-ink: #f7f5f9; --h-muted: rgba(247,245,249,.78); --h-eyebrow: #e1d5eb; --h-glow: rgba(255,118,109,.16);
  position: relative; isolation: isolate; overflow: hidden; padding: 150px 0 64px; background: var(--h-bg); color: var(--h-ink); }
.hs-glow { position: absolute; z-index: -1; width: 60vw; max-width: 760px; aspect-ratio: 1; left: -10%; top: -45%; border-radius: 50%; background: radial-gradient(circle, var(--h-glow), transparent 68%); filter: blur(30px); animation: hs-drift 14s ease-in-out infinite alternate; }
.hs-inner { max-width: 1080px; }
.hs-eyebrow { display: flex; align-items: center; gap: 11px; margin: 0 0 20px; color: var(--h-eyebrow); font-size: 10px; font-weight: 650; letter-spacing: .16em; text-transform: uppercase; animation: hs-fade .8s both cubic-bezier(.16,1,.3,1); }
.hs-eyebrow span { width: 24px; height: 1px; background: #ff786e; }
.hs-title { display: flex; flex-wrap: wrap; column-gap: .24em; max-width: 880px; margin: 0; font-family: 'Manrope Variable', sans-serif; font-size: clamp(32px, 4.6vw, 58px); font-weight: 650; line-height: 1.1; letter-spacing: -.055em; text-wrap: balance; }
.hs-mask { display: inline-block; overflow: hidden; padding: 0 .025em .12em; margin-bottom: -.12em; }
.hs-word { display: inline-block; opacity: 0; transform: translate3d(0, 110%, 0); animation: hs-word .8s cubic-bezier(.16,1,.3,1) forwards; animation-delay: calc(.1s + var(--k) * .08s); }
.hs-rule { display: block; width: 64px; height: 2px; margin-top: 26px; background: #ff786e; transform-origin: left; animation: hs-rule .9s .5s both cubic-bezier(.16,1,.3,1); }
.hs-desc { max-width: 600px; margin: 22px 0 0; color: var(--h-muted); font-size: 15px; line-height: 1.8; animation: hs-fade .9s .6s both cubic-bezier(.16,1,.3,1); }
@keyframes hs-word { to { opacity: 1; transform: none; } }
@keyframes hs-fade { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes hs-rule { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes hs-drift { to { transform: translate(8%, 12%) scale(1.15); } }
@media (max-width: 767px) { .hs { padding: 118px 0 48px; } }
</style>

<!-- Mode clair -->
<style>
html[data-theme='light'] .hs { --h-bg: #ece5f2; --h-ink: #21152f; --h-muted: #5f5668; --h-eyebrow: #563875; --h-glow: rgba(255,120,110,.22); }
</style>
