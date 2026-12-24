import { describe, expect, it } from 'vitest'
import { isHoneypot, mayConfirm, sameOrigin, verifyTurnstile } from '../server/utils/security'
import { isValidSlot, todayInCameroon } from '../app/utils/time'
import { parseLead, LeadError } from '../server/utils/leads'

// Règles de sécurité de /api/leads (audit, points 3, 4 et 7)
describe('sameOrigin', () => {
  it('accepte le même hôte, refuse un autre site, tolère l’absence d’Origin', () => {
    expect(sameOrigin('https://monarq-inc.vercel.app', 'monarq-inc.vercel.app')).toBe(true)
    expect(sameOrigin('https://evil.example', 'monarq-inc.vercel.app')).toBe(false)
    expect(sameOrigin(undefined, 'monarq-inc.vercel.app')).toBe(true)
    expect(sameOrigin('pas une url', 'monarq-inc.vercel.app')).toBe(false)
  })
})

describe('pot de miel', () => {
  it('détecte le champ caché rempli', () => {
    expect(isHoneypot({ website: 'http://spam' })).toBe(true)
    expect(isHoneypot({ website: '' })).toBe(false)
    expect(isHoneypot(null)).toBe(false)
  })
})

describe('verifyTurnstile', () => {
  const reply = (body: unknown, ok = true) => (async () => ({ ok, json: async () => body })) as unknown as typeof fetch
  it('accepte un jeton validé par Cloudflare', async () => {
    expect(await verifyTurnstile('tok', 's', '1.2.3.4', reply({ success: true }))).toEqual({ ok: true })
  })
  it('refuse un jeton absent sans appeler Cloudflare', async () => {
    const never = (async () => { throw new Error('ne doit pas être appelé') }) as unknown as typeof fetch
    expect(await verifyTurnstile('', 's', 'x', never)).toEqual({ ok: false, reason: 'missing' })
    expect(await verifyTurnstile(undefined, 's', 'x', never)).toEqual({ ok: false, reason: 'missing' })
  })
  it('refuse un jeton rejeté', async () => {
    expect(await verifyTurnstile('tok', 's', 'x', reply({ success: false }))).toEqual({ ok: false, reason: 'rejected' })
  })
  it('ne laisse PAS passer si Cloudflare est injoignable ou répond en erreur', async () => {
    const down = (async () => { throw new Error('réseau') }) as unknown as typeof fetch
    expect(await verifyTurnstile('tok', 's', 'x', down)).toEqual({ ok: false, reason: 'unavailable' })
    expect(await verifyTurnstile('tok', 's', 'x', reply({}, false))).toEqual({ ok: false, reason: 'unavailable' })
  })
})

describe('accusé de réception (anti-relais de spam)', () => {
  it('n’est envoyé que si Turnstile a validé la demande', () => {
    expect(mayConfirm(true, true)).toBe(true)
    expect(mayConfirm(true, false)).toBe(false)
    expect(mayConfirm('false', true)).toBe(false)
  })
})

describe('créneau de consultation', () => {
  // « Maintenant » = 15 mars 2027, 10:00 UTC = 11:00 au Cameroun
  const now = Date.UTC(2027, 2, 15, 10, 0)
  it('accepte un créneau futur réel', () => {
    expect(isValidSlot('2027-03-16', '09:30', now)).toBe(true)
    expect(isValidSlot('2027-03-15', '12:00', now)).toBe(true)
  })
  it('refuse les dates et heures impossibles', () => {
    expect(isValidSlot('2026-99-99', '99:59', now)).toBe(false)
    expect(isValidSlot('2027-03-16', '25:61', now)).toBe(false)
    expect(isValidSlot('2027-02-30', '10:00', now)).toBe(false)
    expect(isValidSlot('0000-00-00', '10:00', now)).toBe(false)
  })
  it('refuse le passé (à l’heure du Cameroun) et le très lointain', () => {
    expect(isValidSlot('2027-03-15', '10:30', now)).toBe(false) // 10:30 Cameroun = 09:30 UTC, déjà passé
    expect(isValidSlot('2020-01-01', '10:00', now)).toBe(false)
    expect(isValidSlot('2029-01-01', '10:00', now)).toBe(false)
  })
  it('parseLead refuse un créneau impossible', () => {
    expect(() => parseLead({ mode: 'consultation', name: 'A', email: 'a@b.co', date: '2026-99-99', time: '99:59' })).toThrow(LeadError)
  })
  it('« aujourd’hui » suit le Cameroun, pas l’UTC', () => {
    expect(todayInCameroon(Date.UTC(2027, 2, 15, 23, 30))).toBe('2027-03-16') // 23:30 UTC = 00:30 le lendemain au Cameroun
    expect(todayInCameroon(Date.UTC(2027, 2, 15, 10, 0))).toBe('2027-03-15')
  })
})
