<script setup lang="ts">
/**
 * ProjectRequestForm — formulaire en 4 étapes (projet / devis), bilingue FR/EN.
 * Les valeurs des listes sont stockées par INDEX et envoyées au backend avec leur libellé FR,
 * pour que les données restent homogènes quelle que soit la langue d'affichage.
 */
// Un seul formulaire : le type vient de l'adresse (?type=devis&besoin=2) et reste modifiable à l'étape 1
const route = useRoute()
const mode = ref<'projet' | 'devis'>(route.query.type === 'devis' ? 'devis' : 'projet')
const askedNeed = Number(route.query.besoin ?? -1)
const { locale } = useSitePreferences()
const step = ref(1)
const { pending, sent: submitted, error, send } = useLead()
const { token, required: captchaRequired, widget, reset: resetCaptcha } = useCaptcha()
const c = useCopy({
  fr: {
    asideEyebrow: 'Votre demande', asideTitle: 'Quelques informations suffisent pour bien démarrer.', steps: ['Votre profil', 'Votre besoin', 'Vos coordonnées', 'Vérification'],
    okTitle: 'Demande envoyée', okText: 'Merci pour votre confiance. Notre équipe vous recontactera pour définir les prochaines étapes.', home: 'Retour à l’accueil',
    q1: 'Vous êtes ?', modeLabel: 'Que souhaitez-vous ?', modes: { projet: 'Présenter un projet', devis: 'Recevoir un devis' }, q2: 'Quel est votre besoin ?', q3: 'Vos coordonnées', q4: 'Vérifiez votre demande',
    needLabel: 'Type de besoin', needPh: 'Sélectionnez une option', descLabel: 'Description du projet', descPh: 'Votre situation, ce que vous voulez obtenir, ce qui vous bloque', featLabel: 'Ce que l’outil doit faire', featPh: 'Listez les principales actions',
    budgetLabel: 'Budget indicatif', delayLabel: 'Délai souhaité', undefinedOpt: 'Non défini',
    nameLabel: 'Nom complet', companyLabel: 'Entreprise', emailLabel: 'E-mail professionnel', phoneLabel: 'Téléphone',
    consent: 'J’accepte que MONARQ utilise ces informations pour répondre à ma demande.', more: 'En savoir plus',
    rProfile: 'Profil', rNeed: 'Besoin', rDesc: 'Description', rFeat: 'Fonctionnalités', rBudget: 'Budget', rDelay: 'Délai', rContact: 'Contact', notGiven: 'Non précisées',
    back: 'Retour', next: 'Continuer', sendBtn: 'Envoyer ma demande', sending: 'Envoi…'
  },
  en: {
    asideEyebrow: 'Your request', asideTitle: 'A few details are enough to get started.', steps: ['Your profile', 'Your need', 'Your details', 'Review'],
    okTitle: 'Request sent', okText: 'Thank you for your trust. Our team will get back to you to define the next steps.', home: 'Back to home',
    q1: 'You are…', modeLabel: 'What would you like?', modes: { projet: 'Present a project', devis: 'Get a quote' }, q2: 'What do you need?', q3: 'Your details', q4: 'Review your request',
    needLabel: 'Type of need', needPh: 'Select an option', descLabel: 'Project description', descPh: 'Context, goals and challenge', featLabel: 'Expected features', featPh: 'List the main features',
    budgetLabel: 'Indicative budget', delayLabel: 'Desired timeline', undefinedOpt: 'Not defined',
    nameLabel: 'Full name', companyLabel: 'Company', emailLabel: 'Work email', phoneLabel: 'Phone',
    consent: 'I agree that MONARQ may use this information to answer my request.', more: 'Learn more',
    rProfile: 'Profile', rNeed: 'Need', rDesc: 'Description', rFeat: 'Features', rBudget: 'Budget', rDelay: 'Timeline', rContact: 'Contact', notGiven: 'Not specified',
    back: 'Back', next: 'Continue', sendBtn: 'Send my request', sending: 'Sending…'
  }
})
// Listes : [FR, EN] — on garde l'index, on envoie le libellé FR
const lists = {
  profile: [['Entreprise', 'Company'], ['Organisation', 'Organisation'], ['Entrepreneur', 'Entrepreneur'], ['Startup', 'Startup'], ['Professionnel indépendant', 'Independent professional'], ['Particulier', 'Individual']],
  need: [['Produit numérique', 'Digital product'], ['Application métier', 'Business application'], ['SaaS', 'SaaS'], ['Automatisation', 'Automation'], ['Intelligence artificielle', 'Artificial intelligence'], ['Modernisation de système', 'System modernisation'], ['Conseil et architecture', 'Consulting and architecture']],
  budget: [['Moins de 5 000 €', 'Under €5,000'], ['5 000 – 15 000 €', '€5,000 – 15,000'], ['15 000 – 50 000 €', '€15,000 – 50,000'], ['Plus de 50 000 €', 'Over €50,000']],
  delay: [['Urgent', 'Urgent'], ['1 à 3 mois', '1 to 3 months'], ['3 à 6 mois', '3 to 6 months'], ['Plus de 6 mois', 'More than 6 months']]
} as const
const li = computed(() => (locale.value === 'fr' ? 0 : 1))
const label = (k: keyof typeof lists, i: number) => (i < 0 ? '' : lists[k][i]![li.value])
const form = reactive({ profile: -1, need: Number.isInteger(askedNeed) && askedNeed >= 0 && askedNeed < 7 ? askedNeed : -1, description: '', features: '', budget: -1, delay: -1, name: '', email: '', phone: '', company: '', website: '' })
const canContinue = computed(() => {
  if (step.value === 1) return form.profile >= 0
  if (step.value === 2) return form.need >= 0 && Boolean(form.description)
  return Boolean(form.name && form.email)
})
function submit() {
  if (!canContinue.value) return
  if (step.value < 4) { step.value++; return }
  const fr = (k: keyof typeof lists, i: number) => (i < 0 ? '' : lists[k][i]![0])
  send({ ...form, profile: fr('profile', form.profile), need: fr('need', form.need), budget: fr('budget', form.budget), delay: fr('delay', form.delay), locale: locale.value, mode: mode.value, turnstileToken: token.value }).finally(resetCaptcha)
}
</script>

