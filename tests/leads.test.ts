import { describe, expect, it, beforeEach } from 'vitest'
import { parseLead, rateLimited, LeadError, _resetRateLimit } from '../server/utils/leads'
import { leadRows, ownerMessage, confirmationMessage } from '../server/utils/mail'

const ok = { mode: 'contact', name: 'Awa', email: 'Awa@Example.com', message: 'Bonjour', type: 'Projet', locale: 'en' }
const cfg = { smtpHost: 'h', smtpPort: 465, smtpUser: 'u', smtpPass: 'p', mailTo: 'to@x.com', mailFrom: 'MONARQ <u@x.com>', sendConfirmation: true }

describe('parseLead', () => {
  it('normalise un contact valide', () => {
    const l = parseLead(ok)
    expect(l.email).toBe('awa@example.com'); expect(l.locale).toBe('en')
  })
  it('refuse un mode inconnu, un e-mail invalide ou un message vide', () => {
    expect(() => parseLead({ ...ok, mode: 'x' })).toThrow(LeadError)
    expect(() => parseLead({ ...ok, email: 'nope' })).toThrow(LeadError)
    expect(() => parseLead({ ...ok, message: ' ' })).toThrow(LeadError)
    expect(() => parseLead(null)).toThrow(LeadError)
  })
  it('retire les retours à la ligne des champs d’en-tête (injection)', () => {
    expect(parseLead({ ...ok, name: 'A\r\nBcc: x@y.com' }).name).not.toMatch(/[\r\n]/)
    expect(() => parseLead({ ...ok, email: 'a@b.com\r\nBcc: x@y.com' })).toThrow(LeadError)
  })
  it('exige besoin + description pour un devis et un créneau valide pour une consultation', () => {
    const base = { name: 'A', email: 'a@b.co' }
    expect(() => parseLead({ ...base, mode: 'devis', need: 'SaaS' })).toThrow(LeadError)
    expect(parseLead({ ...base, mode: 'devis', need: 'SaaS', description: 'x' }).need).toBe('SaaS')
    expect(() => parseLead({ ...base, mode: 'consultation', date: '2026-13', time: '10:00' })).toThrow(LeadError)
    expect(parseLead({ ...base, mode: 'consultation', date: '2026-12-24', time: '10:30' }).time).toBe('10:30')
  })
  it('borne la taille des textes', () => { expect(parseLead({ ...ok, message: 'x'.repeat(9000) }).message.length).toBe(5000) })
})

describe('rateLimited', () => {
  beforeEach(_resetRateLimit)
  it('bloque au-delà de 5 demandes par fenêtre puis libère', () => {
    for (let i = 0; i < 5; i++) expect(rateLimited('ip', 5, 1000, 1000 + i)).toBe(false)
    expect(rateLimited('ip', 5, 1000, 1010)).toBe(true)
    expect(rateLimited('ip', 5, 1000, 5000)).toBe(false)
  })
})

describe('e-mails', () => {
  it('échappe le HTML du visiteur et pose Reply-To', () => {
    const m = ownerMessage(parseLead({ ...ok, message: '<script>alert(1)</script>' }), cfg)
    expect(m.html).not.toContain('<script>'); expect(m.replyTo).toContain('awa@example.com'); expect(m.to).toBe('to@x.com')
  })
  it('accusé de réception dans la langue du visiteur', () => {
    expect(confirmationMessage(parseLead(ok), cfg).subject).toContain('received')
    expect(confirmationMessage(parseLead({ ...ok, locale: 'fr' }), cfg).subject).toContain('reçu')
  })
  it('liste uniquement les champs renseignés', () => { expect(leadRows(parseLead(ok)).map(r => r[0])).toEqual(['Nom', 'E-mail', 'Langue du visiteur', 'Nature de la demande', 'Message']) })
})
