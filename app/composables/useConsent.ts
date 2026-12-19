/**
 * useConsent — choix cookies du visiteur (cookie « monarq-consent », 6 mois).
 *  - Cookies nécessaires (thème, langue, consentement) : toujours actifs, pas de consentement requis.
 *  - Mesure d'audience : désactivée tant que le visiteur n'a pas accepté.
 * Quand Google Analytics sera branché, charger son script UNIQUEMENT si `analytics.value` est vrai.
 */
export interface ConsentChoice { v: 1; analytics: boolean }

export function useConsent() {
  const choice = useCookie<ConsentChoice | null>('monarq-consent', { default: () => null, maxAge: 15552000, sameSite: 'lax' })
  const panelOpen = useState('consent-panel', () => false)   // rouvert depuis le footer
  const analytics = computed(() => choice.value?.analytics === true)
  const visible = computed(() => !choice.value || panelOpen.value)
  function save(analyticsOn: boolean) { choice.value = { v: 1, analytics: analyticsOn }; panelOpen.value = false }
  const open = () => { panelOpen.value = true }
  return { choice, analytics, visible, save, open }
}
