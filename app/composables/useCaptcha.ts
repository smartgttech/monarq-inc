/**
 * useCaptcha — état de la vérification anti-robot (Cloudflare Turnstile) d'un formulaire.
 * Usage dans un formulaire :  const { token, required, widget, reset } = useCaptcha()
 *   <TurnstileWidget ref="widget" v-model="token" />   puis   send({ ..., turnstileToken: token })
 * `required` vaut false tant que la clé publique n'est pas configurée : le formulaire reste utilisable.
 */
export function useCaptcha() {
  const required = Boolean(useRuntimeConfig().public.turnstileSiteKey)
  const token = ref('')
  const widget = ref<{ reset: () => void } | null>(null)
  /** À appeler après chaque envoi : un jeton ne sert qu'une fois */
  function reset() { token.value = ''; widget.value?.reset() }
  return { token, required, widget, reset }
}
