<script setup lang="ts">
/**
 * CookieBanner — bandeau de consentement, bilingue, clair/sombre.
 * Trois actions : tout accepter, tout refuser, personnaliser (mesure d'audience on/off).
 * Les cookies nécessaires (thème, langue) ne demandent pas de consentement et sont simplement listés.
 */
const { visible, analytics, save } = useConsent()
const custom = ref(false)
const analyticsChoice = ref(false)
watch(visible, v => { if (v) { custom.value = false; analyticsChoice.value = analytics.value } }, { immediate: true })

const c = useCopy({
  fr: {
    title: 'Vos préférences cookies',
    text: 'MONARQ utilise des cookies nécessaires au fonctionnement du site (thème, langue). Avec votre accord, nous pourrons aussi mesurer l’audience pour améliorer le site. Vous pouvez changer d’avis à tout moment.',
    more: 'En savoir plus', accept: 'Tout accepter', refuse: 'Tout refuser', custom: 'Personnaliser', saveChoice: 'Enregistrer mon choix',
    necessary: 'Nécessaires', necessaryText: 'Thème, langue et mémorisation de ce choix. Toujours actifs.',
    audience: 'Mesure d’audience', audienceText: 'Statistiques de fréquentation anonymisées pour améliorer le site. Désactivée par défaut.'
  },
  en: {
    title: 'Your cookie preferences',
    text: 'MONARQ uses cookies that are necessary for the site to work (theme, language). With your consent, we may also measure audience to improve the site. You can change your mind at any time.',
    more: 'Learn more', accept: 'Accept all', refuse: 'Refuse all', custom: 'Customize', saveChoice: 'Save my choice',
    necessary: 'Necessary', necessaryText: 'Theme, language and the memory of this choice. Always on.',
    audience: 'Audience measurement', audienceText: 'Anonymised traffic statistics used to improve the site. Off by default.'
  }
})
</script>

<template>
  <Transition name="cookie">
    <aside v-if="visible" class="ck" role="dialog" aria-live="polite" aria-labelledby="ck-title">
      <h2 id="ck-title">{{ c.title }}</h2>
      <p>{{ c.text }} <NuxtLink to="/confidentialite">{{ c.more }}</NuxtLink></p>

      <div v-if="custom" class="ck-panel">
        <label class="ck-row"><input type="checkbox" checked disabled><span><strong>{{ c.necessary }}</strong>{{ c.necessaryText }}</span></label>
        <label class="ck-row"><input v-model="analyticsChoice" type="checkbox"><span><strong>{{ c.audience }}</strong>{{ c.audienceText }}</span></label>
      </div>

      <div class="ck-actions">
        <template v-if="!custom">
          <button type="button" class="ck-btn ck-solid" @click="save(true)">{{ c.accept }}</button>
          <button type="button" class="ck-btn ck-line" @click="save(false)">{{ c.refuse }}</button>
          <button type="button" class="ck-link" @click="custom = true">{{ c.custom }}</button>
        </template>
        <button v-else type="button" class="ck-btn ck-solid" @click="save(analyticsChoice)">{{ c.saveChoice }}</button>
      </div>
    </aside>
  </Transition>
</template>

<style scoped>
.ck { --k-bg: #21152f; --k-ink: #f7f5f9; --k-muted: #cdc3d6; --k-line: rgba(247,245,249,.2); --k-btn: #ff786e; --k-btn-ink: #21152f;
  position: fixed; z-index: 90; left: 16px; bottom: 16px; width: min(440px, calc(100% - 32px)); padding: 22px; border: 1px solid var(--k-line); border-radius: 16px; background: var(--k-bg); color: var(--k-ink); box-shadow: 0 24px 60px -20px rgba(8,3,18,.7); }
.ck h2 { margin: 0 0 8px; font-size: 15px; font-weight: 700; }
.ck p { margin: 0; color: var(--k-muted); font-size: 12.5px; line-height: 1.65; }
.ck p a { color: var(--k-ink); text-decoration: underline; text-underline-offset: 3px; }
.ck-panel { display: grid; gap: 10px; margin-top: 14px; }
.ck-row { display: grid; grid-template-columns: 18px 1fr; gap: 10px; align-items: start; font-size: 12px; color: var(--k-muted); line-height: 1.5; }
.ck-row strong { display: block; margin-bottom: 2px; color: var(--k-ink); font-size: 12.5px; }
.ck-row input { width: 16px; height: 16px; margin-top: 2px; accent-color: #ff786e; }
.ck-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 16px; }
.ck-btn { min-height: 42px; padding: 0 18px; border: 1.5px solid transparent; border-radius: 10px; font-size: 12.5px; font-weight: 700; cursor: pointer; transition: transform .2s ease, background-color .2s ease; }
.ck-btn:hover { transform: translateY(-2px); }
.ck-solid { background: var(--k-btn); color: var(--k-btn-ink); }
.ck-line { border-color: var(--k-line); background: transparent; color: var(--k-ink); }
.ck-link { padding: 0 4px; border: 0; background: none; color: var(--k-muted); font-size: 12.5px; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.ck button:focus-visible, .ck a:focus-visible { outline: 2px solid #ff786e; outline-offset: 3px; }
.cookie-enter-active, .cookie-leave-active { transition: opacity .35s ease, transform .45s cubic-bezier(.16,1,.3,1); }
.cookie-enter-from, .cookie-leave-to { opacity: 0; transform: translateY(18px); }
@media (max-width: 520px) { .ck { left: 8px; bottom: 8px; width: calc(100% - 16px); padding: 18px; } .ck-btn { flex: 1 1 auto; } }
</style>

<!-- Mode clair -->
<style>
html[data-theme='light'] .ck { --k-bg: #ffffff; --k-ink: #21152f; --k-muted: #5f5668; --k-line: rgba(33,21,47,.2); --k-btn: #21152f; --k-btn-ink: #ffffff; box-shadow: 0 24px 60px -24px rgba(33,21,47,.35); }
</style>
