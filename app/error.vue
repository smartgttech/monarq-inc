<script setup lang="ts">
const props = defineProps<{ error: { statusCode?: number } }>()
// Une page d'erreur ne doit pas être indexée
useSeoMeta({ title: () => (props.error.statusCode === 404 ? 'Page introuvable' : 'Erreur'), robots: 'noindex, nofollow' })
</script>
<template><main class="page-hero section-dark"><div class="container"><h1 class="display">{{ error.statusCode === 404 ? 'Page introuvable.' : 'Une erreur est survenue.' }}</h1><p><button class="button button-primary" @click="clearError({ redirect: '/' })">Retour à l’accueil</button></p></div></main></template>
