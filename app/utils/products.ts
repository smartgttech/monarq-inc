/**
 * Liste des produits MONARQ (données communes : statut, catégorie, couleur, lien).
 * Les textes affichés (FR/EN) sont dans utils/productCopy.ts, clés = slug.
 *
 * Statuts, d'après les fiches techniques du 21 déc. 2026 :
 *  - « En développement » : le produit se construit (Ovialys, Booking Land, HIVE)
 *  - « Recherche »        : expérience, pas encore un produit à vendre (ARS-1, Reserv_AI)
 *  - « Disponible »       : à utiliser seulement quand un accès réel existe (renseigner alors `url`)
 */
export type ProductStatus = 'Disponible' | 'En développement' | 'Bientôt disponible' | 'Recherche'
// Catégories du filtre du catalogue : Logiciel = logiciels en ligne, Gestion = gestion d'entreprise, IA = intelligence artificielle
export type ProductCategory = 'Logiciel' | 'Gestion' | 'IA'
export interface Product { slug: string; name: string; status: ProductStatus; category: ProductCategory; color: string; url?: string }

export const products: Product[] = [
  { slug: 'ovialys', name: 'Ovialys', status: 'En développement', category: 'Logiciel', color: '#7650A8' },
  { slug: 'booking-land', name: 'Booking Land', status: 'En développement', category: 'Logiciel', color: '#E8E1EF' },
  { slug: 'hive', name: 'HIVE', status: 'En développement', category: 'Gestion', color: '#301A4B' },
  { slug: 'ars-1', name: 'ARS-1', status: 'Recherche', category: 'IA', color: '#FF786E' },
  { slug: 'reserv-ai', name: 'Reserv_AI', status: 'Recherche', category: 'IA', color: '#F17B9E' }
]
