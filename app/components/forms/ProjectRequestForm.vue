<script setup lang="ts">
const props = defineProps<{ mode: 'projet' | 'devis' }>()
const step = ref(1)
const { pending, sent: submitted, error, send } = useLead()
const form = reactive({
  profile: '',
  need: '',
  description: '',
  features: '',
  budget: '',
  delay: '',
  name: '',
  email: '',
  phone: '',
  company: '',
  website: ''
})
const canContinue = computed(() => {
  if (step.value === 1) return Boolean(form.profile)
  if (step.value === 2) return Boolean(form.need && form.description)
  return Boolean(form.name && form.email)
})
function submit() {
  if (!canContinue.value) return
  if (step.value < 4) step.value++
  else send({ ...form, mode: props.mode })
}
</script>

<template>
  <section class="section section-light">
    <div class="container request-grid">
      <aside v-reveal>
        <p class="eyebrow">Votre demande</p>
        <h2>Quelques informations suffisent pour bien démarrer.</h2>
        <ol><li :class="{active:step===1}"><span>01</span>Votre profil</li><li :class="{active:step===2}"><span>02</span>Votre besoin</li><li :class="{active:step===3}"><span>03</span>Vos coordonnées</li><li :class="{active:step===4}"><span>04</span>Vérification</li></ol>
      </aside>
      <div v-if="submitted" class="form-success" v-reveal><span>✓</span><h2>Demande envoyée</h2><p>Merci pour votre confiance. Notre équipe vous recontactera pour définir les prochaines étapes.</p><NuxtLink to="/" class="button button-dark">Retour à l'accueil</NuxtLink></div>
      <form v-else class="request-form" v-reveal @submit.prevent="submit">
        <template v-if="step===1">
          <h2>Vous êtes ?</h2>
          <div class="choice-grid"><label v-for="profile in ['Entreprise','Organisation','Entrepreneur','Startup','Professionnel indépendant','Particulier']" :key="profile"><input v-model="form.profile" type="radio" :value="profile"><span>{{profile}}</span></label></div>
        </template>
        <template v-if="step===2">
          <h2>Quel est votre besoin ?</h2>
          <label>Type de besoin<select v-model="form.need" required><option value="" disabled>Sélectionnez une option</option><option>Produit numérique</option><option>Application métier</option><option>SaaS</option><option>Automatisation</option><option>Intelligence artificielle</option><option>Modernisation de système</option><option>Conseil et architecture</option></select></label>
          <label>Description du projet<textarea v-model="form.description" required rows="5" placeholder="Contexte, objectifs et problématique"></textarea></label>
          <label>Fonctionnalités attendues<textarea v-model="form.features" rows="4" placeholder="Listez les principales fonctionnalités"></textarea></label>
          <div class="field-row"><label>Budget indicatif<select v-model="form.budget"><option value="">Non défini</option><option>Moins de 5 000 €</option><option>5 000 – 15 000 €</option><option>15 000 – 50 000 €</option><option>Plus de 50 000 €</option></select></label><label>Délai souhaité<select v-model="form.delay"><option value="">Non défini</option><option>Urgent</option><option>1 à 3 mois</option><option>3 à 6 mois</option><option>Plus de 6 mois</option></select></label></div>
        </template>
        <template v-if="step===3">
          <h2>Vos coordonnées</h2>
          <div class="field-row"><label>Nom complet<input v-model="form.name" required></label><label>Entreprise<input v-model="form.company"></label></div>
          <div class="field-row"><label>E-mail professionnel<input v-model="form.email" type="email" required></label><label>Téléphone<input v-model="form.phone" type="tel"></label></div>
          <label class="consent"><input type="checkbox" required><span>J'accepte que MONARQ utilise ces informations pour répondre à ma demande.</span></label>
        </template>
        <template v-if="step===4"><h2>Vérifiez votre demande</h2><dl class="recap"><dt>Profil</dt><dd>{{ form.profile }}</dd><dt>Besoin</dt><dd>{{ form.need }}</dd><dt>Description</dt><dd>{{ form.description }}</dd><dt>Fonctionnalités</dt><dd>{{ form.features || 'Non précisées' }}</dd><dt>Budget</dt><dd>{{ form.budget || 'Non défini' }}</dd><dt>Délai</dt><dd>{{ form.delay || 'Non défini' }}</dd><dt>Contact</dt><dd>{{ form.name }}, {{ form.email }} {{ form.phone }} {{ form.company }}</dd></dl></template><input v-model="form.website" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="trap"><p v-if="error" role="alert" class="form-error">{{ error }}</p><div class="form-actions"><button v-if="step>1" type="button" class="button button-outline-dark" @click="step--">Retour</button><button type="submit" class="button button-dark" :disabled="!canContinue || pending">{{ step < 4 ? 'Continuer' : pending ? 'Envoi…' : 'Envoyer ma demande' }}</button></div>
      </form>
    </div>
  </section>
</template>
