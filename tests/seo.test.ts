import { describe, expect, it } from 'vitest'
import { SEO } from '../app/utils/seo'

// Garde-fou de l'audit : Google coupe les titres et descriptions trop longs.
// « quote » est exclue : l'ancienne page de devis est redirigée.
describe('SEO', () => {
  it('titres ≤ 60 caractères (suffixe compris) et descriptions de 120 à 160', () => {
    for (const [key, pair] of Object.entries(SEO)) {
      if (key === 'quote' || key.startsWith('product-') || ['legal', 'privacy', 'terms'].includes(key)) continue
      for (const e of [pair.fr, pair.en]) {
        expect(`${e.t} — MONARQ`.length, `${key} : ${e.t}`).toBeLessThanOrEqual(60)
        expect(e.d.length, `${key} : ${e.d}`).toBeGreaterThanOrEqual(120)
        expect(e.d.length, `${key} : ${e.d}`).toBeLessThanOrEqual(160)
      }
    }
  })
})
