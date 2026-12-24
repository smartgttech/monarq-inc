/**
 * useLead — envoi des formulaires vers /api/leads.
 * Si l'envoi échoue, on le dit honnêtement au visiteur et on lui donne l'adresse e-mail directe.
 * Cas particulier : vérification anti-robot refusée (403 « Captcha ») → message précis, le visiteur peut réessayer.
 */
export function useLead() {
  const { locale } = useSitePreferences()
  const pending = ref(false), sent = ref(false), error = ref('')
  async function send(body: Record<string, unknown>) {
    if (pending.value) return
    pending.value = true
    error.value = ''
    try {
      await $fetch('/api/leads', { method: 'POST', body })
      sent.value = true
    } catch (e) {
      const captcha = (e as { statusCode?: number; statusMessage?: string })
      if (captcha.statusCode === 403 && /captcha/i.test(captcha.statusMessage ?? '')) {
        error.value = locale.value === 'fr'
          ? 'La vérification anti-robot a échoué. Merci de réessayer dans un instant.'
          : 'The anti-bot check failed. Please try again in a moment.'
        return
      }
      error.value = locale.value === 'fr'
        ? `Votre demande n’a pas pu être envoyée pour le moment. Écrivez-nous directement à ${site.email}.`
        : `Your request could not be sent right now. Please write to us directly at ${site.email}.`
    } finally {
      pending.value = false
    }
  }
  return { pending, sent, error, send }
}
