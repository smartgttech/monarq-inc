<script setup lang="ts">
const route = useRoute()
const menuOpen = ref(false)
const expertisesOpen = ref(false)

watch(() => route.fullPath, () => {
  menuOpen.value = false
  expertisesOpen.value = false
})

watch(menuOpen, (open) => {
  document.body.classList.toggle('menu-open', open)
})

onBeforeUnmount(() => document.body.classList.remove('menu-open'))
</script>

<template>
  <header class="header" @keydown.esc="menuOpen = false; expertisesOpen = false">
    <div class="container nav-wrap">
      <NuxtLink to="/" class="brand" aria-label="MONARQ - Accueil">
        <span>MONARQ</span><span class="brand-mark" aria-hidden="true"></span>
      </NuxtLink>

      <nav class="desktop-nav" aria-label="Navigation principale">
        <NuxtLink to="/" class="nav-link">Accueil</NuxtLink>
        <div class="dropdown" @mouseenter="expertisesOpen = true" @mouseleave="expertisesOpen = false">
          <button class="nav-link dropdown-trigger" :aria-expanded="expertisesOpen" @click="expertisesOpen = !expertisesOpen">
            Expertises <span aria-hidden="true">⌄</span>
          </button>
          <div v-if="expertisesOpen" class="dropdown-menu">
            <NuxtLink to="/expertises/products"><strong>MONARQ Products</strong><small>Concevoir nos propres produits</small></NuxtLink>
            <NuxtLink to="/expertises/studio"><strong>MONARQ Studio</strong><small>Construire les produits des entreprises</small></NuxtLink>
            <NuxtLink to="/expertises/systems"><strong>MONARQ Systems</strong><small>Transformer les systèmes des entreprises</small></NuxtLink>
          </div>
        </div>
        <NuxtLink to="/produits" class="nav-link">Produits</NuxtLink>
        <NuxtLink to="/a-propos" class="nav-link">À propos</NuxtLink>
        <NuxtLink to="/contact" class="nav-link">Contact</NuxtLink>
      </nav>

      <ThemeSwitcher />
      <NuxtLink to="/demander-un-projet" class="button header-cta">Démarrer un projet</NuxtLink>
      <button class="menu-button" :aria-expanded="menuOpen" aria-label="Ouvrir le menu" @click="menuOpen = !menuOpen">
        <span></span><span></span>
      </button>
    </div>

    <div v-if="menuOpen" class="mobile-menu">
      <nav aria-label="Navigation mobile">
        <NuxtLink to="/">Accueil</NuxtLink>
        <NuxtLink to="/expertises">Expertises</NuxtLink>
        <NuxtLink to="/expertises/products" class="sub">Products</NuxtLink>
        <NuxtLink to="/expertises/studio" class="sub">Studio</NuxtLink>
        <NuxtLink to="/expertises/systems" class="sub">Systems</NuxtLink>
        <NuxtLink to="/produits">Produits</NuxtLink>
        <NuxtLink to="/a-propos">À propos</NuxtLink>
        <NuxtLink to="/contact">Contact</NuxtLink>
      </nav>
      <NuxtLink to="/demander-un-projet" class="button button-primary">Démarrer un projet</NuxtLink>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  top: 0;
  background: rgba(33,21,47,.96);
  z-index: 50;
  width: 100%;
  height: 92px;
  color: white;
  border-bottom: 1px solid rgba(255,255,255,.09);
}
.nav-wrap { height: 100%; display: flex; align-items: center; }
.brand { display: flex; align-items: center; gap: 8px; font-size: 19px; font-weight: 800; letter-spacing: .12em; }
.brand-mark { width: 9px; height: 9px; border: 2px solid var(--coral); transform: rotate(45deg); }
.desktop-nav { margin-left: auto; display: flex; align-items: center; gap: 28px; }
.nav-link { border: 0; background: none; color: rgba(255,255,255,.78); font-size: 14px; font-weight: 600; }
.nav-link:hover, .router-link-active { color: white; }
.dropdown { position: relative; }
.dropdown-trigger { display: flex; align-items: center; gap: 5px; }
.dropdown-menu {
  position: absolute;
  top: 38px;
  left: -24px;
  width: 330px;
  display: grid;
  gap: 4px;
  padding: 10px;
  border: 1px solid rgba(255,255,255,.1);
  border-radius: 16px;
  background: rgba(33,21,47,.98);
  box-shadow: 0 20px 50px rgba(0,0,0,.28);
}
.dropdown-menu a { display: grid; gap: 4px; padding: 12px; border-radius: 10px; }
.dropdown-menu a:hover { background: rgba(255,255,255,.07); }
.dropdown-menu strong { font-size: 14px; }
.dropdown-menu small { color: var(--muted); }
.header-cta { min-height: 44px; margin-left: 28px; padding: 0 16px; background: var(--coral); color: var(--midnight); font-size: 13px; }
.menu-button { display: none; width: 44px; height: 44px; border: 0; background: transparent; }
.menu-button span { display: block; width: 22px; height: 2px; margin: 5px auto; background: white; }
.mobile-menu { display: none; }
@media (max-width: 1023px) {
  .desktop-nav, .header-cta { display: none; }
  .menu-button { display: block; }
  .mobile-menu {
    position: fixed;
    inset: 92px 0 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 28px 24px 32px;
    background: var(--midnight);
  }
  .mobile-menu nav { display: grid; }
  .mobile-menu nav a { padding: 18px 0; border-bottom: 1px solid rgba(255,255,255,.1); font-family: "Manrope Variable", sans-serif; font-size: 28px; }
}
.mobile-menu { overflow-y: auto; gap: 24px; }
.mobile-menu nav a.sub { padding: 10px 16px; font-size: 18px; }
</style>
