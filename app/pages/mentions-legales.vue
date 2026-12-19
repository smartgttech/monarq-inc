<script setup lang="ts">
/** Mentions légales — FR/EN. Champs « À COMPLÉTER » = informations pas encore disponibles (immatriculation, domaine). */
const c = useCopy({
  fr: {
    seoTitle: 'Mentions légales', seoDesc: 'Informations légales relatives au site et à l’éditeur MONARQ.', eyebrow: 'Informations légales', title: 'Mentions légales.',
    intro: 'Informations légales concernant le site {domain} et son éditeur.', updated: 'Dernière mise à jour : 19 décembre 2026',
    sections: [
      { h: 'Éditeur du site', p: ['Le site {domain} est édité par {legal}, société en cours de création et d’immatriculation au Cameroun.'], l: ['Dénomination : {legal}', 'Siège : {address}', 'Immatriculation : {reg} (en cours)', 'Forme juridique et capital : [À COMPLÉTER à l’immatriculation]', 'Courriel : {email}'] },
      { h: 'Directeur de la publication', p: ['[À COMPLÉTER : nom et fonction du directeur de la publication]'] },
      { h: 'Conception et développement', p: ['Le site a été conçu et développé par MONARQ.'] },
      { h: 'Hébergement', p: ['Le site est hébergé par {host}, États-Unis (vercel.com). Le site est actuellement accessible à une adresse provisoire ; un nom de domaine propre à MONARQ sera mis en place ultérieurement.'] },
      { h: 'Propriété intellectuelle', p: ['L’ensemble des éléments du site (textes, visuels, logos, identité graphique, code, illustrations, animations) est protégé par le droit de la propriété intellectuelle et reste la propriété de MONARQ ou de ses ayants droit.', 'Toute reproduction, représentation, modification ou exploitation, totale ou partielle, sans autorisation écrite préalable est interdite.'] },
      { h: 'Marques et produits', p: ['MONARQ, ainsi que les noms de ses produits (Ovialys, ARS-1, Booking Land, HIVE), sont des signes distinctifs de MONARQ ou de leurs titulaires respectifs. Leur utilisation sans autorisation est interdite.'] },
      { h: 'Responsabilité', p: ['MONARQ s’efforce de fournir des informations exactes et à jour, sans garantie d’exhaustivité. Le site peut être interrompu pour maintenance ou en raison d’événements indépendants de sa volonté.', 'MONARQ ne saurait être tenue responsable des dommages résultant de l’usage du site ou de l’impossibilité d’y accéder.'] },
      { h: 'Liens externes', p: ['Le site peut contenir des liens vers des sites tiers (réseaux sociaux, plateformes de produits). MONARQ n’exerce aucun contrôle sur leur contenu et décline toute responsabilité à ce titre.'] },
      { h: 'Données personnelles et cookies', p: ['Le traitement des données personnelles et l’usage des cookies sont décrits dans notre politique de confidentialité.'] },
      { h: 'Droit applicable', p: ['Les présentes mentions sont régies par le droit camerounais. Tout litige relève des juridictions camerounaises compétentes, sous réserve des règles impératives applicables.'] },
      { h: 'Contact', p: ['Pour toute question relative au site ou à ces mentions :'] }
    ]
  },
  en: {
    seoTitle: 'Legal notice', seoDesc: 'Legal information about the website and its publisher MONARQ.', eyebrow: 'Legal information', title: 'Legal notice.',
    intro: 'Legal information about the website {domain} and its publisher.', updated: 'Last updated: 19 December 2026',
    sections: [
      { h: 'Website publisher', p: ['The website {domain} is published by {legal}, a company currently being incorporated and registered in Cameroon.'], l: ['Name: {legal}', 'Registered office: {address}', 'Registration: {reg} (in progress)', 'Legal form and share capital: [TO BE COMPLETED upon registration]', 'Email: {email}'] },
      { h: 'Publication director', p: ['[TO BE COMPLETED: name and position of the publication director]'] },
      { h: 'Design and development', p: ['The website was designed and developed by MONARQ.'] },
      { h: 'Hosting', p: ['The website is hosted by {host}, United States (vercel.com). It is currently available at a temporary address; a dedicated MONARQ domain name will be set up later.'] },
      { h: 'Intellectual property', p: ['All elements of the website (texts, visuals, logos, brand identity, code, illustrations, animations) are protected by intellectual property law and remain the property of MONARQ or its rights holders.', 'Any reproduction, representation, modification or use, in whole or in part, without prior written permission is prohibited.'] },
      { h: 'Trademarks and products', p: ['MONARQ and the names of its products (Ovialys, ARS-1, Booking Land, HIVE) are distinctive signs of MONARQ or of their respective owners. Using them without permission is prohibited.'] },
      { h: 'Liability', p: ['MONARQ strives to provide accurate and up-to-date information, without guaranteeing completeness. The site may be interrupted for maintenance or because of events beyond its control.', 'MONARQ cannot be held liable for damages resulting from the use of the site or from the impossibility of accessing it.'] },
      { h: 'External links', p: ['The website may contain links to third-party sites (social networks, product platforms). MONARQ has no control over their content and accepts no responsibility for it.'] },
      { h: 'Personal data and cookies', p: ['The processing of personal data and the use of cookies are described in our privacy policy.'] },
      { h: 'Governing law', p: ['This notice is governed by Cameroonian law. Any dispute falls under the competent Cameroonian courts, subject to applicable mandatory rules.'] },
      { h: 'Contact', p: ['For any question about the website or this notice:'] }
    ]
  }
})
useSeoMeta({ title: () => c.value.seoTitle, description: () => c.value.seoDesc })
</script>
<template><LegalDoc :eyebrow="c.eyebrow" :title="c.title" :intro="c.intro" :updated="c.updated" :sections="c.sections" /></template>
