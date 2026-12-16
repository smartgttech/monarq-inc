<script setup lang="ts">
defineProps<{ error: { statusCode?: number } }>()
</script>
<template><main class="page-hero section-dark"><div class="container"><h1 class="display">{{ error.statusCode === 404 ? 'Page introuvable.' : 'Une erreur est survenue.' }}</h1><p><button class="button button-primary" @click="clearError({ redirect: '/' })">Retour à l’accueil</button></p></div></main></template>
