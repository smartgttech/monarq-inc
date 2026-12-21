/**
 * POST /api/leads — reçoit les formulaires (contact, projet, devis, consultation).
 * Chaîne : pot de miel → contrôle d'origine → limite de débit → validation → livraison (e-mail).
 * Les erreurs de validation sont génériques ; les erreurs d'envoi sont journalisées (Vercel Logs) sans données perso.
 */
import { parseLead, rateLimited, LeadError } from '../utils/leads'
import { deliverLead } from '../utils/delivery'

export default defineEventHandler(async (event) => {
  const body = await readBody<Record<string, unknown>>(event).catch(() => ({}))
  if (body?.website) return { ok: true } // pot de miel : les robots remplissent ce champ caché, on fait semblant d'accepter

  // Origine : un navigateur envoie toujours Origin sur un POST ; elle doit correspondre à notre hôte
  const origin = getRequestHeader(event, 'origin')
  const host = getRequestHeader(event, 'x-forwarded-host') || getRequestHeader(event, 'host')
  let originHost = ''
  try { originHost = origin ? new URL(origin).host : '' } catch { originHost = '?' }
  if (origin && host && originHost !== host) throw createError({ statusCode: 403, statusMessage: 'Forbidden' })

  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  if (rateLimited(ip)) throw createError({ statusCode: 429, statusMessage: 'Too many requests' })

  let lead
  try { lead = parseLead(body) } catch (e) {
    if (e instanceof LeadError) throw createError({ statusCode: 400, statusMessage: `Invalid field: ${e.message}` })
    throw e
  }

  try { await deliverLead(lead, event) } catch (e) {
    console.error(`[leads] échec d'envoi (${lead.mode}) :`, (e as Error).message)
    throw createError({ statusCode: 503, statusMessage: 'Service unavailable' })
  }
  return { ok: true }
})
