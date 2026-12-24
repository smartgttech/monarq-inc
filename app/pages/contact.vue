<script setup lang="ts">
/** Contact : hero principal + coordonnées + formulaire (bilingue). Envoi via useLead (API leads). */
const { locale } = useSitePreferences()
const c = useCopy({
  fr: {
    eyebrow: 'Contact', title: 'Parlons de votre', accent: 'projet.', lead: 'Un projet, une question, une idée de collaboration : écrivez-nous.', note: 'PARLONS-EN',
    cta: 'Écrire un message', ctaB: 'Réserver une consultation',
    info: 'Informations', infoTitle: 'Dites-nous ce dont vous avez besoin.', quote: 'Demander un devis', consult: 'Réserver une consultation', follow: 'Retrouvez-nous',
    name: 'Nom', namePh: 'Votre nom', email: 'E-mail', emailPh: 'vous@entreprise.com', kind: 'Nature de la demande', kinds: ['Projet', 'Devis', 'Produit', 'Partenariat'],
    message: 'Message', messagePh: 'Expliquez-nous votre besoin', consent: 'J’accepte que MONARQ utilise ces informations pour répondre à ma demande.', more: 'En savoir plus', send: 'Envoyer le message', sending: 'Envoi…',
    okTitle: 'Message envoyé', okText: 'Nous vous répondrons dans les meilleurs délais.'
  },
  en: {
    eyebrow: 'Contact', title: 'Let’s talk about your', accent: 'next challenge.', lead: 'A project, a question, an idea for collaboration: write to us.', note: 'LET’S TALK',
    cta: 'Write a message', ctaB: 'Book a consultation',
    info: 'Information', infoTitle: 'A team ready to understand your need.', quote: 'Request a quote', consult: 'Book a consultation', follow: 'Find us on',
    name: 'Name', namePh: 'Your name', email: 'Email', emailPh: 'you@company.com', kind: 'Type of request', kinds: ['Project', 'Quote', 'Product', 'Partnership'],
    message: 'Message', messagePh: 'Tell us about your need', consent: 'I agree that MONARQ may use this information to answer my request.', more: 'Learn more', send: 'Send message', sending: 'Sending…',
    okTitle: 'Message sent', okText: 'We will get back to you as soon as possible.'
  }
})
usePageSeo('contact')
const abs = useAbsUrl()
useSchema(() => ({ '@context': 'https://schema.org', '@type': 'ContactPage', name: SEO.contact![locale.value].t, url: abs('/contact'), mainEntity: { '@type': 'Organization', name: 'MONARQ', email: site.email, address: { '@type': 'PostalAddress', addressLocality: 'Bekoko', addressRegion: 'Littoral', addressCountry: 'CM' } } }))
const { pending, sent: submitted, error, send } = useLead()
const { token, required: captchaRequired, widget, reset: resetCaptcha } = useCaptcha()
const form = reactive({ name: '', email: '', type: 0, message: '', website: '' })
// On envoie le libellé FR de la nature de demande (cohérent côté backend), quelle que soit la langue affichée
const kindsFr = ['Projet', 'Devis', 'Produit', 'Partenariat']
function submit() { send({ ...form, type: kindsFr[form.type], locale: locale.value, mode: 'contact', turnstileToken: token.value }).finally(resetCaptcha) }
</script>

<template>
  <div>
    <PageHero :eyebrow="c.eyebrow" :title="c.title" :accent="c.accent" :description="c.lead" object="orb" :note="c.note"
      :ctas="[{ to: '#formulaire', label: c.cta }, { to: '/consultation', label: c.ctaB, variant: 'ghost' }]" />
    <section id="formulaire" class="section section-light"><div class="container contact-grid">
      <aside v-reveal><p class="eyebrow">{{ c.info }}</p><h2>{{ c.infoTitle }}</h2><a :href="`mailto:${site.email}`">{{ site.email }}</a>
        <div class="contact-links"><AppLink to="/demander-un-projet?type=devis">{{ c.quote }}</AppLink><AppLink to="/consultation">{{ c.consult }}</AppLink><a v-for="s in site.socials" :key="s.url" :href="s.url" target="_blank" rel="noopener noreferrer">{{ s.name }}</a></div></aside>
      <form v-if="!submitted" class="contact-form" v-reveal="1" @submit.prevent="submit">
        <label>{{ c.name }}<input v-model="form.name" required :placeholder="c.namePh" autocomplete="name"></label>
        <label>{{ c.email }}<input v-model="form.email" type="email" required :placeholder="c.emailPh" autocomplete="email"></label>
        <label>{{ c.kind }}<select v-model="form.type"><option v-for="(k, i) in c.kinds" :key="k" :value="i">{{ k }}</option></select></label>
        <label>{{ c.message }}<textarea v-model="form.message" required rows="6" :placeholder="c.messagePh" /></label>
        <label class="consent"><input type="checkbox" required><span>{{ c.consent }} <AppLink to="/confidentialite">{{ c.more }}</AppLink></span></label>
        <input v-model="form.website" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="trap">
        <TurnstileWidget ref="widget" v-model="token" />
        <p v-if="error" role="alert" class="form-error">{{ error }}</p>
        <button class="button button-dark" type="submit" :disabled="pending || (captchaRequired && !token)">{{ pending ? c.sending : c.send }}</button>
      </form>
      <div v-else class="form-success" role="status" v-reveal><span>✓</span><h2>{{ c.okTitle }}</h2><p>{{ c.okText }}</p></div>
    </div></section>
  </div>
</template>
