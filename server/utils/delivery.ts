/**
 * Couche de livraison des demandes : UNIQUE point à remplacer quand Django arrivera.
 * Aujourd'hui : e-mail direct. Plus tard : POST vers l'API Django (qui enregistrera la demande
 * et déclenchera ses propres notifications) sans toucher au frontend ni à la route /api/leads.
 */
import type { H3Event } from 'h3'
import type { Lead } from './leads'
import { sendLeadEmails } from './mail'

export async function deliverLead(lead: Lead, event: H3Event, captchaVerified = false) {
  const cfg = useRuntimeConfig(event)
  await sendLeadEmails(lead, {
    smtpHost: cfg.smtpHost, smtpPort: cfg.smtpPort, smtpUser: cfg.smtpUser, smtpPass: cfg.smtpPass,
    mailTo: cfg.mailTo, mailFrom: cfg.mailFrom || `MONARQ <${cfg.smtpUser || cfg.mailTo}>`, sendConfirmation: cfg.sendConfirmation
  }, !import.meta.dev, captchaVerified)
}
