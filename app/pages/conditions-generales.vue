<script setup lang="ts">
/** Conditions générales d'utilisation du site — FR/EN. Les contrats de prestation font l'objet de devis/accords séparés. */
const c = useCopy({
  fr: {
    seoTitle: 'Conditions d’utilisation', seoDesc: 'Conditions générales d’utilisation du site MONARQ.', eyebrow: 'Informations légales', title: 'Conditions d’utilisation.',
    intro: 'Règles d’utilisation du site {domain}. En le consultant, vous les acceptez.', updated: 'Dernière mise à jour : 19 décembre 2026',
    sections: [
      { h: 'Objet', p: ['Ces conditions encadrent l’accès au site de {legal} et son utilisation. Elles ne remplacent pas les devis ou contrats conclus pour des prestations : ceux-ci prévalent pour la prestation concernée.'] },
      { h: 'Accès au site', p: ['Le site est accessible gratuitement à tout visiteur disposant d’un accès à Internet. MONARQ peut le modifier, le suspendre ou l’interrompre à tout moment, notamment pour maintenance.'] },
      { h: 'Utilisation conforme', p: ['Vous vous engagez à utiliser le site de manière licite et, notamment, à ne pas :'], l: ['tenter d’en perturber le fonctionnement ou d’en contourner la sécurité ;', 'envoyer des contenus illicites, trompeurs ou non sollicités via les formulaires ;', 'collecter automatiquement ses contenus de manière abusive.'] },
      { h: 'Formulaires et demandes', p: ['L’envoi d’une demande (projet, devis, consultation, contact) n’engage ni le visiteur ni MONARQ. Un engagement n’existe qu’après acceptation écrite d’un devis ou d’un contrat. Les informations transmises doivent être exactes.'] },
      { h: 'Propriété intellectuelle', p: ['Les contenus du site sont protégés (voir les mentions légales). Aucune licence n’est accordée au visiteur, hormis la consultation du site pour un usage personnel.'] },
      { h: 'Responsabilité', p: ['Le site est fourni « en l’état ». Les informations qu’il contient sont données à titre indicatif et ne constituent pas une offre ferme. MONARQ n’est pas responsable des dommages indirects liés à l’usage du site.'] },
      { h: 'Liens externes', p: ['Les sites tiers vers lesquels le site renvoie relèvent de la responsabilité de leurs éditeurs.'] },
      { h: 'Données personnelles', p: ['Le traitement des données est décrit dans la politique de confidentialité.'] },
      { h: 'Évolution des conditions', p: ['Ces conditions peuvent être modifiées à tout moment ; la version en ligne fait foi.'] },
      { h: 'Droit applicable', p: ['Ces conditions sont régies par le droit camerounais. Tout litige relève des juridictions camerounaises compétentes, sous réserve des règles impératives applicables.'] },
      { h: 'Contact', p: ['Pour toute question :'] }
    ]
  },
  en: {
    seoTitle: 'Terms of use', seoDesc: 'General terms of use of the MONARQ website.', eyebrow: 'Legal information', title: 'Terms of use.',
    intro: 'Rules for using the website {domain}. By browsing it, you accept them.', updated: 'Last updated: 19 December 2026',
    sections: [
      { h: 'Purpose', p: ['These terms govern access to and use of the {legal} website. They do not replace quotes or contracts concluded for services: those prevail for the service concerned.'] },
      { h: 'Access to the website', p: ['The website is free to access for any visitor with an Internet connection. MONARQ may modify, suspend or interrupt it at any time, in particular for maintenance.'] },
      { h: 'Proper use', p: ['You agree to use the website lawfully and, in particular, not to:'], l: ['attempt to disrupt its operation or bypass its security;', 'send unlawful, misleading or unsolicited content through the forms;', 'abusively scrape its content automatically.'] },
      { h: 'Forms and requests', p: ['Sending a request (project, quote, consultation, contact) commits neither the visitor nor MONARQ. A commitment only exists after written acceptance of a quote or contract. The information you provide must be accurate.'] },
      { h: 'Intellectual property', p: ['The website’s content is protected (see the legal notice). No licence is granted to the visitor, other than browsing the website for personal use.'] },
      { h: 'Liability', p: ['The website is provided “as is”. The information it contains is indicative and is not a firm offer. MONARQ is not liable for indirect damages related to the use of the website.'] },
      { h: 'External links', p: ['Third-party websites linked from this site are the responsibility of their publishers.'] },
      { h: 'Personal data', p: ['Data processing is described in the privacy policy.'] },
      { h: 'Changes to these terms', p: ['These terms may be modified at any time; the online version prevails.'] },
      { h: 'Governing law', p: ['These terms are governed by Cameroonian law. Any dispute falls under the competent Cameroonian courts, subject to applicable mandatory rules.'] },
      { h: 'Contact', p: ['For any question:'] }
    ]
  }
})
useSeoMeta({ title: () => c.value.seoTitle, description: () => c.value.seoDesc })
</script>
<template><LegalDoc :eyebrow="c.eyebrow" :title="c.title" :intro="c.intro" :updated="c.updated" :sections="c.sections" /></template>
