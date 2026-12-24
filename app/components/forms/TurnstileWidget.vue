<script setup lang="ts">
/**
 * TurnstileWidget — contrôle anti-robot Cloudflare Turnstile (gratuit).
 * Mode « interaction-only » : invisible pour la plupart des visiteurs, une case n'apparaît que si le doute existe.
 * Le script Cloudflare n'est chargé qu'ici (pages de formulaire), jamais sur le reste du site.
 * Sans clé publique (NUXT_PUBLIC_TURNSTILE_SITE_KEY), le composant n'affiche rien.
 */
type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string
  reset: (id?: string) => void
  remove: (id?: string) => void
}
const token = defineModel<string>({ default: '' })
const { public: { turnstileSiteKey } } = useRuntimeConfig()
const { locale } = useSitePreferences()
const el = ref<HTMLElement | null>(null)
let widgetId: string | undefined

// Le script n'est chargé qu'une fois pour toute la session, même si plusieurs formulaires s'affichent
let scriptPromise: Promise<TurnstileApi> | undefined
function loadScript(): Promise<TurnstileApi> {
  const w = window as unknown as { turnstile?: TurnstileApi }
  if (w.turnstile) return Promise.resolve(w.turnstile)
  scriptPromise ??= new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    s.async = true
    s.onload = () => (w.turnstile ? resolve(w.turnstile) : reject(new Error('turnstile absent')))
    s.onerror = () => { scriptPromise = undefined; reject(new Error('turnstile bloqué')) }
    document.head.appendChild(s)
  })
  return scriptPromise
}

onMounted(async () => {
  if (!turnstileSiteKey || !el.value) return
  try {
    const api = await loadScript()
    widgetId = api.render(el.value, {
      sitekey: turnstileSiteKey,
      appearance: 'interaction-only',
      theme: 'light', // les formulaires sont sur fond clair
      language: locale.value,
      callback: (t: string) => { token.value = t },
      'expired-callback': () => { token.value = '' },
      'error-callback': () => { token.value = '' }
    })
  } catch {
    token.value = '' // bloqué (bloqueur de pub, réseau) : l'envoi échouera avec un message clair
  }
})
onBeforeUnmount(() => {
  const api = (window as unknown as { turnstile?: TurnstileApi }).turnstile
  if (widgetId && api) api.remove(widgetId)
})

/** Redemande un jeton (appelé après chaque envoi) */
function reset() {
  const api = (window as unknown as { turnstile?: TurnstileApi }).turnstile
  if (widgetId && api) api.reset(widgetId)
}
defineExpose({ reset })
</script>

<template>
  <div v-if="turnstileSiteKey" ref="el" class="turnstile" />
</template>

<style scoped>
.turnstile:empty { display: none; }
.turnstile { margin: 4px 0; }
</style>
