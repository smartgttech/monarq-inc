<script setup lang="ts">
/**
 * FinalCta — section finale avant le pied de page (accueil, expertises, produits).
 *
 * Conception :
 *  - Fond violet profond (cahier de conception : « CTA final sombre »), identique en thème clair et sombre.
 *  - À gauche : une promesse courte, adaptée à la page (`context`), et trois garanties.
 *  - À droite : un panneau de 3 chemins (projet, devis, consultation). Celui qui convient le mieux
 *    à la page est mis en avant (« Conseillé »). Un lien WhatsApp reste en secours.
 *  - Aucun défilement permanent : seules des apparitions à l'entrée dans l'écran (v-reveal).
 * Textes : utils/ctaCopy.ts.
 */
import { ctaCopy, ctaLabels, type CtaPath } from '~/utils/ctaCopy'
import { site } from '~/utils/site'

const props = withDefaults(defineProps<{ context?: string }>(), { context: 'home' })
const { locale } = useSitePreferences()

// Repli sur l'accueil si le contexte est inconnu (évite une page vide)
const ctx = computed(() => (ctaCopy[props.context] ?? ctaCopy.home!)[locale.value])
const l = computed(() => ctaLabels[locale.value])

// Les trois chemins, avec leur lien. `besoin` pré-remplit le formulaire quand la page le justifie.
const paths = computed(() => {
  const need = ctx.value.need !== undefined ? { besoin: ctx.value.need } : {}
  const to: Record<CtaPath, { path: string; query?: Record<string, string | number> }> = {
    project: { path: '/demander-un-projet', query: need },
    quote: { path: '/demander-un-projet', query: { type: 'devis', ...need } },
    call: { path: '/consultation' }
  }
  return (['project', 'quote', 'call'] as const).map(key => ({
    key, to: to[key], label: l.value.paths[key][0], hint: l.value.paths[key][1], best: key === ctx.value.best
  }))
})

const whatsapp = computed(() => site.socials.find(s => s.name === 'WhatsApp')?.url)
</script>

<template>
  <section id="passer-a-laction" class="fcta" aria-labelledby="fcta-title">
    <img class="fcta-mark" src="/brand/monarq-butterfly.svg" alt="" width="640" height="640" loading="lazy" aria-hidden="true">

    <div class="fcta-wrap">
      <div class="fcta-copy">
        <p class="fcta-eyebrow" v-reveal><i aria-hidden="true" />{{ l.eyebrow }}</p>
        <h2 id="fcta-title" class="fcta-title" v-reveal="1">{{ ctx.title }} <em>{{ ctx.accent }}</em></h2>
        <p class="fcta-lead" v-reveal="2">{{ ctx.lead }}</p>
        <ul class="fcta-trust" v-reveal="3">
          <li v-for="t in l.trust" :key="t"><Icon name="mdi:check-circle-outline" size="18" />{{ t }}</li>
        </ul>
      </div>

      <div class="fcta-panel" v-reveal="2">
        <p id="fcta-panel-title" class="fcta-panel-title">{{ l.panel }}</p>
        <ul class="fcta-paths" aria-labelledby="fcta-panel-title">
          <li v-for="p in paths" :key="p.key">
            <NuxtLink :to="p.to" class="fcta-path" :class="{ 'is-best': p.best }">
              <span class="fcta-path-text">
                <strong>{{ p.label }}<span v-if="p.best" class="fcta-badge">{{ l.best }}</span></strong>
                <small>{{ p.hint }}</small>
              </span>
              <span class="fcta-go" aria-hidden="true"><Icon name="mdi:arrow-right" size="20" /></span>
            </NuxtLink>
          </li>
        </ul>
        <p v-if="whatsapp" class="fcta-chat">{{ l.chat }} <a :href="whatsapp" target="_blank" rel="noopener">{{ l.whatsapp }} <Icon name="mdi:arrow-top-right" size="14" /></a></p>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ───────────── Fond : violet profond, lueurs discrètes, papillon en filigrane ───────────── */
