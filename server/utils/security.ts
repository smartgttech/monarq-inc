/**
 * Règles de sécurité de /api/leads, séparées du gestionnaire pour pouvoir les tester une par une.
 * (Fonctions pures : aucune dépendance à Nitro.)
 */

/** Pot de miel : un champ caché que seuls les robots remplissent. */
export const isHoneypot = (body: unknown): boolean =>
  Boolean(body && typeof body === 'object' && (body as Record<string, unknown>).website)

/**
 * Contrôle d'origine : un navigateur envoie toujours l'en-tête Origin sur un POST ;
 * il doit correspondre à notre hôte. Sans Origin (outil en ligne de commande), on laisse passer :
 * ce contrôle ne protège que contre les autres sites web, la limite de débit et Turnstile font le reste.
 */
export function sameOrigin(origin: string | undefined, host: string | undefined): boolean {
  if (!origin || !host) return true
  try { return new URL(origin).host === host } catch { return false }
}

export type CaptchaResult = { ok: true } | { ok: false; reason: 'missing' | 'rejected' | 'unavailable' }

/**
 * Vérifie le jeton Cloudflare Turnstile auprès de Cloudflare (gratuit).
 * - sans jeton → refus ; jeton refusé → refus ; Cloudflare injoignable → « unavailable » (on ne laisse PAS passer).
 * `fetcher` est injectable pour les tests.
 */
export async function verifyTurnstile(token: unknown, secret: string, ip: string, fetcher: typeof fetch = fetch): Promise<CaptchaResult> {
  if (typeof token !== 'string' || !token || token.length > 2048) return { ok: false, reason: 'missing' }
  try {
    const res = await fetcher('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token, ...(ip && ip !== 'unknown' ? { remoteip: ip } : {}) }),
      signal: AbortSignal.timeout(5000)
    })
    if (!res.ok) return { ok: false, reason: 'unavailable' }
    const data = await res.json() as { success?: boolean }
    return data.success === true ? { ok: true } : { ok: false, reason: 'rejected' }
  } catch {
    return { ok: false, reason: 'unavailable' }
  }
}

/**
 * L'accusé de réception part vers une adresse saisie par le visiteur : sans vérification anti-robot,
 * c'est un relais de spam. On ne l'envoie donc que si Turnstile a validé la demande.
 */
export const mayConfirm = (sendConfirmation: boolean | string, captchaVerified: boolean): boolean =>
  String(sendConfirmation) !== 'false' && captchaVerified
