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
    fr: { t: 'Sites, applications et logiciels au Cameroun', d: 'MONARQ crée des sites, des applications et des logiciels sur mesure qui simplifient le travail des entreprises et des entrepreneurs au Cameroun.', n: 'Accueil' },
    en: { t: 'Websites, apps and software in Cameroon', d: 'MONARQ builds custom websites, apps and software that make work easier for businesses and entrepreneurs in Cameroon. Tell us about your project.', n: 'Home' }
  },
  expertises: {
    fr: { t: 'Nos expertises : produits, studio et systèmes', d: 'Nos propres logiciels (Products), la création de votre application (Studio) et l’amélioration de vos outils actuels (Systems) : découvrez MONARQ.', n: 'Expertises' },
    en: { t: 'Our expertise: products, studio and systems', d: 'Our own software (Products), building your application (Studio) and improving the tools you already use (Systems): discover how MONARQ helps.', n: 'Expertise' }
  },
  'expertise-products': {
    fr: { t: 'Nos logiciels en ligne (SaaS) et métier', d: 'MONARQ Products : nous créons et gérons nos propres logiciels en ligne pour des métiers précis, à partir de problèmes que les gens vivent vraiment.', n: 'Products' },
    en: { t: 'Our SaaS and business software', d: 'MONARQ Products: we build and run our own online software for specific jobs, starting from problems people really face in their daily work.', n: 'Products' }
  },
  'expertise-studio': {
    fr: { t: 'Création d’application web sur mesure', d: 'MONARQ Studio transforme votre idée en application : conseil, design des écrans, première version (MVP), développement, mise en ligne et suivi.', n: 'Studio' },
    en: { t: 'Custom web application development', d: 'MONARQ Studio turns your idea into an app: advice, screen design, a first version (MVP), development, launch and follow-up after release.', n: 'Studio' }
  },
  'expertise-systems': {
    fr: { t: 'Automatisation, IA et outils connectés', d: 'MONARQ Systems relie vos outils, automatise les tâches répétitives, ajoute l’intelligence artificielle utile et met à jour vos logiciels anciens.', n: 'Systems' },
    en: { t: 'Automation, AI and connected tools', d: 'MONARQ Systems connects your tools, automates repetitive tasks, adds artificial intelligence where useful and updates your older software.', n: 'Systems' }
  },
  services: {
    fr: { t: 'Services : conseil, design, développement, IA', d: 'Conseil numérique, design d’écrans, applications et logiciels sur mesure, intelligence artificielle, automatisation et maintenance par MONARQ.', n: 'Services' },
    en: { t: 'Services: advice, design, development, AI', d: 'Digital advice, screen design, custom apps and software, artificial intelligence, automation and maintenance: see what MONARQ can do for you.', n: 'Services' }
  },
  produits: {
    fr: { t: 'Nos produits : Ovialys, Booking Land, HIVE', d: 'Découvrez les logiciels MONARQ : Ovialys pour les salons de coiffure, Booking Land pour la réservation, HIVE pour le travail en équipe et ARS-1.', n: 'Produits' },
    en: { t: 'Our products: Ovialys, Booking Land, HIVE', d: 'Discover MONARQ software: Ovialys for hair salons, Booking Land for online booking, HIVE for teamwork and ARS-1, our specialised technology.', n: 'Products' }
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
    fr: { t: 'À propos : entreprise technologique', d: 'Qui est MONARQ : une entreprise technologique indépendante qui crée ses propres logiciels et aide les organisations à améliorer leurs outils.', n: 'À propos' },
    en: { t: 'About: an independent tech company', d: 'Who MONARQ is: an independent technology company that builds its own software and helps organisations improve the tools they work with.', n: 'About' }
  },
  contact: {
    fr: { t: 'Contact : parlez-nous de votre projet', d: 'Écrivez à MONARQ par formulaire, e-mail ou WhatsApp pour présenter votre projet de site, d’application ou de logiciel, ou poser une question.', n: 'Contact' },
    en: { t: 'Contact: tell us about your project', d: 'Write to MONARQ by form, email or WhatsApp to present your website, app or software project, ask a question or suggest a partnership.', n: 'Contact' }
  },
  quote: {
    fr: { t: 'Devis pour un développement logiciel sur mesure', d: 'Demandez un devis pour votre application web, plateforme SaaS, automatisation ou intégration d’IA. Budget indicatif facultatif.', n: 'Demander un devis' },
    en: { t: 'Quote for custom software development', d: 'Request a quote for your web application, SaaS platform, automation or AI integration. Indicative budget is optional; the answer fits your need.', n: 'Request a quote' }
  },
  project: {
    fr: { t: 'Démarrer un projet ou demander un devis', d: 'Décrivez votre projet de site, d’application ou de logiciel en quatre étapes courtes. MONARQ vous recontacte pour définir le bon point de départ.', n: 'Démarrer un projet' },
    en: { t: 'Start a project or request a quote', d: 'Describe your website, app or software project in four short steps. MONARQ gets back to you to agree on the right starting point for your needs.', n: 'Start a project' }
  },
  consultation: {
    fr: { t: 'Consultation de 30 minutes', d: 'Proposez un créneau pour un échange de 30 minutes avec MONARQ : votre besoin, nos conseils techniques et les prochaines étapes de votre projet.', n: 'Consultation' },
    en: { t: '30-minute consultation', d: 'Suggest a time for a 30-minute talk with MONARQ: your needs, our technical advice and the next steps for your website, app or software project.', n: 'Consultation' }
  },
  faq: {
    fr: { t: 'Questions fréquentes : devis, délais, suivi', d: 'Première version, devis, outils existants, maintenance, différences entre nos activités : les réponses aux questions posées avant de commencer.', n: 'FAQ' },
    en: { t: 'FAQ: quotes, first version, support', d: 'First version, quotes, existing tools, maintenance and how our activities differ: answers to the questions people ask before starting with us.', n: 'FAQ' }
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
