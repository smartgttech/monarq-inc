/**
 * Envoi des e-mails (nodemailer, SMTP). Configuré par variables d'environnement Vercel :
 *   NUXT_SMTP_USER, NUXT_SMTP_PASS (mot de passe d'application Google), NUXT_MAIL_TO, NUXT_MAIL_FROM, …
 * Sans identifiants : en développement on journalise le message (aucun envoi) ; en production on échoue (503).
 */
import nodemailer, { type Transporter } from 'nodemailer'
import type { Lead } from './leads'
import { mayConfirm } from './security'

interface MailConfig { smtpHost: string; smtpPort: number | string; smtpUser: string; smtpPass: string; mailTo: string; mailFrom: string; sendConfirmation: boolean | string }
let cached: { key: string; tx: Transporter } | null = null

function transport(cfg: MailConfig): Transporter {
  const key = `${cfg.smtpHost}:${cfg.smtpPort}:${cfg.smtpUser}`
  if (cached?.key === key) return cached.tx
  const port = Number(cfg.smtpPort) || 465
  const tx = nodemailer.createTransport({ host: cfg.smtpHost, port, secure: port === 465, auth: { user: cfg.smtpUser, pass: cfg.smtpPass } })
  cached = { key, tx }
  return tx
}

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))
const TITLES: Record<Lead['mode'], string> = { contact: 'Message de contact', projet: 'Nouvelle demande de projet', devis: 'Demande de devis', consultation: 'Demande de consultation' }

/** Lignes « libellé : valeur » du message reçu par MONARQ (toujours en français) */
export function leadRows(l: Lead): [string, string][] {
  const rows: [string, string][] = [['Nom', l.name], ['E-mail', l.email], ['Téléphone', l.phone], ['Entreprise', l.company], ['Langue du visiteur', l.locale.toUpperCase()]]
  if (l.mode === 'contact') rows.push(['Nature de la demande', l.type], ['Message', l.message])
  if (l.mode === 'projet' || l.mode === 'devis') rows.push(['Profil', l.profile], ['Besoin', l.need], ['Description', l.description], ['Fonctionnalités', l.features], ['Budget indicatif', l.budget], ['Délai souhaité', l.delay])
  if (l.mode === 'consultation') rows.push(['Créneau souhaité', `${l.date} à ${l.time} (heure du Cameroun)`])
  return rows.filter(([, v]) => v)
}

export function ownerMessage(l: Lead, cfg: MailConfig) {
  const rows = leadRows(l)
  return {
    from: cfg.mailFrom, to: cfg.mailTo, replyTo: `"${l.name.replace(/"/g, '')}" <${l.email}>`,
    subject: `[MONARQ] ${TITLES[l.mode]} — ${l.name}`,
    text: `${TITLES[l.mode]}\n\n` + rows.map(([k, v]) => `${k} : ${v}`).join('\n\n'),
    html: `<h2 style="font-family:Arial,sans-serif">${TITLES[l.mode]}</h2><table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">` +
      rows.map(([k, v]) => `<tr><td style="padding:6px 14px 6px 0;color:#666;vertical-align:top"><b>${esc(k)}</b></td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`).join('') + '</table>'
  }
}

/** Accusé de réception envoyé au visiteur, dans sa langue */
export function confirmationMessage(l: Lead, cfg: MailConfig) {
  const fr = l.locale === 'fr'
  const slot = l.mode === 'consultation' ? (fr ? `\n\nCréneau souhaité : ${l.date} à ${l.time} (heure du Cameroun). Nous vous le confirmerons par e-mail.` : `\n\nRequested slot: ${l.date} at ${l.time} (Cameroon time). We will confirm it by email.`) : ''
  const body = fr
    ? `Bonjour ${l.name},\n\nNous avons bien reçu votre demande et reviendrons vers vous dans les meilleurs délais.${slot}\n\nVous pouvez répondre directement à cet e-mail pour compléter votre demande.\n\nL’équipe MONARQ\nConstruire ce qui compte.`
    : `Hello ${l.name},\n\nWe have received your request and will get back to you as soon as possible.${slot}\n\nYou can reply directly to this email to add details.\n\nThe MONARQ team\nBuild what matters.`
  return { from: cfg.mailFrom, to: l.email, replyTo: cfg.mailTo, subject: fr ? 'MONARQ — Nous avons bien reçu votre demande' : 'MONARQ — We have received your request', text: body }
}

export async function sendLeadEmails(l: Lead, cfg: MailConfig, isProd: boolean, captchaVerified = false) {
  const configured = Boolean(cfg.smtpUser && cfg.smtpPass)
  if (!configured && isProd) throw new Error('SMTP non configuré (NUXT_SMTP_USER / NUXT_SMTP_PASS)')
  // Développement sans identifiants : message construit puis journalisé, rien n'est envoyé
  const tx = configured ? transport(cfg) : nodemailer.createTransport({ jsonTransport: true })
  const info = await tx.sendMail(ownerMessage(l, cfg))
  if (!configured) console.info('[mail:dev]', info.message)
  // La confirmation est secondaire : son échec ne doit pas faire échouer la demande, déjà reçue par MONARQ
  // Anti-relais : pas d'accusé de réception sans vérification anti-robot (voir security.ts)
  if (mayConfirm(cfg.sendConfirmation, captchaVerified)) {
    try { await tx.sendMail(confirmationMessage(l, cfg)) } catch (e) { console.error('[mail] confirmation visiteur non envoyée :', (e as Error).message) }
  }
}
