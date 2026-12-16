<script setup lang="ts">
useSeoMeta({ title: 'Contacter MONARQ', description: 'Contactez MONARQ pour présenter votre projet, poser une question ou discuter d’une collaboration.' })
const { pending, sent: submitted, error, send } = useLead()
const form = reactive({ name:'', email:'', type:'Projet', message:'', website:'' })
function submit(){ send({ ...form, mode: 'contact' }) }
</script>
<template>
  <div>
    <section class="page-hero section-dark"><div class="container" v-reveal><p class="eyebrow">Contact</p><h1 class="display">Parlons de votre prochain défi.</h1></div></section>
    <section class="section section-light"><div class="container contact-grid">
      <aside v-reveal><p class="eyebrow">Informations</p><h2>Une équipe prête à comprendre votre besoin.</h2><a href="mailto:contact@monarq.com">contact@monarq.com</a><div class="contact-links"><NuxtLink to="/demander-un-devis">Demander un devis</NuxtLink><NuxtLink to="/consultation">Réserver une consultation</NuxtLink></div></aside>
      <form v-if="!submitted" class="contact-form" v-reveal @submit.prevent="submit"><label>Nom<input v-model="form.name" required placeholder="Votre nom"></label><label>E-mail<input v-model="form.email" type="email" required placeholder="vous@entreprise.com"></label><label>Nature de la demande<select v-model="form.type"><option>Projet</option><option>Devis</option><option>Produit</option><option>Partenariat</option></select></label><label>Message<textarea v-model="form.message" required rows="6" placeholder="Expliquez-nous votre besoin"></textarea></label><label class="consent"><input type="checkbox" required><span>J’accepte que MONARQ utilise ces informations pour répondre à ma demande. <NuxtLink to="/confidentialite">En savoir plus</NuxtLink></span></label><input v-model="form.website" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="trap"><p v-if="error" role="alert" class="form-error">{{ error }}</p><button class="button button-dark" type="submit" :disabled="pending">Envoyer le message</button></form>
      <div v-else class="form-success" v-reveal><span>✓</span><h2>Message envoyé</h2><p>Nous vous répondrons dans les meilleurs délais.</p></div>
    </div></section>
  </div>
</template>
