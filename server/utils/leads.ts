/**
 * Validation et normalisation des demandes (contact, projet, devis, consultation).
 * Fonctions PURES (sans dépendance Nitro) pour pouvoir les tester avec vitest.
 * Toute valeur reçue est traitée comme non fiable : longueurs bornées, retours à la ligne retirés
 * des champs qui finissent dans des en-têtes d'e-mail (nom, e-mail, objet).
 */
import { isValidSlot } from '../../app/utils/time'

export type LeadMode = 'contact' | 'projet' | 'devis' | 'consultation'
export interface Lead {
  mode: LeadMode; locale: 'fr' | 'en'
  name: string; email: string; phone: string; company: string
  type: string; profile: string; need: string; description: string; features: string; budget: string; delay: string
  message: string; date: string; time: string
}
export class LeadError extends Error {}

const MODES: LeadMode[] = ['contact', 'projet', 'devis', 'consultation']
const EMAIL = /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]{2,}$/

/** Texte sur une ligne (en-têtes) */
const line = (v: unknown, max: number) => String(v ?? '').replace(/[\r\n\t]+/g, ' ').replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, max)
/** Texte multiligne (corps) : on garde les retours à la ligne, on retire les caractères de contrôle */
const text = (v: unknown, max: number) => String(v ?? '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, max)

export function parseLead(body: unknown): Lead {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>
  const mode = String(b.mode ?? '') as LeadMode
  if (!MODES.includes(mode)) throw new LeadError('mode')
  const lead: Lead = {
    mode, locale: b.locale === 'en' ? 'en' : 'fr',
    name: line(b.name, 120), email: line(b.email, 200).toLowerCase(), phone: line(b.phone, 40), company: line(b.company, 120),
    type: line(b.type, 60), profile: line(b.profile, 80), need: line(b.need, 80),
    description: text(b.description, 5000), features: text(b.features, 3000), budget: line(b.budget, 60), delay: line(b.delay, 60),
    message: text(b.message, 5000), date: line(b.date, 10), time: line(b.time, 5)
  }
  if (!lead.name) throw new LeadError('name')
  if (!EMAIL.test(lead.email)) throw new LeadError('email')
  if (mode === 'contact' && !lead.message) throw new LeadError('message')
  if ((mode === 'projet' || mode === 'devis') && (!lead.need || !lead.description)) throw new LeadError('need')
  // Créneau réel, futur et dans l'année (voir app/utils/time.ts) : refuse 2026-99-99, 25:61 et les dates passées
  if (mode === 'consultation' && !isValidSlot(lead.date, lead.time)) throw new LeadError('slot')
  return lead
}

/** Limiteur simple en mémoire : N demandes / fenêtre par IP. Sur serverless il est propre à chaque instance (protection de base). */
const hits = new Map<string, number[]>()
export function rateLimited(key: string, max = 5, windowMs = 10 * 60_000, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter(t => now - t < windowMs)
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some(t => now - t < windowMs)) hits.delete(k)
  return recent.length > max
}
export const _resetRateLimit = () => hits.clear()
