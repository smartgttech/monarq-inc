<script setup lang="ts">
const route = useRoute()
const { t, locale } = useSitePreferences()
const menuOpen = ref(false)
const expertisesOpen = ref(false)
const header = ref<HTMLElement | null>(null)

// Descriptions du menu Expertises : FR/EN (les noms de marque restent identiques)
const expertiseLinks = computed(() => {
  const fr = locale.value === 'fr'
  return [
    { to: '/expertises/products', title: 'MONARQ Products', description: fr ? 'Nos propres logiciels.' : 'Digital products built to last.', number: '01' },
    { to: '/expertises/studio', title: 'MONARQ Studio', description: fr ? 'Nous créons votre application.' : 'From idea to a product ready to grow.', number: '02' },
    { to: '/expertises/systems', title: 'MONARQ Systems', description: fr ? 'Nous améliorons vos outils actuels.' : 'Smarter, connected systems.', number: '03' }
  ]
})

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
      <AppLink to="/" class="brand" :aria-label="locale === 'fr' ? 'MONARQ — Accueil' : 'MONARQ — Home'" @click="closeMenu">
        <img class="brand-symbol" src="/brand/monarq-butterfly.svg" alt="" width="34" height="30" fetchpriority="high">
        <span>MONARQ</span>
      </AppLink>

      <nav class="desktop-nav"  :aria-label="t.mainNav">
        <AppLink to="/" class="nav-link" exact-active-class="is-active">{{ t.home }}</AppLink>
        <div class="dropdown" @mouseenter="expertisesOpen = true" @mouseleave="expertisesOpen = false" @focusin="expertisesOpen = true" @focusout="handleDropdownFocusOut">
          <div class="expertise-nav-control">
            <AppLink to="/expertises" class="nav-link" :class="{ 'is-active': stripLocale(route.path).startsWith('/expertises') }">{{ t.expertise }}</AppLink>
            <button class="dropdown-toggle" type="button" :aria-expanded="expertisesOpen"  :aria-label="t.dropdownLabel" @click="expertisesOpen = !expertisesOpen">
              <Icon name="mdi:chevron-down" size="17" />
            </button>
          </div>
          <Transition name="menu-pop">
            <!-- v-show (et non v-if) : les liens Products / Studio / Systems restent dans le HTML pour Google -->
            <div v-show="expertisesOpen" class="dropdown-menu">
              <p class="dropdown-kicker">{{ t.domains }}</p>
              <AppLink v-for="item in expertiseLinks" :key="item.to" :to="item.to" @click="closeMenu">
                <span class="dropdown-number">{{ item.number }}</span>
                <span class="dropdown-copy"><strong>{{ item.title }}</strong><small>{{ item.description }}</small></span>
                <Icon name="mdi:arrow-top-right" size="16" />
              </AppLink>
              <AppLink to="/expertises" class="dropdown-all" @click="closeMenu">{{ t.allExpertises }} <Icon name="mdi:arrow-right" size="15" /></AppLink>
            </div>
          </Transition>
        </div>
        <AppLink to="/services" class="nav-link">{{ t.services }}</AppLink>
        <AppLink to="/produits" class="nav-link">{{ t.products }}</AppLink>
        <AppLink to="/a-propos" class="nav-link">{{ t.about }}</AppLink>
        <AppLink to="/contact" class="nav-link">{{ t.contact }}</AppLink>
      </nav>

      <div class="nav-actions">
        <LocaleSwitcher />
        <ThemeSwitcher />
        <AppLink to="/demander-un-projet" class="button header-cta">{{ t.project }} <Icon name="mdi:arrow-top-right" size="16" /></AppLink>
        <button class="menu-button" :aria-expanded="menuOpen" :aria-label="menuOpen ? t.closeMenu : t.openMenu" aria-controls="mobile-navigation" @click="menuOpen = !menuOpen">
          <span></span><span></span>
        </button>
      </div>
    </div>

    <Transition name="mobile-panel">
      <div v-if="menuOpen" id="mobile-navigation" class="mobile-menu">
        <nav  :aria-label="t.mobileNav">
          <AppLink to="/" exact-active-class="is-active" @click="closeMenu">{{ t.home }}</AppLink>
          <AppLink to="/expertises" @click="closeMenu">{{ t.expertise }} <Icon name="mdi:arrow-up-right" size="17" /></AppLink>
          <AppLink v-for="item in expertiseLinks" :key="item.to" :to="item.to" class="sub" @click="closeMenu">{{ item.title }}</AppLink>
          <AppLink to="/services" @click="closeMenu">{{ t.services }}</AppLink>
          <AppLink to="/produits" @click="closeMenu">{{ t.products }}</AppLink>
          <AppLink to="/a-propos" @click="closeMenu">{{ t.about }}</AppLink>
          <AppLink to="/contact" @click="closeMenu">{{ t.contact }}</AppLink>
        </nav>
        <AppLink to="/demander-un-projet" class="button button-primary" @click="closeMenu">{{ t.start }} <Icon name="mdi:arrow-top-right" size="17" /></AppLink>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.header { position: fixed; inset: 0 0 auto; z-index: 100; width: 100%; height: 64px; color: white; background: rgba(33,21,47,.12); border: 0; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); transition: background .25s ease, color .25s ease; }
