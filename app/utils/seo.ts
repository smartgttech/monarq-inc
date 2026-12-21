/**
 * SEO MONARQ — source unique des titres, descriptions et mots-clés ciblés de chaque page.
 * t = <title> (≤ ~50 car. : le gabarit ajoute « — MONARQ »), d = meta description (≤ ~155 car.), n = nom court (fil d'Ariane).
 * Choix éditorial : expressions précises (type de prestation + « sur mesure » + Cameroun) plutôt que des termes génériques.
 * Pour changer de cible géographique ou de vocabulaire : modifier uniquement ce fichier.
 */
type Entry = { t: string; d: string; n: string }
type Pair = { fr: Entry; en: Entry }

export const SEO: Record<string, Pair> = {
  home: {
    fr: { t: 'Développement logiciel sur mesure au Cameroun', d: 'MONARQ conçoit des applications web, plateformes SaaS et systèmes automatisés sur mesure pour les entreprises et startups au Cameroun. Démarrez votre projet.', n: 'Accueil' },
    en: { t: 'Custom software development in Cameroon', d: 'MONARQ designs custom web applications, SaaS platforms and automated systems for businesses and startups in Cameroon. Start your project today.', n: 'Home' }
  },
  expertises: {
    fr: { t: 'Création d’applications web, SaaS et systèmes', d: 'Produits SaaS (Products), applications web sur mesure (Studio), automatisation, IA et intégration de systèmes (Systems) : les trois expertises MONARQ.', n: 'Expertises' },
    en: { t: 'Web apps, SaaS and systems engineering', d: 'Three disciplines: SaaS products (Products), custom web application development (Studio) and automation, AI and systems integration (Systems).', n: 'Expertise' }
  },
  'expertise-products': {
    fr: { t: 'Plateformes SaaS et logiciels métier', d: 'MONARQ Products : nous concevons et exploitons nos propres plateformes SaaS, logiciels métier et technologies spécialisées, du besoin réel au produit durable.', n: 'Products' },
    en: { t: 'SaaS platforms and business software', d: 'MONARQ Products: we design and operate our own SaaS platforms, business software and specialised technologies, from real need to lasting product.', n: 'Products' }
  },
  'expertise-studio': {
    fr: { t: 'Développement d’applications web sur mesure', d: 'MONARQ Studio : discovery produit, MVP, UX/UI, développement frontend et backend, API et maintenance pour transformer votre idée en application web fiable.', n: 'Studio' },
    en: { t: 'Custom web application development', d: 'MONARQ Studio: product discovery, MVP, UX/UI, frontend and backend development, APIs and maintenance to turn your idea into a reliable web application.', n: 'Studio' }
  },
  'expertise-systems': {
    fr: { t: 'Automatisation, IA et intégration de systèmes', d: 'MONARQ Systems : automatisation des processus, intelligence artificielle appliquée, API, modernisation et sécurité applicative de votre système d’information.', n: 'Systems' },
    en: { t: 'Automation, AI and systems integration', d: 'MONARQ Systems: process automation, applied artificial intelligence, APIs, modernisation and application security for your information system.', n: 'Systems' }
  },
  services: {
    fr: { t: 'Services : développement, UX/UI, IA, automatisation', d: 'Conseil digital, conception UX/UI, développement de logiciels sur mesure, intelligence artificielle, automatisation et maintenance : les services de MONARQ.', n: 'Services' },
    en: { t: 'Services: development, UX/UI, AI, automation', d: 'Digital consulting, UX/UI design, custom software development, artificial intelligence, automation and maintenance: MONARQ services.', n: 'Services' }
  },
  produits: {
    fr: { t: 'Produits : logiciels et plateformes SaaS', d: 'Ovialys (gestion de salon de coiffure), Booking Land (réservation en ligne), HIVE (collaboration) et ARS-1 : découvrez les produits numériques MONARQ.', n: 'Produits' },
    en: { t: 'Products: software and SaaS platforms', d: 'Ovialys (hair salon management), Booking Land (online booking), HIVE (collaboration) and ARS-1: discover MONARQ’s digital products.', n: 'Products' }
  },
  'product-ovialys': {
    fr: { t: 'Ovialys : logiciel de gestion de salon de coiffure', d: 'Ovialys réunit agenda, clients, équipe et activité des salons de coiffure sur une plateforme SaaS pensée pour gérer un ou plusieurs salons.', n: 'Ovialys' },
    en: { t: 'Ovialys: hair salon management software', d: 'Ovialys brings schedule, clients, team and activity of hair salons together on a SaaS platform built to run one or several salons.', n: 'Ovialys' }
  },
  'product-ars-1': {
    fr: { t: 'ARS-1 : technologie spécialisée MONARQ', d: 'ARS-1 est une technologie spécialisée conçue par MONARQ pour des besoins avancés, là où les solutions standard montrent leurs limites.', n: 'ARS-1' },
    en: { t: 'ARS-1: specialised technology by MONARQ', d: 'ARS-1 is a specialised technology designed by MONARQ for advanced needs, where standard solutions reach their limits.', n: 'ARS-1' }
  },
  'product-booking-land': {
    fr: { t: 'Booking Land : logiciel de réservation en ligne', d: 'Booking Land est une solution de réservation en ligne simple pour le client et claire pour l’équipe : créneaux fiables, sans double réservation.', n: 'Booking Land' },
    en: { t: 'Booking Land: online booking software', d: 'Booking Land is an online booking solution that is simple for customers and clear for teams: reliable slots, no double bookings.', n: 'Booking Land' }
  },
  'product-hive': {
    fr: { t: 'HIVE : plateforme de collaboration d’équipe', d: 'HIVE réunit tâches, échanges et opérations dans un même espace de travail collaboratif pour garder les équipes alignées.', n: 'HIVE' },
    en: { t: 'HIVE: team collaboration platform', d: 'HIVE brings tasks, conversations and operations into one collaborative workspace to keep teams aligned.', n: 'HIVE' }
  },
  about: {
    fr: { t: 'À propos : entreprise technologique indépendante', d: 'Entreprise technologique indépendante, MONARQ conçoit ses propres produits SaaS et accompagne les organisations dans leur transformation numérique.', n: 'À propos' },
    en: { t: 'About: an independent technology company', d: 'MONARQ is an independent technology company: it builds its own SaaS products and helps organisations with their digital transformation.', n: 'About' }
  },
  contact: {
    fr: { t: 'Contact : projet de logiciel ou d’application', d: 'Contactez MONARQ pour votre projet de développement logiciel, d’application web ou de plateforme SaaS. Nous répondons dans les meilleurs délais.', n: 'Contact' },
    en: { t: 'Contact: software or application project', d: 'Contact MONARQ about your software development, web application or SaaS platform project. We reply as soon as possible.', n: 'Contact' }
  },
  quote: {
    fr: { t: 'Devis pour un développement logiciel sur mesure', d: 'Demandez un devis pour votre application web, plateforme SaaS, automatisation ou intégration d’IA. Budget indicatif facultatif.', n: 'Demander un devis' },
    en: { t: 'Quote for custom software development', d: 'Request a quote for your web application, SaaS platform, automation or AI integration. Indicative budget is optional; the answer fits your need.', n: 'Request a quote' }
  },
  project: {
    fr: { t: 'Démarrer votre projet de développement logiciel', d: 'Présentez votre idée d’application, de SaaS ou de modernisation de système en 4 étapes courtes : MONARQ vous recontacte pour définir le bon point de départ.', n: 'Démarrer un projet' },
    en: { t: 'Start your software development project', d: 'Present your application, SaaS or system modernisation idea in 4 short steps: MONARQ gets back to you to define the right starting point.', n: 'Start a project' }
  },
  consultation: {
    fr: { t: 'Consultation de 30 minutes pour votre projet', d: 'Réservez une consultation de 30 minutes avec MONARQ : analyse de votre besoin, conseil technique (web, SaaS, IA, automatisation) et prochaines étapes.', n: 'Consultation' },
    en: { t: '30-minute consultation for your project', d: 'Book a 30-minute consultation with MONARQ: needs analysis, technical advice (web, SaaS, AI, automation) and next steps.', n: 'Consultation' }
  },
  faq: {
    fr: { t: 'FAQ : développement logiciel et SaaS sur mesure', d: 'Réponses aux questions fréquentes : MVP, devis, modernisation de systèmes existants, maintenance et démarrage d’un projet avec MONARQ.', n: 'FAQ' },
    en: { t: 'FAQ: custom software and SaaS development', d: 'Answers to frequent questions: MVP, quotes, modernising existing systems, maintenance and starting a project with MONARQ.', n: 'FAQ' }
  },
  legal: {
    fr: { t: 'Mentions légales', d: 'Informations légales du site MONARQ : éditeur (MONARQ Inc., société en cours d’immatriculation au Cameroun), hébergement et propriété intellectuelle.', n: 'Mentions légales' },
    en: { t: 'Legal notice', d: 'Legal information about the MONARQ website: publisher (MONARQ Inc., a company being registered in Cameroon), hosting and intellectual property.', n: 'Legal notice' }
  },
  privacy: {
    fr: { t: 'Politique de confidentialité', d: 'Comment MONARQ collecte, utilise et protège les données transmises via son site : formulaires, cookies, durées de conservation et vos droits.', n: 'Confidentialité' },
    en: { t: 'Privacy policy', d: 'How MONARQ collects, uses and protects data sent through its website: forms, cookies, retention periods and your rights.', n: 'Privacy' }
  },
  terms: {
    fr: { t: 'Conditions d’utilisation', d: 'Conditions générales d’utilisation du site MONARQ : accès, usage conforme, formulaires, propriété intellectuelle, responsabilité et droit applicable.', n: 'Conditions d’utilisation' },
    en: { t: 'Terms of use', d: 'General terms of use of the MONARQ website: access, proper use, forms, intellectual property, liability and governing law.', n: 'Terms of use' }
  }
}

/** Page parente (fil d'Ariane) : clé → { clé du parent, chemin du parent } */
export const SEO_PARENT: Record<string, { key: string; path: string }> = {
  'expertise-products': { key: 'expertises', path: '/expertises' },
  'expertise-studio': { key: 'expertises', path: '/expertises' },
  'expertise-systems': { key: 'expertises', path: '/expertises' },
  'product-ovialys': { key: 'produits', path: '/produits' },
  'product-ars-1': { key: 'produits', path: '/produits' },
  'product-booking-land': { key: 'produits', path: '/produits' },
  'product-hive': { key: 'produits', path: '/produits' }
}
