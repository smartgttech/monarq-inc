<script setup lang="ts">
useSeoMeta({ title: 'Réserver une consultation', description: 'Réservez une consultation avec MONARQ.' })
const form = reactive({ name: '', email: '', date: '', time: '', website: '' })
const { pending, sent, error, send } = useLead()
const today = new Date().toISOString().slice(0, 10)
</script>
<template>
  <div>
    <section class="page-hero section-dark"><div class="container" v-reveal><p class="eyebrow">Consultation</p><h1 class="display">30 minutes pour clarifier votre besoin.</h1><p class="lead">Présentez votre contexte. Nous identifierons ensemble les prochaines étapes.</p></div></section>
    <section class="section section-light"><div class="container booking-grid">
      <aside v-reveal><h2>À propos de la consultation</h2><p>Échange stratégique de 30 minutes pour comprendre votre projet, vos contraintes et les options possibles.</p><ul><li>Analyse du besoin</li><li>Conseil technique</li><li>Prochaines étapes</li></ul></aside>
      <form v-if="!sent" class="booking-form" @submit.prevent="send({ ...form, mode: 'consultation' })"><h2>Proposez un créneau</h2><div class="field-row"><label>Date<input v-model="form.date" type="date" :min="today" required></label><label>Heure (Douala, UTC+1)<input v-model="form.time" type="time" required></label></div><label>Nom<input v-model="form.name" autocomplete="name" required></label><label>E-mail<input v-model="form.email" type="email" autocomplete="email" required></label><label class="consent"><input type="checkbox" required><span>J’accepte que MONARQ utilise ces informations pour répondre à ma demande. <NuxtLink to="/confidentialite">En savoir plus</NuxtLink></span></label><input v-model="form.website" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="trap"><p v-if="error" role="alert" class="form-error">{{ error }}</p><button class="button button-dark" type="submit" :disabled="pending">Demander ce créneau</button></form>
      <div v-else class="form-success" role="status" v-reveal><span>✓</span><h2>Demande de créneau envoyée</h2><p>Nous vous confirmerons ce créneau par e-mail.</p></div>
    </div></section>
  </div>
</template>
