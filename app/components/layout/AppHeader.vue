<script setup lang="ts">
const route = useRoute()
const menuOpen = ref(false)
const expertisesOpen = ref(false)
const header = ref<HTMLElement | null>(null)

const expertiseLinks = [
  { to: '/expertises/products', title: 'MONARQ Products', description: 'Des produits numériques pensés pour durer.', number: '01' },
  { to: '/expertises/studio', title: 'MONARQ Studio', description: 'De l’idée au produit prêt à grandir.', number: '02' },
  { to: '/expertises/systems', title: 'MONARQ Systems', description: 'Des systèmes plus intelligents et connectés.', number: '03' }
]

watch(() => route.fullPath, () => {
  menuOpen.value = false
  expertisesOpen.value = false
})

watch(menuOpen, (open) => {
  if (import.meta.client) document.body.classList.toggle('menu-open', open)
})

onBeforeUnmount(() => {
  if (import.meta.client) document.body.classList.remove('menu-open')
})

function closeMenu() {
  menuOpen.value = false
  expertisesOpen.value = false
}

function handleDropdownFocusOut(event: FocusEvent) {
  const container = event.currentTarget as HTMLElement | null
  const nextTarget = event.relatedTarget as Node | null
  if (!container?.contains(nextTarget)) expertisesOpen.value = false
}
</script>

<template>
  <header ref="header" class="header" @keydown.esc="closeMenu">
    <div class="container nav-wrap">
      <NuxtLink to="/" class="brand" aria-label="MONARQ — Accueil" @click="closeMenu">
        <img class="brand-symbol" src="/brand/monarq-butterfly.svg" alt="" width="34" height="30" fetchpriority="high">
        <span>MONARQ</span>
      </NuxtLink>

      <nav class="desktop-nav" aria-label="Navigation principale">
        <NuxtLink to="/" class="nav-link" exact-active-class="is-active">Accueil</NuxtLink>
        <div class="dropdown" @mouseenter="expertisesOpen = true" @mouseleave="expertisesOpen = false" @focusin="expertisesOpen = true" @focusout="handleDropdownFocusOut">
          <div class="expertise-nav-control">
            <NuxtLink to="/expertises" class="nav-link" :class="{ 'is-active': route.path.startsWith('/expertises') }">Expertises</NuxtLink>
            <button class="dropdown-toggle" type="button" :aria-expanded="expertisesOpen" aria-label="Afficher les expertises" @click="expertisesOpen = !expertisesOpen">
              <Icon name="mdi:chevron-down" size="17" />
            </button>
          </div>
          <Transition name="menu-pop">
            <div v-if="expertisesOpen" class="dropdown-menu">
              <p class="dropdown-kicker">Nos trois domaines</p>
              <NuxtLink v-for="item in expertiseLinks" :key="item.to" :to="item.to" @click="closeMenu">
                <span class="dropdown-number">{{ item.number }}</span>
                <span class="dropdown-copy"><strong>{{ item.title }}</strong><small>{{ item.description }}</small></span>
                <Icon name="mdi:arrow-top-right" size="16" />
              </NuxtLink>
              <NuxtLink to="/expertises" class="dropdown-all" @click="closeMenu">Explorer toutes nos expertises <Icon name="mdi:arrow-right" size="15" /></NuxtLink>
            </div>
          </Transition>
        </div>
        <NuxtLink to="/services" class="nav-link">Services</NuxtLink>
        <NuxtLink to="/produits" class="nav-link">Produits</NuxtLink>
        <NuxtLink to="/a-propos" class="nav-link">À propos</NuxtLink>
        <NuxtLink to="/contact" class="nav-link">Contact</NuxtLink>
      </nav>

      <div class="nav-actions">
        <ThemeSwitcher />
        <NuxtLink to="/demander-un-projet" class="button header-cta">Parler de votre projet <Icon name="mdi:arrow-top-right" size="16" /></NuxtLink>
        <button class="menu-button" :aria-expanded="menuOpen" :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'" aria-controls="mobile-navigation" @click="menuOpen = !menuOpen">
          <span></span><span></span>
        </button>
      </div>
    </div>

    <Transition name="mobile-panel">
      <div v-if="menuOpen" id="mobile-navigation" class="mobile-menu">
        <nav aria-label="Navigation mobile">
          <NuxtLink to="/" exact-active-class="is-active" @click="closeMenu">Accueil</NuxtLink>
          <NuxtLink to="/expertises" @click="closeMenu">Expertises <Icon name="mdi:arrow-up-right" size="17" /></NuxtLink>
          <NuxtLink v-for="item in expertiseLinks" :key="item.to" :to="item.to" class="sub" @click="closeMenu">{{ item.title }}</NuxtLink>
          <NuxtLink to="/services" @click="closeMenu">Services</NuxtLink>
          <NuxtLink to="/produits" @click="closeMenu">Produits</NuxtLink>
          <NuxtLink to="/a-propos" @click="closeMenu">À propos</NuxtLink>
          <NuxtLink to="/contact" @click="closeMenu">Contact</NuxtLink>
        </nav>
        <NuxtLink to="/demander-un-projet" class="button button-primary" @click="closeMenu">Démarrer un projet <Icon name="mdi:arrow-top-right" size="17" /></NuxtLink>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.header { position: fixed; inset: 0 0 auto; z-index: 100; width: 100%; height: 78px; color: white; background: rgba(33,21,47,.88); border-bottom: 1px solid rgba(255,255,255,.09); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px); transition: background .25s ease, color .25s ease, border-color .25s ease; }
