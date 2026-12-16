<script setup lang="ts">
const theme = useCookie<'dark' | 'light'>('theme', { default: () => 'dark', maxAge: 31536000 })
useHead({ htmlAttrs: { 'data-theme': () => theme.value } })
</script>
<template>
  <button type="button" class="theme" :aria-label="theme === 'dark' ? 'Activer le mode clair' : 'Activer le mode sombre'" @click="theme = theme === 'dark' ? 'light' : 'dark'">
    <Icon :name="theme === 'dark' ? 'mdi:weather-sunny' : 'mdi:weather-night'" size="20" />
  </button>
</template>
<style scoped>.theme { width: 44px; height: 44px; margin-left: 12px; border: 0; background: none; color: inherit; } @media (max-width: 1023px) { .theme { margin-left: auto; } }</style>
