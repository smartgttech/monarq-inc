/**
 * Textes bilingues des fiches produit (domaine, résumé, 3 points forts).
 * Clés = slug de utils/products.ts. Statuts : clés FR de products.ts → libellés FR/EN.
 */
type ProductText = { domain: string; text: string; points: readonly (readonly [string, string])[] }
export const productCopy: Record<'fr' | 'en', Record<string, ProductText>> = {
  fr: {
    ovialys: { domain: 'Gestion de salons de coiffure', text: 'La plateforme qui simplifie le quotidien des salons : agenda, clients, équipe et activité réunis au même endroit.', points: [['Un agenda qui s’adapte', 'Rendez-vous, plannings d’équipe et rappels dans une seule vue.'], ['Pensé pour plusieurs salons', 'Un compte, plusieurs établissements, des données bien séparées.'], ['Une activité lisible', 'Clients, prestations et chiffre d’affaires suivis en un coup d’œil.']] },
    'ars-1': { domain: 'Technologie spécialisée', text: 'Une technologie spécialisée, conçue autour de besoins avancés là où les solutions standard montrent leurs limites.', points: [['Conçue sur mesure', 'Pensée pour des cas exigeants plutôt que pour le grand public.'], ['Fiable dans la durée', 'Une architecture robuste, construite pour tenir dans le temps.'], ['Prête à évoluer', 'Un socle technique qui accueille de nouvelles capacités.']] },
    'booking-land': { domain: 'Réservation en ligne', text: 'Une solution de réservation adaptée aux nouveaux usages : simple pour le client, claire pour l’équipe.', points: [['Un parcours simple', 'Le client choisit son créneau et confirme en quelques étapes.'], ['Des disponibilités fiables', 'Les créneaux reflètent la réalité, sans double réservation.'], ['Adaptée à vos usages', 'Un outil flexible pour différents types d’activités.']] },
    hive: { domain: 'Collaboration', text: 'Une plateforme collaborative qui connecte les équipes et les opérations autour d’un même espace de travail.', points: [['Tout au même endroit', 'Tâches, échanges et informations réunis, sans outils dispersés.'], ['Des équipes alignées', 'Chacun sait qui fait quoi, et où en est le travail.'], ['Des opérations visibles', 'Un suivi clair de l’avancement, du terrain à la direction.']] }
  },
  en: {
    ovialys: { domain: 'Hair salon management', text: 'The platform that simplifies daily life in salons: schedule, clients, team and activity in one place.', points: [['A schedule that adapts', 'Appointments, team planning and reminders in a single view.'], ['Built for multiple salons', 'One account, several locations, cleanly separated data.'], ['Readable activity', 'Clients, services and revenue tracked at a glance.']] },
    'ars-1': { domain: 'Specialised technology', text: 'A specialised technology built around advanced needs, where standard solutions reach their limits.', points: [['Made to measure', 'Designed for demanding cases rather than the mass market.'], ['Reliable over time', 'A robust architecture built to last.'], ['Ready to evolve', 'A technical foundation that welcomes new capabilities.']] },
    'booking-land': { domain: 'Online booking', text: 'A booking solution made for new ways of working: simple for the customer, clear for the team.', points: [['A simple journey', 'Customers pick a slot and confirm in a few steps.'], ['Reliable availability', 'Slots reflect reality, with no double bookings.'], ['Fits your use', 'A flexible tool for different kinds of business.']] },
    hive: { domain: 'Collaboration', text: 'A collaborative platform that connects teams and operations in a single workspace.', points: [['Everything in one place', 'Tasks, conversations and information together, no scattered tools.'], ['Aligned teams', 'Everyone knows who does what, and where the work stands.'], ['Visible operations', 'Clear progress tracking, from the field to leadership.']] }
  }
}
export const statusLabel: Record<'fr' | 'en', Record<string, string>> = {
  fr: { Disponible: 'Disponible', 'En développement': 'En développement', 'Bientôt disponible': 'Bientôt disponible' },
  en: { Disponible: 'Available', 'En développement': 'In development', 'Bientôt disponible': 'Coming soon' }
}
