<script setup lang="ts">
/** Consultation : hero sobre, présentation de l'échange de 30 min, proposition de créneau (bilingue). */
const { locale } = useSitePreferences()
const c = useCopy({
  fr: {
    seoTitle: 'Réserver une consultation', seoDesc: 'Réservez une consultation avec MONARQ.',
    eyebrow: 'Consultation', title: '30 minutes pour clarifier votre besoin.', lead: 'Présentez votre contexte. Nous identifierons ensemble les prochaines étapes.',
    aboutTitle: 'À propos de la consultation', aboutText: 'Échange stratégique de 30 minutes pour comprendre votre projet, vos contraintes et les options possibles.', points: ['Analyse du besoin', 'Conseil technique', 'Prochaines étapes'],
    formTitle: 'Proposez un créneau', date: 'Date', time: 'Heure (Cameroun, UTC+1)', name: 'Nom', email: 'E-mail',
    consent: 'J’accepte que MONARQ utilise ces informations pour répondre à ma demande.', more: 'En savoir plus', send: 'Demander ce créneau', sending: 'Envoi…',
    okTitle: 'Demande de créneau envoyée', okText: 'Nous vous confirmerons ce créneau par e-mail.'
  },
  en: {
    seoTitle: 'Book a consultation', seoDesc: 'Book a consultation with MONARQ.',
    eyebrow: 'Consultation', title: '30 minutes to clarify your need.', lead: 'Tell us about your context. Together we will identify the next steps.',
    aboutTitle: 'About the consultation', aboutText: 'A 30-minute strategic conversation to understand your project, your constraints and the possible options.', points: ['Needs analysis', 'Technical advice', 'Next steps'],
    formTitle: 'Suggest a time slot', date: 'Date', time: 'Time (Cameroon, UTC+1)', name: 'Name', email: 'Email',
    consent: 'I agree that MONARQ may use this information to answer my request.', more: 'Learn more', send: 'Request this slot', sending: 'Sending…',
    okTitle: 'Slot request sent', okText: 'We will confirm this slot by email.'
  }
})
useSeoMeta({ title: () => c.value.seoTitle, description: () => c.value.seoDesc })
const form = reactive({ name: '', email: '', date: '', time: '', website: '' })
const { pending, sent, error, send } = useLead()
const today = new Date().toISOString().slice(0, 10)
</script>

<template>
  <div>
    <PageHeroSimple :eyebrow="c.eyebrow" :title="c.title" :description="c.lead" />
    <section class="section section-light"><div class="container booking-grid">
      <aside v-reveal><h2>{{ c.aboutTitle }}</h2><p>{{ c.aboutText }}</p><ul><li v-for="p in c.points" :key="p">{{ p }}</li></ul></aside>
      <form v-if="!sent" class="booking-form" v-reveal="1" @submit.prevent="send({ ...form, locale, mode: 'consultation' })">
        <h2>{{ c.formTitle }}</h2>
        <div class="field-row"><label>{{ c.date }}<input v-model="form.date" type="date" :min="today" required></label><label>{{ c.time }}<input v-model="form.time" type="time" required></label></div>
        <label>{{ c.name }}<input v-model="form.name" autocomplete="name" required></label>
        <label>{{ c.email }}<input v-model="form.email" type="email" autocomplete="email" required></label>
        <label class="consent"><input type="checkbox" required><span>{{ c.consent }} <NuxtLink to="/confidentialite">{{ c.more }}</NuxtLink></span></label>
        <input v-model="form.website" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="trap">
        <p v-if="error" role="alert" class="form-error">{{ error }}</p>
        <button class="button button-dark" type="submit" :disabled="pending">{{ pending ? c.sending : c.send }}</button>
      </form>
      <div v-else class="form-success" role="status" v-reveal><span>✓</span><h2>{{ c.okTitle }}</h2><p>{{ c.okText }}</p></div>
    </div></section>
  </div>
</template>