<template>
  <section class="section section-light">
    <div class="container request-grid">
      <aside v-reveal>
        <p class="eyebrow">{{ c.asideEyebrow }}</p>
        <h2>{{ c.asideTitle }}</h2>
        <ol><li v-for="(label, i) in c.steps" :key="label" :class="{ active: step === i + 1 }"><span>{{ String(i + 1).padStart(2, '0') }}</span>{{ label }}</li></ol>
      </aside>
      <div v-if="submitted" class="form-success" role="status" v-reveal><span>✓</span><h2>{{ c.okTitle }}</h2><p>{{ c.okText }}</p><AppLink to="/" class="button button-dark">{{ c.home }}</AppLink></div>
      <form v-else class="request-form" v-reveal="1" @submit.prevent="submit">
        <template v-if="step === 1">
          <fieldset class="mode"><legend>{{ c.modeLabel }}</legend><label v-for="m in (['projet', 'devis'] as const)" :key="m"><input v-model="mode" type="radio" :value="m"> {{ c.modes[m] }}</label></fieldset>
          <h2>{{ c.q1 }}</h2>
          <div class="choice-grid"><label v-for="(p, i) in lists.profile" :key="p[0]"><input v-model="form.profile" type="radio" :value="i"><span>{{ p[li] }}</span></label></div>
        </template>
        <template v-if="step === 2">
          <h2>{{ c.q2 }}</h2>
          <label>{{ c.needLabel }}<select v-model="form.need" required><option :value="-1" disabled>{{ c.needPh }}</option><option v-for="(n, i) in lists.need" :key="n[0]" :value="i">{{ n[li] }}</option></select></label>
          <label>{{ c.descLabel }}<textarea v-model="form.description" required rows="5" :placeholder="c.descPh" /></label>
          <label>{{ c.featLabel }}<textarea v-model="form.features" rows="4" :placeholder="c.featPh" /></label>
          <div class="field-row">
            <label>{{ c.budgetLabel }}<select v-model="form.budget"><option :value="-1">{{ c.undefinedOpt }}</option><option v-for="(b, i) in lists.budget" :key="b[0]" :value="i">{{ b[li] }}</option></select></label>
            <label>{{ c.delayLabel }}<select v-model="form.delay"><option :value="-1">{{ c.undefinedOpt }}</option><option v-for="(d, i) in lists.delay" :key="d[0]" :value="i">{{ d[li] }}</option></select></label>
          </div>
        </template>
        <template v-if="step === 3">
          <h2>{{ c.q3 }}</h2>
          <div class="field-row"><label>{{ c.nameLabel }}<input v-model="form.name" required autocomplete="name"></label><label>{{ c.companyLabel }}<input v-model="form.company" autocomplete="organization"></label></div>
          <div class="field-row"><label>{{ c.emailLabel }}<input v-model="form.email" type="email" required autocomplete="email"></label><label>{{ c.phoneLabel }}<input v-model="form.phone" type="tel" autocomplete="tel"></label></div>
          <label class="consent"><input type="checkbox" required><span>{{ c.consent }} <AppLink to="/confidentialite">{{ c.more }}</AppLink></span></label>
        </template>
        <template v-if="step === 4">
          <h2>{{ c.q4 }}</h2>
          <dl class="recap"><dt>{{ c.rProfile }}</dt><dd>{{ label('profile', form.profile) }}</dd><dt>{{ c.rNeed }}</dt><dd>{{ label('need', form.need) }}</dd><dt>{{ c.rDesc }}</dt><dd>{{ form.description }}</dd><dt>{{ c.rFeat }}</dt><dd>{{ form.features || c.notGiven }}</dd><dt>{{ c.rBudget }}</dt><dd>{{ label('budget', form.budget) || c.undefinedOpt }}</dd><dt>{{ c.rDelay }}</dt><dd>{{ label('delay', form.delay) || c.undefinedOpt }}</dd><dt>{{ c.rContact }}</dt><dd>{{ form.name }}, {{ form.email }} {{ form.phone }} {{ form.company }}</dd></dl>
        </template>
        <input v-model="form.website" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="trap">
        <TurnstileWidget ref="widget" v-model="token" />
        <p v-if="error" role="alert" class="form-error">{{ error }}</p>
        <div class="form-actions"><button v-if="step > 1" type="button" class="button button-outline-dark" @click="step--">{{ c.back }}</button><button type="submit" class="button button-dark" :disabled="!canContinue || pending || (step === 4 && captchaRequired && !token)">{{ step < 4 ? c.next : pending ? c.sending : c.sendBtn }}</button></div>
      </form>
    </div>
  </section>
</template>

<style scoped>
.mode { display: flex; flex-wrap: wrap; gap: 16px; margin: 0 0 24px; padding: 0; border: 0; font-size: 14px; }
.mode legend { margin-bottom: 8px; font-weight: 700; }
.mode label { display: flex; flex-direction: row; align-items: center; gap: 8px; margin: 0; }
.mode input { width: auto; }
.mode label { display: flex; flex-direction: row; align-items: center; gap: 8px; }
</style>
