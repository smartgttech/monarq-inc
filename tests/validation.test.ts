import { expect, test } from 'vitest'
import { isValidLead } from '../app/utils/validation'
test('accepte une demande complète', () => expect(isValidLead({ name: 'A', email: 'a@b.co' })).toBe(true))
test('refuse un e-mail invalide ou un nom vide', () => {
  expect(isValidLead({ name: 'A', email: 'a@b' })).toBe(false)
  expect(isValidLead({ name: ' ', email: 'a@b.co' })).toBe(false)
})
