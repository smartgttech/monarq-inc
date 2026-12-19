<script setup lang="ts">
const c = useCopy({ fr: { skip: 'Aller au contenu' }, en: { skip: 'Skip to content' } })
</script>
<template>
  <div class="site-shell">
    <a href="#contenu" class="skip">{{ c.skip }}</a>
    <AppHeader />
    <main id="contenu">
      <slot />
    </main>
    <AppFooter />
    <CookieBanner />
  </div>
</template>
