<script setup lang="ts">
const { locale } = useSitePreferences()
</script>
<template>
  <div class="locale-switch" role="group" aria-label="Language / Langue">
    <button type="button" :aria-pressed="locale === 'fr'" @click="locale = 'fr'">FR</button>
    <span aria-hidden="true">/</span>
    <button type="button" :aria-pressed="locale === 'en'" @click="locale = 'en'">EN</button>
  </div>
</template>
<style scoped>
.locale-switch { display:flex; align-items:center; gap:5px; color:inherit; font-size:9px; letter-spacing:.08em; }
.locale-switch button { min-width:23px; min-height:30px; padding:0 2px; border:0; background:none; color:inherit; opacity:.55; font-size:9px; }
.locale-switch button[aria-pressed="true"] { opacity:1; font-weight:800; }
.locale-switch span { opacity:.35; }
</style>
