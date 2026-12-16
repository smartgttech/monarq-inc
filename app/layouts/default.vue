<template>
  <div class="site-shell">
    <a href="#contenu" class="skip">Aller au contenu</a>
    <AppHeader />
    <main id="contenu">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
