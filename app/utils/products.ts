export interface Product { slug: string; name: string; status: 'Disponible' | 'En développement' | 'Bientôt disponible'; category: string; domain: string; text: string; color: string; url?: string }
// À compléter : descriptions, domaines et URL des plateformes
export const products: Product[] = [
  { slug: 'ovialys', name: 'Ovialys', status: 'Bientôt disponible', category: 'SaaS', domain: 'Gestion de salons de coiffure', text: 'Une plateforme SaaS de gestion pour les salons de coiffure.', color: '#7650A8' },
  { slug: 'ars-1', name: 'ARS-1', status: 'En développement', category: 'Technologie', domain: 'Technologie spécialisée', text: 'Une technologie spécialisée développée autour de besoins avancés.', color: '#FF786E' },
  { slug: 'booking-land', name: 'Booking Land', status: 'Disponible', category: 'Réservation', domain: 'Réservation', text: 'Une solution de réservation adaptée aux nouveaux usages.', color: '#E8E1EF' },
  { slug: 'hive', name: 'HIVE', status: 'En développement', category: 'Collaboration', domain: 'Collaboration', text: 'Une plateforme collaborative pour connecter les équipes et les opérations.', color: '#301A4B' }
]
