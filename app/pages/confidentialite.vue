<script setup lang="ts">
/**
 * Politique de confidentialité — FR/EN.
 * Rédigée pour le site tel qu'il est aujourd'hui (aucun outil de mesure actif, formulaires sans compte visiteur)
 * avec les clauses prêtes pour les outils prévus. Durées de conservation = propositions à valider.
 */
const c = useCopy({
  fr: {
    eyebrow: 'Informations légales', title: 'Politique de confidentialité.',
    intro: 'MONARQ respecte votre vie privée. Cette page explique quelles données nous collectons via {domain}, pourquoi, et comment exercer vos droits.', updated: 'Dernière mise à jour : 19 décembre 2026',
    sections: [
      { h: 'Qui est responsable de vos données ?', p: ['Le responsable du traitement est {legal}, société en cours de création au Cameroun, dont le siège est situé à {address}. Contact : {email}.'] },
      { h: 'Quelles données collectons-nous ?', p: ['Le site ne propose pas de compte visiteur. Nous collectons uniquement ce que vous nous transmettez volontairement et quelques données techniques :'], l: ['Formulaires de contact, de projet, de devis et de consultation : nom, adresse e-mail, téléphone et entreprise (si renseignés), description de votre besoin, budget et délai indicatifs, créneau souhaité.', 'Données techniques de connexion (adresse IP, type de navigateur, pages demandées) traitées par notre hébergeur pour assurer la sécurité et le bon fonctionnement du site.', 'Merci de ne pas nous transmettre de données sensibles (santé, opinions, etc.) dans les formulaires.'] },
      { h: 'Pourquoi les utilisons-nous ?', p: ['Nous utilisons ces données uniquement pour :'], l: ['répondre à votre demande et préparer une proposition (mesures précontractuelles et, selon le cas, votre consentement) ;', 'organiser une consultation à votre demande ;', 'assurer la sécurité du site et prévenir les abus, comme le spam (intérêt légitime) ;', 'mesurer l’audience et améliorer le site, uniquement si vous l’acceptez (consentement).'] },
      { h: 'Cookies et traceurs', p: ['Ces cookies sont strictement nécessaires et ne demandent pas de consentement :'], l: ['monarq-theme : mémorise votre choix de thème clair ou sombre (12 mois) ;', 'monarq-consent : mémorise votre choix concernant les cookies (6 mois).', 'Mesure d’audience : aucun outil n’est actif à ce jour. Nous prévoyons d’utiliser Vercel Speed Insights et Vercel Analytics (mesures de performance et de fréquentation agrégées) ainsi que Google Analytics. Les outils qui déposent des cookies de mesure ne seront chargés qu’après votre accord, que vous pouvez modifier à tout moment via « Gérer les cookies » en bas de page.'] },
      { h: 'Qui reçoit vos données ?', p: ['Vos données sont accessibles à l’équipe MONARQ. Nous faisons appel à des prestataires techniques : {host} (hébergement du site) et un fournisseur de messagerie électronique (réception de vos demandes) et Cloudflare (contrôle anti-robot Turnstile, chargé uniquement sur les pages de formulaire). Nous ne vendons jamais vos données.'] },
      { h: 'Transferts hors du Cameroun', p: ['Nos prestataires peuvent traiter des données en dehors du Cameroun (notamment aux États-Unis). Ces transferts sont encadrés par les engagements contractuels de ces prestataires et par les exigences de la réglementation applicable.'] },
      { h: 'Combien de temps les conservons-nous ?', l: ['Demandes de contact, de projet, de devis et de consultation : au maximum 24 mois après le dernier échange, sauf si une relation contractuelle justifie une conservation plus longue.', 'Cookies : durées indiquées ci-dessus.', 'Journaux techniques : durée définie par notre hébergeur, limitée à ce qui est nécessaire à la sécurité.'] },
      { h: 'Comment protégeons-nous vos données ?', p: ['Nous appliquons des mesures raisonnables : connexion chiffrée (HTTPS), accès restreint, limitation des données collectées et protection anti-spam des formulaires. Aucune méthode n’étant infaillible, nous ne pouvons garantir une sécurité absolue.'] },
      { h: 'Quels sont vos droits ?', p: ['Conformément à la loi n° 2024/017 du 23 décembre 2024 relative à la protection des données à caractère personnel au Cameroun, vous disposez des droits suivants :'], l: ['accès à vos données et rectification ;', 'effacement, limitation du traitement et opposition ;', 'retrait de votre consentement à tout moment ;', 'portabilité, lorsque la réglementation la prévoit.', 'Pour les exercer, écrivez-nous à {email}. Vous pouvez aussi saisir l’Autorité de protection des données à caractère personnel du Cameroun. Si vous résidez dans l’Union européenne, le RGPD vous reconnaît des droits équivalents et le droit d’introduire une réclamation auprès de votre autorité nationale.'] },
      { h: 'Enfants', p: ['Le site ne s’adresse pas aux enfants et nous ne collectons pas sciemment leurs données.'] },
      { h: 'Modifications', p: ['Cette politique peut évoluer, notamment lors de l’ajout d’outils de mesure. La date de mise à jour figure en haut de page.'] },
      { h: 'Contact', p: ['Pour toute question sur vos données personnelles :'] }
    ]
  },
  en: {
    eyebrow: 'Legal information', title: 'Privacy policy.',
    intro: 'MONARQ respects your privacy. This page explains what data we collect through {domain}, why, and how to exercise your rights.', updated: 'Last updated: 19 December 2026',
    sections: [
      { h: 'Who is responsible for your data?', p: ['The data controller is {legal}, a company being incorporated in Cameroon, with its registered office at {address}. Contact: {email}.'] },
      { h: 'What data do we collect?', p: ['The website has no visitor accounts. We only collect what you send us voluntarily, plus some technical data:'], l: ['Contact, project, quote and consultation forms: name, email address, phone and company (if provided), description of your need, indicative budget and timeline, preferred time slot.', 'Technical connection data (IP address, browser type, pages requested) processed by our host to keep the site secure and working.', 'Please do not send us sensitive data (health, opinions, etc.) in the forms.'] },
      { h: 'Why do we use it?', p: ['We use this data only to:'], l: ['answer your request and prepare a proposal (pre-contractual steps and, where relevant, your consent);', 'organise a consultation at your request;', 'keep the site secure and prevent abuse such as spam (legitimate interest);', 'measure audience and improve the site, only if you accept (consent).'] },
      { h: 'Cookies and trackers', p: ['These cookies are strictly necessary and do not require consent:'], l: ['monarq-theme: remembers your light or dark theme choice (12 months);', 'monarq-consent: remembers your cookie choice (6 months).', 'Audience measurement: no tool is active at this time. We plan to use Vercel Speed Insights and Vercel Analytics (aggregated performance and traffic measurements) as well as Google Analytics. Tools that set measurement cookies will only load after your consent, which you can change at any time through “Manage cookies” at the bottom of the page.'] },
      { h: 'Who receives your data?', p: ['Your data is accessible to the MONARQ team. We use technical providers: {host} (website hosting) an email service provider (receiving your requests) and Cloudflare (Turnstile anti-bot check, loaded only on form pages). We never sell your data.'] },
      { h: 'Transfers outside Cameroon', p: ['Our providers may process data outside Cameroon (notably in the United States). These transfers are covered by the contractual commitments of these providers and by the requirements of applicable regulations.'] },
      { h: 'How long do we keep it?', l: ['Contact, project, quote and consultation requests: at most 24 months after the last exchange, unless a contractual relationship justifies longer retention.', 'Cookies: durations listed above.', 'Technical logs: duration set by our host, limited to what is necessary for security.'] },
      { h: 'How do we protect your data?', p: ['We apply reasonable measures: encrypted connection (HTTPS), restricted access, limited data collection and anti-spam protection on forms. As no method is infallible, we cannot guarantee absolute security.'] },
      { h: 'What are your rights?', p: ['In accordance with Law No. 2024/017 of 23 December 2024 on personal data protection in Cameroon, you have the following rights:'], l: ['access to your data and rectification;', 'erasure, restriction of processing and objection;', 'withdrawal of your consent at any time;', 'portability, where regulations provide for it.', 'To exercise them, write to us at {email}. You may also contact Cameroon’s personal data protection authority. If you live in the European Union, the GDPR grants you equivalent rights and the right to lodge a complaint with your national authority.'] },
      { h: 'Children', p: ['The website is not aimed at children and we do not knowingly collect their data.'] },
      { h: 'Changes', p: ['This policy may change, in particular when measurement tools are added. The update date is shown at the top of the page.'] },
      { h: 'Contact', p: ['For any question about your personal data:'] }
    ]
  }
})
usePageSeo('privacy')
</script>
<template><LegalDoc :eyebrow="c.eyebrow" :title="c.title" :intro="c.intro" :updated="c.updated" :sections="c.sections" /></template>
