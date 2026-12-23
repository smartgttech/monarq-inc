import { describe, expect, it } from 'vitest'
import { ctaCopy } from '../app/utils/ctaCopy'
import { products } from '../app/utils/products'

// Garde-fou : chaque page qui affiche la section finale a son texte, en français et en anglais.
describe('Section finale', () => {
  const keys = ['home', 'expertises', 'products', 'studio', 'systems', ...products.map(p => p.slug)]
  it.each(keys)('« %s » est complet en FR et EN', (key) => {
    for (const lang of ['fr', 'en'] as const) {
      const c = ctaCopy[key]?.[lang]
      expect(c, `${key}/${lang}`).toBeTruthy()
      expect(c!.title.length).toBeGreaterThan(0)
      expect(c!.accent.length).toBeGreaterThan(0)
      expect(c!.lead.length).toBeLessThanOrEqual(170)
      expect(['project', 'quote', 'call']).toContain(c!.best)
    }
  })
})
