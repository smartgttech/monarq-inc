<script setup lang="ts">
const { theme, t } = useSitePreferences()
const label = computed(() => theme.value === 'dark' ? t.value.switchThemeLight : t.value.switchThemeDark)
</script>
<template>
  <button type="button" class="theme" :aria-label="label" :title="label" @click="theme = theme === 'dark' ? 'light' : 'dark'">
    <Icon :name="theme === 'dark' ? 'mdi:white-balance-sunny' : 'mdi:moon-waning-crescent'" size="17" />
  </button>
</template>
<style scoped>
.theme { display:grid; place-items:center; width:34px; height:34px; border:1px solid currentColor; border-radius:50%; color:inherit; background:transparent; opacity:.86; transition:transform .3s ease,background .3s ease; }
.theme:hover { transform:rotate(-18deg); background:rgba(255,255,255,.1); }
</style>
