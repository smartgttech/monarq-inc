<script setup lang="ts">
const theme = useCookie<'dark' | 'light'>('monarq-nav-theme', { default: () => 'dark', maxAge: 31536000, sameSite: 'lax' })
useHead({ htmlAttrs: { 'data-nav-theme': () => theme.value } })
const label = computed(() => theme.value === 'dark' ? 'Passer la navigation en mode clair' : 'Passer la navigation en mode sombre')
</script>

<template>
  <button type="button" class="theme" :aria-label="label" :title="label" @click="theme = theme === 'dark' ? 'light' : 'dark'">
    <Icon :name="theme === 'dark' ? 'mdi:white-balance-sunny' : 'mdi:moon-waning-crescent'" size="18" />
  </button>
</template>

<style scoped>
.theme { display: grid; place-items: center; width: 38px; height: 38px; border: 1px solid rgba(255,255,255,.15); border-radius: 50%; color: inherit; background: transparent; transition: background .2s ease, border-color .2s ease, transform .2s ease; }
.theme:hover { transform: rotate(-12deg); background: rgba(255,255,255,.08); border-color: currentColor; }
</style>
