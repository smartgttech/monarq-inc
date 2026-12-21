/**
 * Informations publiques de MONARQ — source unique (footer, contact, pages légales, SEO).
 * À compléter après l'immatriculation de la société et l'achat du nom de domaine.
 */
export const site = {
  name: 'MONARQ',
  legalName: 'MONARQ Inc.',
  email: 'hosjosplatform@gmail.com',
  location: { fr: 'Bekoko, Littoral, Cameroun', en: 'Bekoko, Littoral, Cameroon' },
  // Domaine provisoire (Vercel) : à remplacer par le domaine propre
  domain: 'monarq-inc.vercel.app',
  host: 'Vercel Inc.',
  // Nom et fonction, ex. « Prénom Nom, fondateur ». Vide = la rubrique est masquée
  director: '',
  socials: [
    { name: 'Facebook', url: 'https://web.facebook.com/profile.php?id=61597658520652', icon: 'mdi:facebook' },
    // wa.me exige l'indicatif pays sans « + » : 237 = Cameroun
    { name: 'WhatsApp', url: 'https://wa.me/237686852808?text=Bonjour%20MONARQ%2C%20je%20voudrais%20parler%20d%E2%80%99un%20projet.', icon: 'mdi:whatsapp' }
    // Instagram : à ajouter quand le compte existera
  ] as { name: string; url: string; icon: string }[]
}
