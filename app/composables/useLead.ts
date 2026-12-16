export function useLead() {
  const pending = ref(false), sent = ref(false), error = ref('')
  async function send(body: Record<string, unknown>) {
    if (pending.value) return
    pending.value = true
    error.value = ''
    try {
      await $fetch('/api/leads', { method: 'POST', body })
      sent.value = true
    } catch {
      error.value = 'Votre demande n’a pas été envoyée. Réessayez ou écrivez-nous à contact@monarq.com.'
    } finally {
      pending.value = false
    }
  }
  return { pending, sent, error, send }
}
