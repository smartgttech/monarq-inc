/**
 * useLead — envoi des formulaires vers /api/leads.
 * Tant que le backend n'est pas branché, l'API répond 503 : on le dit honnêtement
 * au visiteur et on lui donne l'adresse e-mail directe plutôt que de promettre un envoi.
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
    } catch {
      error.value = locale.value === 'fr'
        ? `Votre demande n’a pas pu être envoyée pour le moment. Écrivez-nous directement à ${site.email}.`
        : `Your request could not be sent right now. Please write to us directly at ${site.email}.`
    } finally {
      pending.value = false
    }
  }
  return { pending, sent, error, send }
}