.fcta {
  position: relative; isolation: isolate; overflow: hidden;
  padding: clamp(80px, 11vw, 160px) 0;
  color: #f7f5f9;
  background:
    radial-gradient(60% 70% at 85% 0%, rgba(118,80,168,.45), transparent 70%),
    radial-gradient(50% 60% at 0% 100%, rgba(255,120,110,.16), transparent 70%),
    linear-gradient(160deg, #301a4b 0%, #21152f 100%);
  border-top: 1px solid rgba(247,245,249,.08);
}
/* Filigrane de la marque : statique, très discret */
.fcta-mark { position: absolute; z-index: -1; right: -6%; bottom: -14%; width: min(52vw, 640px); height: auto; opacity: .06; pointer-events: none; filter: grayscale(1) brightness(2); }

.fcta-wrap { width: min(1180px, calc(100% - 48px)); margin: 0 auto; display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: clamp(40px, 6vw, 96px); align-items: center; }

/* ───────────── Colonne texte ───────────── */
.fcta-eyebrow { display: flex; align-items: center; gap: 12px; margin: 0 0 24px; font-size: 11px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: #ff786e; }
.fcta-eyebrow i { width: 28px; height: 1px; background: currentColor; }
.fcta-title { margin: 0; font-family: 'Manrope Variable', sans-serif; font-size: clamp(36px, 5vw, 68px); font-weight: 700; line-height: 1.04; letter-spacing: -.045em; text-wrap: balance; }
/* Partie mise en valeur du titre : dégradé réservé aux compositions spéciales (cahier de conception) */
.fcta-title em { font-style: normal; background: linear-gradient(100deg, #ff9d94 0%, #ff786e 45%, #c9a2ff 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
.fcta-lead { max-width: 520px; margin: 26px 0 0; font-size: clamp(15px, 1.4vw, 18px); line-height: 1.7; color: #cdc3d6; }
.fcta-trust { display: flex; flex-wrap: wrap; gap: 10px 26px; margin: 34px 0 0; padding: 0; list-style: none; font-size: 13px; font-weight: 600; color: #e8e1ef; }
.fcta-trust li { display: flex; align-items: center; gap: 8px; }
.fcta-trust :deep(svg) { color: #ff786e; }

/* ───────────── Panneau des trois chemins ───────────── */
.fcta-panel { padding: clamp(22px, 3vw, 34px); border: 1px solid rgba(247,245,249,.12); border-radius: 20px; background: linear-gradient(180deg, rgba(247,245,249,.07), rgba(247,245,249,.02)); box-shadow: 0 40px 80px -40px rgba(0,0,0,.6), inset 0 1px 0 rgba(247,245,249,.08); backdrop-filter: blur(10px); }
.fcta-panel-title { margin: 0 0 18px; font-size: 12px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: #a49bae; }
.fcta-paths { display: grid; gap: 12px; margin: 0; padding: 0; list-style: none; }
.fcta-path { display: flex; align-items: center; justify-content: space-between; gap: 18px; min-height: 76px; padding: 16px 20px; border: 1px solid rgba(247,245,249,.12); border-radius: 14px; background: rgba(33,21,47,.5); color: inherit; text-decoration: none; transition: transform .3s cubic-bezier(.16,1,.3,1), border-color .25s ease, background-color .25s ease; }
.fcta-path:hover { transform: translateY(-3px); border-color: rgba(255,120,110,.7); background: rgba(48,26,75,.8); }
.fcta-path:focus-visible { outline: 3px solid #ff786e; outline-offset: 3px; }
.fcta-path-text { display: grid; gap: 4px; }
.fcta-path strong { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; font-family: 'Manrope Variable', sans-serif; font-size: 16px; font-weight: 700; letter-spacing: -.01em; }
.fcta-path small { font-size: 13px; line-height: 1.5; color: #a49bae; }
.fcta-go { flex: none; display: grid; place-items: center; width: 38px; height: 38px; border-radius: 10px; border: 1px solid rgba(247,245,249,.18); transition: transform .3s ease, background-color .25s ease, color .25s ease; }
.fcta-path:hover .fcta-go { transform: translateX(4px); background: #ff786e; border-color: #ff786e; color: #21152f; }

/* Chemin conseillé : corail plein, seul élément très contrasté du panneau */
.fcta-path.is-best { border-color: #ff786e; background: #ff786e; color: #21152f; box-shadow: 0 18px 40px -18px rgba(255,120,110,.7); }
.fcta-path.is-best small { color: rgba(33,21,47,.78); }
.fcta-path.is-best:hover { background: #ff8d84; }
.fcta-path.is-best .fcta-go { border-color: rgba(33,21,47,.4); }
.fcta-path.is-best:hover .fcta-go { background: #21152f; border-color: #21152f; color: #fff; }
.fcta-badge { padding: 3px 8px; border-radius: 999px; background: #21152f; color: #fff; font-family: 'Inter Variable', sans-serif; font-size: 10px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }

.fcta-chat { margin: 20px 2px 0; font-size: 13px; color: #a49bae; }
.fcta-chat a { display: inline-flex; align-items: center; gap: 4px; margin-left: 6px; color: #f7f5f9; font-weight: 700; text-underline-offset: 4px; }
.fcta-chat a:hover { color: #ff786e; }
.fcta-chat a:focus-visible { outline: 2px solid #ff786e; outline-offset: 3px; border-radius: 4px; }

/* ───────────── Tablette et mobile : une colonne ───────────── */
@media (max-width: 1023px) {
  .fcta-wrap { grid-template-columns: 1fr; }
  .fcta-lead { max-width: 640px; }
}
@media (max-width: 767px) {
  .fcta { padding: 72px 0; }
  .fcta-wrap { width: calc(100% - 32px); }
  .fcta-trust { flex-direction: column; gap: 10px; }
  .fcta-path { padding: 14px 16px; }
}
</style>
