/**
 * Textes de la section finale (juste avant le pied de page), adaptés à la page où elle s'affiche.
 * Idée de conversion : chaque visiteur a un niveau de décision différent.
 * On lui propose donc 3 façons de commencer, et on met en avant celle qui correspond à la page :
 *  - project : « je décris mon besoin »  (visiteur prêt)
 *  - quote   : « je veux un ordre de prix » (visiteur qui compare)
 *  - call    : « je veux d'abord en parler » (visiteur qui hésite)
 * `need` pré-remplit le type de besoin du formulaire (voir ProjectRequestForm : 1 = application, 3 = automatisation).
 */
export type CtaPath = 'project' | 'quote' | 'call'
export interface CtaContext { title: string; accent: string; lead: string; best: CtaPath; need?: number }

const research = {
  fr: { title: 'Ce projet de recherche', accent: 'vous intéresse ?', lead: 'Chercheur, entreprise ou simplement curieux : échangeons sur ce que nous testons et sur ce que cela pourrait devenir.', best: 'call' as CtaPath },
  en: { title: 'Does this research project', accent: 'interest you?', lead: 'Researcher, company or simply curious: let’s talk about what we are testing and what it could become.', best: 'call' as CtaPath }
}
const product = (name: string, fr: string, en: string) => ({
  fr: { title: name, accent: 'vous intéresse ?', lead: fr, best: 'call' as CtaPath },
  en: { title: name, accent: 'interests you?', lead: en, best: 'call' as CtaPath }
})

// Clés : « home », « expertises », les 3 slugs d'expertise, puis les slugs de produit.
export const ctaCopy: Record<string, Record<'fr' | 'en', CtaContext>> = {
  home: {
    fr: { title: 'Construisons', accent: 'ce qui compte pour vous.', lead: 'Expliquez-nous votre idée ou votre problème. Nous vous disons ce qui est possible et par où commencer.', best: 'project' },
    en: { title: 'Let’s build', accent: 'what matters to you.', lead: 'Tell us about your idea or your problem. We will tell you what is possible and where to start.', best: 'project' }
  },
  expertises: {
    fr: { title: 'Pas sûr de', accent: 'par où commencer ?', lead: 'Products, Studio ou Systems : décrivez votre situation en quelques mots, nous vous orientons vers la bonne solution.', best: 'call' },
    en: { title: 'Not sure', accent: 'where to start?', lead: 'Products, Studio or Systems: describe your situation in a few words and we will point you to the right solution.', best: 'call' }
  },
  products: {
    fr: { title: 'Une idée de', accent: 'produit ou de partenariat ?', lead: 'Nous créons nos propres logiciels et nous sommes ouverts aux bonnes idées et aux collaborations.', best: 'project' },
    en: { title: 'A product idea', accent: 'or a partnership?', lead: 'We build our own software and we are open to good ideas and collaborations.', best: 'project' }
  },
  studio: {
    fr: { title: 'Prêt à créer', accent: 'votre application ?', lead: 'Dites-nous ce qu’elle doit faire. Nous vous aidons à définir la première version et à en estimer le coût.', best: 'quote', need: 1 },
    en: { title: 'Ready to build', accent: 'your application?', lead: 'Tell us what it should do. We help you define the first version and estimate its cost.', best: 'quote', need: 1 }
  },
  systems: {
    fr: { title: 'Des tâches répétées,', accent: 'des outils qui ne se parlent pas ?', lead: 'Décrivez ce qui vous fait perdre du temps. Nous cherchons ensemble ce qui peut être simplifié ou automatisé.', best: 'call', need: 3 },
    en: { title: 'Repeated tasks,', accent: 'tools that do not talk to each other?', lead: 'Describe what costs you time. Together we look for what can be simplified or automated.', best: 'call', need: 3 }
  },
  ovialys: product('Ovialys', 'Parlez-nous de votre salon et de vos besoins. Nous vous expliquons où en est le produit et ce qu’il fera.', 'Tell us about your salon and your needs. We will explain where the product stands and what it will do.'),
  'booking-land': product('Booking Land', 'Dites-nous quels services vous proposez. Nous voyons si la plateforme correspond à votre activité.', 'Tell us which services you offer. We will see whether the platform fits your business.'),
  hive: product('HIVE', 'Parlez-nous de votre entreprise. Nous vous expliquons où en est le produit et ce qu’il vous apportera.', 'Tell us about your company. We will explain where the product stands and what it will bring you.'),
  'ars-1': research,
  'reserv-ai': research
}

// Libellés communs (FR/EN)
export const ctaLabels = {
  fr: {
    eyebrow: 'Passer à l’action', panel: 'Choisissez votre point de départ', best: 'Conseillé',
    paths: {
      project: ['Présenter mon projet', 'Je décris mon besoin en quatre étapes.'],
      quote: ['Recevoir un devis', 'Je veux un ordre de prix pour mon projet.'],
      call: ['Réserver 30 minutes', 'Je préfère d’abord en parler à quelqu’un.']
    },
    trust: ['Sans engagement', 'Sans jargon', 'Vos informations restent confidentielles'],
    chat: 'Vous préférez écrire ?', whatsapp: 'Discuter sur WhatsApp'
  },
  en: {
    eyebrow: 'Take the next step', panel: 'Choose your starting point', best: 'Suggested',
    paths: {
      project: ['Present my project', 'I describe my need in four steps.'],
      quote: ['Get a quote', 'I want a price range for my project.'],
      call: ['Book 30 minutes', 'I would rather talk to someone first.']
    },
    trust: ['No commitment', 'No jargon', 'Your information stays confidential'],
    chat: 'Prefer to write?', whatsapp: 'Chat on WhatsApp'
  }
} as const
