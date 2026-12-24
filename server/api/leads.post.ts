/**
 * POST /api/leads — reçoit les formulaires (contact, projet, devis, consultation).
 * Chaîne : pot de miel → contrôle d'origine → limite de débit → validation → Turnstile → livraison (e-mail).
 * Les erreurs de validation sont génériques ; les erreurs d'envoi sont journalisées (Vercel Logs) sans données perso.
 */
import { parseLead, rateLimited, LeadError } from '../utils/leads'
import { deliverLead } from '../utils/delivery'
import { isHoneypot, sameOrigin, verifyTurnstile } from '../utils/security'

export default defineEventHandler(async (event) => {
  const body = await readBody<Record<string, unknown>>(event).catch(() => ({}))
  if (isHoneypot(body)) return { ok: true } // pot de miel : on fait semblant d'accepter

  // Origine : un navigateur envoie toujours Origin sur un POST ; elle doit correspondre à notre hôte
  const host = getRequestHeader(event, 'x-forwarded-host') || getRequestHeader(event, 'host')
  if (!sameOrigin(getRequestHeader(event, 'origin'), host)) throw createError({ statusCode: 403, statusMessage: 'Forbidden' })

  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  if (rateLimited(ip)) throw createError({ statusCode: 429, statusMessage: 'Too many requests' })

  let lead
  try { lead = parseLead(body) } catch (e) {
    if (e instanceof LeadError) throw createError({ statusCode: 400, statusMessage: `Invalid field: ${e.message}` })
    throw e
  }

  // Anti-robot (Cloudflare Turnstile, gratuit). Vérifié APRÈS la validation : un jeton n'est utilisable qu'une fois,
  // on ne le « consomme » donc pas pour une demande incomplète. Sans clé secrète (avant configuration), la demande
  // est reçue mais SANS accusé de réception au visiteur.
  const { turnstileSecret } = useRuntimeConfig(event)
  let captchaVerified = false
  if (turnstileSecret) {
    const check = await verifyTurnstile(body?.turnstileToken, String(turnstileSecret), ip)
    if (!check.ok) {
      if (check.reason === 'unavailable') throw createError({ statusCode: 503, statusMessage: 'Captcha unavailable' })
      throw createError({ statusCode: 403, statusMessage: 'Captcha failed' })
    }
    captchaVerified = true
  }

  try { await deliverLead(lead, event, captchaVerified) } catch (e) {
    console.error(`[leads] échec d'envoi (${lead.mode}) :`, (e as Error).message)
    throw createError({ statusCode: 503, statusMessage: 'Service unavailable' })
  }
  return { ok: true }
})