.nav-wrap { height: 100%; display: flex; align-items: center; gap: 24px; }
.brand { display: inline-flex; align-items: center; gap: 9px; flex: 0 0 auto; font-size: 13px; font-weight: 800; letter-spacing: .17em; }
.brand-symbol { width: 27px; height: 27px; object-fit: contain; }
.desktop-nav { margin-left: auto; display: flex; align-items: center; gap: clamp(14px, 1.7vw, 25px); }
.nav-link { display: inline-flex; align-items: center; min-height: 38px; color: rgba(255,255,255,.76); font-size: 10px; font-weight: 650; letter-spacing: .025em; transition: color .2s ease; }
.nav-link:hover, .nav-link.is-active { color: white; }
.dropdown { position: relative; }
.expertise-nav-control { display: flex; align-items: center; gap: 1px; }
.dropdown-toggle { display: grid; place-items: center; width: 24px; height: 30px; border: 0; color: inherit; background: transparent; }
.dropdown-menu { position: absolute; top: calc(100% + 8px); left: -22px; width: 340px; padding: 13px; border: 1px solid rgba(255,255,255,.12); border-radius: 12px; color: white; background: rgba(33,21,47,.97); box-shadow: 0 24px 65px rgba(0,0,0,.3); }
.dropdown-kicker { margin: 3px 8px 9px; color: #b7a9c6; font-size: 8px; font-weight: 750; letter-spacing: .15em; text-transform: uppercase; }
.dropdown-menu > a:not(.dropdown-all) { display: flex; align-items: center; gap: 12px; padding: 11px 9px; border-radius: 8px; }
.dropdown-menu > a:hover { background: rgba(255,255,255,.07); }
.dropdown-number { color: var(--coral); font-size: 9px; }
.dropdown-copy { display: grid; gap: 3px; flex: 1; }
.dropdown-copy strong { font-size: 11px; }
.dropdown-copy small { color: #b7a9c6; font-size: 9px; }
.dropdown-all { display: flex; align-items: center; justify-content: space-between; margin-top: 6px; padding: 10px 9px 2px; border-top: 1px solid rgba(255,255,255,.1); color: #ffd0ca; font-size: 10px; font-weight: 700; }
.nav-actions { display: flex; align-items: center; gap: 11px; }
.header-cta { min-height: 34px; margin: 0; padding: 0 11px; border-radius: 4px; background: var(--coral); color: var(--midnight); font-size: 9px; white-space: nowrap; }
.menu-button { display: none; width: 38px; height: 38px; border: 0; background: transparent; }
.menu-button span { display: block; width: 19px; height: 1px; margin: 6px auto; background: currentColor; transition: transform .2s ease; }
.mobile-menu { position: fixed; inset: 64px 0 0; display: flex; flex-direction: column; justify-content: space-between; gap: 24px; overflow-y: auto; padding: 18px 24px 26px; color: white; background: var(--midnight); }
.mobile-menu nav { display: grid; }
.mobile-menu nav a { display: flex; justify-content: space-between; align-items: center; padding: 13px 0; border-bottom: 1px solid rgba(255,255,255,.1); font-family: "Manrope Variable", sans-serif; font-size: 16px; }
.mobile-menu nav a.sub { justify-content: flex-start; padding: 8px 14px; border: 0; color: #c5b8d0; font-size: 11px; }
.mobile-menu .button { width: 100%; }
.menu-pop-enter-active, .menu-pop-leave-active { transition: opacity .16s ease, transform .16s ease; }
.menu-pop-enter-from, .menu-pop-leave-to { opacity: 0; transform: translateY(7px); }
.mobile-panel-enter-active, .mobile-panel-leave-active { transition: opacity .22s ease, transform .22s ease; }
.mobile-panel-enter-from, .mobile-panel-leave-to { opacity: 0; transform: translateY(-8px); }
@media (max-width: 1023px) { .desktop-nav, .header-cta { display: none; } .nav-wrap { gap: 12px; } .nav-actions { margin-left: auto; } .menu-button { display: block; } }
@media (max-width: 420px) { .brand { font-size: 12px; } .brand-symbol { width: 25px; height: 25px; } }
</style>