.nav-wrap { height: 100%; display: flex; align-items: center; gap: 28px; }
.brand { display: inline-flex; align-items: center; gap: 10px; flex: 0 0 auto; font-size: 16px; font-weight: 800; letter-spacing: .15em; }
.brand-symbol { width: 30px; height: 30px; object-fit: contain; }
.desktop-nav { margin-left: auto; display: flex; align-items: center; gap: clamp(16px, 2vw, 30px); }
.nav-link { display: inline-flex; align-items: center; min-height: 42px; color: rgba(255,255,255,.72); font-size: 12px; font-weight: 650; letter-spacing: .015em; transition: color .2s ease; }
.nav-link:hover, .nav-link.is-active { color: white; }
.dropdown { position: relative; }
.expertise-nav-control { display: flex; align-items: center; gap: 2px; }
.dropdown-toggle { display: grid; place-items: center; width: 28px; height: 32px; border: 0; color: inherit; background: transparent; }
.dropdown-menu { position: absolute; top: calc(100% + 12px); left: -22px; width: 360px; padding: 14px; border: 1px solid rgba(255,255,255,.1); border-radius: 15px; color: white; background: rgba(33,21,47,.98); box-shadow: 0 24px 65px rgba(0,0,0,.3); }
.dropdown-kicker { margin: 3px 8px 10px; color: #b7a9c6; font-size: 9px; font-weight: 750; letter-spacing: .15em; text-transform: uppercase; }
.dropdown-menu > a:not(.dropdown-all) { display: flex; align-items: center; gap: 12px; padding: 12px 9px; border-radius: 9px; }
.dropdown-menu > a:hover { background: rgba(255,255,255,.07); }
.dropdown-number { color: var(--coral); font-size: 10px; }
.dropdown-copy { display: grid; gap: 4px; flex: 1; }
.dropdown-copy strong { font-size: 12px; }
.dropdown-copy small { color: #b7a9c6; font-size: 10px; }
.dropdown-all { display: flex; align-items: center; justify-content: space-between; margin-top: 7px; padding: 12px 9px 3px; border-top: 1px solid rgba(255,255,255,.1); color: #ffd0ca; font-size: 11px; font-weight: 700; }
.nav-actions { display: flex; align-items: center; gap: 14px; }
.header-cta { min-height: 39px; margin: 0; padding: 0 13px; border-radius: 8px; background: var(--coral); color: var(--midnight); font-size: 11px; white-space: nowrap; }
.menu-button { display: none; width: 42px; height: 42px; border: 0; background: transparent; }
.menu-button span { display: block; width: 21px; height: 1.5px; margin: 6px auto; background: currentColor; transition: transform .2s ease; }
.mobile-menu { position: fixed; inset: 78px 0 0; display: flex; flex-direction: column; justify-content: space-between; gap: 24px; overflow-y: auto; padding: 22px 24px 30px; color: white; background: var(--midnight); }
.mobile-menu nav { display: grid; }
.mobile-menu nav a { display: flex; justify-content: space-between; align-items: center; padding: 14px 0; border-bottom: 1px solid rgba(255,255,255,.1); font-family: "Manrope Variable", sans-serif; font-size: 20px; }
.mobile-menu nav a.sub { justify-content: flex-start; padding: 9px 14px; border: 0; color: #c5b8d0; font-size: 13px; }
.mobile-menu .button { width: 100%; }
.menu-pop-enter-active, .menu-pop-leave-active { transition: opacity .16s ease, transform .16s ease; }
.menu-pop-enter-from, .menu-pop-leave-to { opacity: 0; transform: translateY(7px); }
.mobile-panel-enter-active, .mobile-panel-leave-active { transition: opacity .22s ease, transform .22s ease; }
.mobile-panel-enter-from, .mobile-panel-leave-to { opacity: 0; transform: translateY(-8px); }
@media (max-width: 1023px) { .desktop-nav, .header-cta { display: none; } .nav-wrap { gap: 12px; } .nav-actions { margin-left: auto; } .menu-button { display: block; } }
@media (max-width: 420px) { .brand { font-size: 14px; } .brand-symbol { width: 27px; height: 27px; } }
</style>
