import { describe, expect, it } from 'vitest'
import { localeFromPath, localizePath, stripLocale } from '../app/utils/locale'

// La langue vient de l'adresse : ces règles décident de toutes les URL et balises hreflang.
describe('Langue par l’adresse', () => {
  it('détecte la langue', () => {
    expect(localeFromPath('/')).toBe('fr')
    expect(localeFromPath('/produits')).toBe('fr')
    expect(localeFromPath('/en')).toBe('en')
    expect(localeFromPath('/en/produits?x=1')).toBe('en')
    expect(localeFromPath('/entreprise')).toBe('fr') // « /en… » ≠ « /en/ »
  })
  it('retire le préfixe', () => {
    expect(stripLocale('/en')).toBe('/')
    expect(stripLocale('/en/faq')).toBe('/faq')
    expect(stripLocale('/en/faq?a=1#b')).toBe('/faq?a=1#b')
    expect(stripLocale('/entreprise')).toBe('/entreprise')
  })
  it('localise sans doubler le préfixe', () => {
    expect(localizePath('/', 'en')).toBe('/en')
    expect(localizePath('/produits', 'en')).toBe('/en/produits')
    expect(localizePath('/en/produits', 'en')).toBe('/en/produits')
    expect(localizePath('/en/produits', 'fr')).toBe('/produits')
    expect(localizePath('/en', 'fr')).toBe('/')
    expect(localizePath('/demander-un-projet?type=devis', 'en')).toBe('/en/demander-un-projet?type=devis')
  })
  it('ne touche pas aux liens externes ni aux ancres', () => {
    expect(localizePath('#contenu', 'en')).toBe('#contenu')
    expect(localizePath('https://wa.me/1', 'en')).toBe('https://wa.me/1')
    expect(localizePath('mailto:a@b.c', 'en')).toBe('mailto:a@b.c')
  })
})
