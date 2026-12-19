<script setup lang="ts">
/**
 * HomeProducts — section « MONARQ Products » (landing page)
 *
 * Une « carte double » par produit : visuel d'un côté, détails de l'autre, côtés alternés.
 * Un seul produit à la fois : chaque bloc fait ~90vh, la carte (≈65vh) y est centrée.
 *   - ENTRÉE : se joue UNE FOIS quand la carte atteint le « focus » (proche du centre de l'écran) :
 *     glissement depuis la gauche / la droite (alterné) + rotation 3D à 360°, puis détails en cascade.
 *     Elle se ré-arme quand la carte repasse sous l'écran (remontée dans la page).
 *   - SORTIE : suit le scroll (fondu + léger recul pendant que la carte quitte l'écran).
 *
 * Technique : un seul écouteur de scroll (rAF) calcule --l (sortie) et --p (parallaxe) et bascule
 * la classe `is-in` ; l'entrée est une transition CSS déclenchée par cette classe.
 * Cette section n'applique volontairement aucun repli prefers-reduced-motion (choix produit).
 *
 * Contenus produit : textes PROVISOIRES à valider ; logos et maquettes sont temporaires
 * (voir ProductLogo.vue et ProductMockup.vue).
 */
const { locale } = useSitePreferences()

const copy = {
  fr: {
    eyebrow: 'MONARQ Products',
    title: 'Des idées transformées en produits.',
    lead: 'Des produits conçus, développés et exploités par MONARQ pour répondre à des besoins précis.',
    advantage: 'Plus-value',
    status: { Disponible: 'Disponible', 'En développement': 'En développement', 'Bientôt disponible': 'Bientôt disponible' },
    cta: 'Voir tous nos produits',
    ctaNote: 'Une idée de produit ? Parlons-en.',
    open: { visit: 'Visiter la plateforme', discover: 'Découvrir le produit' },
    items: {
      ovialys: {
        domain: 'Gestion de salons de coiffure',
        meta: 'SaaS · Beauté et bien-être',
        text: 'La plateforme qui simplifie le quotidien des salons : agenda, clients, équipe et activité réunis au même endroit.',
        points: [
          ['Un agenda qui s’adapte', 'Rendez-vous, plannings d’équipe et rappels dans une seule vue.'],
          ['Pensé pour plusieurs salons', 'Un compte, plusieurs établissements, des données bien séparées.'],
          ['Une activité lisible', 'Clients, prestations et chiffre d’affaires suivis en un coup d’œil.']
        ]
      },
      'ars-1': {
        domain: 'Technologie spécialisée',
        meta: 'Technologie · Usage avancé',
        text: 'Une technologie spécialisée, conçue autour de besoins avancés là où les solutions standard montrent leurs limites.',
        points: [
          ['Conçue sur mesure', 'Pensée pour des cas exigeants plutôt que pour le grand public.'],
          ['Fiable dans la durée', 'Une architecture robuste, construite pour tenir dans le temps.'],
          ['Prête à évoluer', 'Un socle technique qui accueille de nouvelles capacités.']
        ]
      },
      'booking-land': {
        domain: 'Réservation en ligne',
        meta: 'SaaS · Réservation',
        text: 'Une solution de réservation adaptée aux nouveaux usages : simple pour le client, claire pour l’équipe.',
        points: [
          ['Un parcours simple', 'Le client choisit son créneau et confirme en quelques étapes.'],
          ['Des disponibilités fiables', 'Les créneaux reflètent la réalité, sans double réservation.'],
          ['Adaptée à vos usages', 'Un outil flexible pour différents types d’activités.']
        ]
      },
      hive: {
        domain: 'Collaboration',
        meta: 'Plateforme · Équipes et opérations',
        text: 'Une plateforme collaborative qui connecte les équipes et les opérations autour d’un même espace de travail.',
        points: [
          ['Tout au même endroit', 'Tâches, échanges et informations réunis, sans outils dispersés.'],
          ['Des équipes alignées', 'Chacun sait qui fait quoi, et où en est le travail.'],
          ['Des opérations visibles', 'Un suivi clair de l’avancement, du terrain à la direction.']
        ]
      }
    }
  },
  en: {
    eyebrow: 'MONARQ Products',
    title: 'Ideas turned into products.',
    lead: 'Products designed, built and operated by MONARQ to answer specific needs.',
    advantage: 'Added value',
    status: { Disponible: 'Available', 'En développement': 'In development', 'Bientôt disponible': 'Coming soon' },
    cta: 'See all our products',
    ctaNote: 'Got a product idea? Let’s talk.',
    open: { visit: 'Visit the platform', discover: 'Discover the product' },
    items: {
      ovialys: {
        domain: 'Hair salon management',
        meta: 'SaaS · Beauty and wellness',
        text: 'The platform that simplifies daily life in salons: schedule, clients, team and activity in one place.',
        points: [
          ['A schedule that adapts', 'Appointments, team planning and reminders in a single view.'],
          ['Built for multiple salons', 'One account, several locations, cleanly separated data.'],
          ['Readable activity', 'Clients, services and revenue tracked at a glance.']
        ]
      },
      'ars-1': {
        domain: 'Specialised technology',
        meta: 'Technology · Advanced use',
        text: 'A specialised technology built around advanced needs, where standard solutions reach their limits.',
        points: [
          ['Made to measure', 'Designed for demanding cases rather than the mass market.'],
          ['Reliable over time', 'A robust architecture built to last.'],
          ['Ready to evolve', 'A technical foundation that welcomes new capabilities.']
        ]
      },
      'booking-land': {
        domain: 'Online booking',
        meta: 'SaaS · Booking',
        text: 'A booking solution made for new ways of working: simple for the customer, clear for the team.',
        points: [
          ['A simple journey', 'Customers pick a slot and confirm in a few steps.'],
          ['Reliable availability', 'Slots reflect reality, with no double bookings.'],
          ['Fits your use', 'A flexible tool for different kinds of business.']
        ]
      },
      hive: {
        domain: 'Collaboration',
        meta: 'Platform · Teams and operations',
        text: 'A collaborative platform that connects teams and operations in a single workspace.',
        points: [
          ['Everything in one place', 'Tasks, conversations and information together, no scattered tools.'],
          ['Aligned teams', 'Everyone knows who does what, and where the work stands.'],
          ['Visible operations', 'Clear progress tracking, from the field to leadership.']
        ]
      }
    }
  }
} as const

const c = computed(() => copy[locale.value])

// Fusion données produit (utils/products.ts : slug, statut, URL) + textes traduits
const items = computed(() => products.map((p, i) => {
  const external = p.status === 'Disponible' && !!p.url
  return {
    ...p,
    ...c.value.items[p.slug as keyof typeof c.value.items],
    index: String(i + 1).padStart(2, '0'),
    total: String(products.length).padStart(2, '0'),
    statusLabel: c.value.status[p.status],
    isAvailable: p.status === 'Disponible',
    // Plateforme externe si le produit est disponible et l'URL connue, sinon fiche produit
    external,
    href: external ? p.url! : `/produits/${p.slug}`,
    openLabel: external ? c.value.open.visit : c.value.open.discover,
    dir: i % 2 === 0 ? -1 : 1 // -1 : entre par la gauche · +1 : par la droite
  }
}))
// Teinte du halo derrière chaque maquette
const glow: Record<string, string> = { ovialys: '#a77be0', 'ars-1': '#ff786e', 'booking-land': '#e8b4c8', hive: '#f17b9e' }

/* ───────────── Animation pilotée par le scroll ───────────── */
const root = ref<HTMLElement | null>(null)
const itemRefs = ref<HTMLElement[]>([])
let frame = 0
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))

function update(force = false) {
  frame = 0
  const vh = window.innerHeight
  const section = root.value?.getBoundingClientRect()
  // Hors de la zone utile : rien à recalculer
  if (!force && (!section || section.bottom < -vh * 0.5 || section.top > vh * 1.5)) return
  for (const el of itemRefs.value) {
    if (!el) continue
    const r = el.getBoundingClientRect()
    // d : position du centre du bloc par rapport au centre de l'écran (en hauteurs d'écran)
    const d = (r.top + r.height / 2 - vh / 2) / vh
    el.style.setProperty('--l', clamp((-d - 0.15) / 0.5).toFixed(3)) // sortie 0 → 1 (liée au scroll)
    el.style.setProperty('--p', clamp(d, -1, 1).toFixed(3))           // parallaxe du visuel
    // « armed » : active les états cachés (sans JS, les cartes restent visibles)
    el.classList.add('armed')
    // Focus atteint → l'entrée se joue ; carte repassée sous l'écran → on ré-arme
    if (d < 0.14) el.classList.add('is-in')
    else if (d > 0.5) el.classList.remove('is-in')
  }
}
const onScroll = () => { if (!frame) frame = requestAnimationFrame(() => update()) }

onMounted(() => {
  update(true)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (frame) cancelAnimationFrame(frame)
})
</script>

<template>
  <section id="produits" ref="root" class="pr" aria-labelledby="pr-title">
    <div class="container">
      <header class="pr-head" v-reveal>
        <p class="pr-eyebrow"><span />{{ c.eyebrow }}</p>
        <h2 id="pr-title" class="pr-title">{{ c.title }}</h2>
        <p class="pr-lead">{{ c.lead }}</p>
      </header>
    </div>

    <div class="pr-list">
      <!-- Un bloc de ~90vh par produit : la carte y est centrée et animée selon le scroll -->
      <div v-for="(item, i) in items" :key="item.slug" :ref="(el) => { itemRefs[i] = el as HTMLElement }" class="pr-item" :style="{ '--dir': item.dir }">
        <div class="pr-exit">
        <article class="pr-card" :class="{ 'is-flip': item.dir === 1 }" :aria-label="item.name">
          <!-- Côté visuel -->
          <div class="pr-visual" :style="{ '--acc': glow[item.slug] }">
            <span class="pr-status" :class="{ 'is-on': item.isAvailable }"><i />{{ item.statusLabel }}</span>
            <div class="pr-mock"><ProductMockup :slug="item.slug" /></div>
          </div>

          <!-- Côté détails -->
          <div class="pr-info">
            <p class="pr-line pr-count" style="--k: 0">{{ item.index }} <span>/ {{ item.total }}</span></p>
            <div class="pr-line pr-id" style="--k: 1">
              <ProductLogo :slug="item.slug" :size="52" />
              <div><h3>{{ item.name }}</h3><p>{{ item.domain }}</p></div>
            </div>
            <p class="pr-line pr-text" style="--k: 2">{{ item.text }}</p>
            <div class="pr-line" style="--k: 3">
              <p class="pr-adv">{{ c.advantage }}</p>
              <ul class="pr-points">
                <li v-for="(point, n) in item.points" :key="n"><Icon name="mdi:check" size="14" /><div><b>{{ point[0] }}</b><span>{{ point[1] }}</span></div></li>
              </ul>
            </div>
            <div class="pr-line pr-foot" style="--k: 4">
              <span class="pr-meta">{{ item.meta }}</span>
              <a v-if="item.external" :href="item.href" target="_blank" rel="noopener" class="pr-link">{{ item.openLabel }} <Icon name="mdi:arrow-top-right" size="16" /></a>
              <NuxtLink v-else :to="item.href" class="pr-link">{{ item.openLabel }} <Icon name="mdi:arrow-top-right" size="16" /></NuxtLink>
            </div>
          </div>
        </article>
        </div>
      </div>
    </div>

    <!-- CTA de fin de section -->
    <div class="container pr-cta" v-reveal>
      <NuxtLink to="/produits" class="pr-cta-btn"><span>{{ c.cta }}</span><Icon name="mdi:arrow-right" size="20" /></NuxtLink>
      <NuxtLink to="/demander-un-projet" class="pr-cta-note">{{ c.ctaNote }}</NuxtLink>
    </div>
  </section>
</template>

<style scoped>
/* Section toujours sombre (cahier de conception §2.3), quel que soit le thème */
.pr {
  position: relative; overflow-x: clip; color: #f7f5f9;
  padding: clamp(72px, 9vw, 104px) 0 clamp(72px, 9vw, 110px);
  background: linear-gradient(180deg, #1a1027, #21152f 14%, #21152f 86%, #1b1128);
}
.pr::before { content: ''; position: absolute; top: 18%; left: 50%; width: 80vw; max-width: 1100px; aspect-ratio: 1.4; translate: -50% 0; background: radial-gradient(ellipse, rgba(118,80,168,.22), transparent 68%); pointer-events: none; }

/* En-tête (aligné à gauche, compact) */
.pr-head { position: relative; max-width: 620px; }
.pr-eyebrow { display: flex; align-items: center; gap: 11px; margin: 0 0 16px; color: #ff9a8f; font-size: 10px; font-weight: 650; letter-spacing: .16em; text-transform: uppercase; }
.pr-eyebrow span { width: 24px; height: 1px; background: #ff786e; }
.pr-title { margin: 0; font-family: 'Manrope Variable', sans-serif; font-size: clamp(24px, 2.6vw, 36px); font-weight: 650; line-height: 1.12; letter-spacing: -.045em; }
.pr-lead { margin: 12px 0 0; color: #cdc3d6; font-size: 14px; line-height: 1.65; }

/* Bloc de 90vh par produit. Valeurs par défaut = carte visible (sans JS ou avant hydratation) */
.pr-list { position: relative; }
.pr-item { --l: 0; --p: 0; display: flex; align-items: center; justify-content: center; min-height: 90vh; min-height: 90svh; padding: 4svh 24px; }

/* Enveloppe : gère uniquement la SORTIE (liée au scroll via --l) */
.pr-exit { width: min(1080px, 100%); transform: translate3d(0, calc(var(--l) * -46px), 0) scale(calc(1 - .05 * var(--l))); opacity: calc(1 - var(--l)); will-change: transform, opacity; }

/* Carte double (≈65vh). L'ENTRÉE est une transition déclenchée par .is-in sur le bloc */
.pr-card {
  width: 100%; display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr);
  min-height: min(65svh, 540px); overflow: hidden;
  border: 1px solid rgba(255,255,255,.11); border-radius: 26px;
  background: linear-gradient(180deg, #2a1a40, #1e1330); box-shadow: 0 50px 90px -40px rgba(0,0,0,.7);
  transform: perspective(1600px) translate3d(0, 0, 0) rotateY(0deg) scale(1);
  transition: transform 1.6s cubic-bezier(.16, 1, .3, 1), opacity .7s ease;
}
/* État « avant focus » : hors champ, retourné de 360°, invisible */
.pr-item.armed:not(.is-in) .pr-card { opacity: 0; transform: perspective(1600px) translate3d(calc(var(--dir) * 26vw), 0, 0) rotateY(calc(var(--dir) * 360deg)) scale(.8); }
.pr-card.is-flip .pr-visual { order: 2; }

/* Visuel */
.pr-visual { position: relative; display: grid; place-items: center; padding: clamp(20px, 2.8vw, 36px); overflow: hidden; background: radial-gradient(ellipse at 50% 38%, color-mix(in srgb, var(--acc) 34%, transparent), transparent 66%), linear-gradient(180deg, #25163a, #1a1027); }
.pr-card:not(.is-flip) .pr-visual { border-right: 1px solid rgba(255,255,255,.08); }
.pr-card.is-flip .pr-visual { border-left: 1px solid rgba(255,255,255,.08); }
/* Parallaxe discrète : le visuel glisse légèrement pendant le scroll */
.pr-mock { width: 100%; transform: translate3d(0, calc(var(--p) * -22px), 0); }
.pr-status { position: absolute; top: 18px; left: 18px; z-index: 2; display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border: 1px solid rgba(255,255,255,.16); border-radius: 999px; background: rgba(20,12,32,.6); backdrop-filter: blur(8px); font-size: 11px; font-weight: 650; }
.pr-status i { width: 7px; height: 7px; border-radius: 50%; background: #ff786e; }
.pr-status.is-on i { background: #6ee7b0; box-shadow: 0 0 10px #6ee7b0; }

/* Détails : apparition sobre en cascade, une fois la carte posée */
.pr-info { display: flex; flex-direction: column; justify-content: center; gap: 15px; padding: clamp(22px, 2.8vw, 38px); }
.pr-line { margin: 0; transition: opacity .6s ease calc(.85s + var(--k) * .09s), transform .7s cubic-bezier(.16, 1, .3, 1) calc(.85s + var(--k) * .09s); }
.pr-item.armed:not(.is-in) .pr-line { opacity: 0; transform: translate3d(0, 14px, 0); transition-delay: 0s; }
.pr-count { color: #ff9a8f; font-family: 'Manrope Variable', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .12em; }
.pr-count span { color: rgba(247,245,249,.4); }
.pr-id { display: flex; align-items: center; gap: 14px; }
.pr-id h3 { margin: 0; font-family: 'Manrope Variable', sans-serif; font-size: 28px; font-weight: 700; letter-spacing: -.04em; line-height: 1.1; }
.pr-id p { margin: 4px 0 0; color: #cdc3d6; font-size: 12.5px; }
.pr-text { color: #e4dcec; font-size: 15px; line-height: 1.7; }
.pr-adv { margin: 0 0 10px; color: #ff9a8f; font-size: 10px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; }
.pr-points { display: grid; gap: 11px; margin: 0; padding: 0; list-style: none; }
.pr-points li { display: grid; grid-template-columns: 22px 1fr; gap: 10px; align-items: start; }
.pr-points li :deep(svg) { margin-top: 1px; padding: 4px; box-sizing: content-box; width: 14px; height: 14px; border-radius: 50%; background: rgba(255,120,110,.18); color: #ff9a8f; }
.pr-points b { display: block; font-size: 13.5px; font-weight: 650; }
.pr-points span { display: block; margin-top: 2px; color: #b9aec4; font-size: 12.5px; line-height: 1.55; }
.pr-foot { display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; padding-top: 16px; border-top: 1px solid rgba(255,255,255,.1); }
.pr-meta { color: #a49bae; font-size: 11.5px; }
.pr-link { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 16px; border: 1px solid rgba(255,255,255,.22); border-radius: 10px; color: #f7f5f9; font-size: 13px; font-weight: 700; transition: background .25s ease, border-color .25s ease, gap .25s ease; }
.pr-link:hover { gap: 12px; border-color: #ff786e; background: rgba(255,120,110,.12); }
.pr-link :deep(svg) { color: #ff786e; }

/* CTA final : bouton accentué (dégradé corail, halo qui respire, reflet au survol) */
.pr-cta { position: relative; display: grid; justify-items: center; gap: 18px; margin-top: -8svh; }
.pr-cta-btn { position: relative; isolation: isolate; display: inline-flex; align-items: center; gap: 12px; min-height: 60px; padding: 0 34px; border-radius: 14px; background: linear-gradient(100deg, #ff8f84, #ff6a74 55%, #e8537e); box-shadow: 0 18px 44px -14px rgba(255,106,116,.75), inset 0 1px 0 rgba(255,255,255,.35); color: #21152f; font-family: 'Manrope Variable', sans-serif; font-size: 16px; font-weight: 750; letter-spacing: -.01em; transition: transform .3s cubic-bezier(.16,1,.3,1), box-shadow .3s ease; }
/* Halo qui respire autour du bouton */
.pr-cta-btn::before { content: ''; position: absolute; inset: -6px; z-index: -1; border-radius: 19px; border: 2px solid rgba(255,138,128,.55); animation: pr-halo 2.8s ease-out infinite; }
/* Reflet qui traverse le bouton au survol */
.pr-cta-btn::after { content: ''; position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(110deg, transparent 35%, rgba(255,255,255,.55) 50%, transparent 65%); background-size: 260% 100%; background-position: 130% 0; transition: background-position .8s ease; pointer-events: none; }
.pr-cta-btn:hover { transform: translateY(-3px) scale(1.02); box-shadow: 0 26px 54px -14px rgba(255,106,116,.9), inset 0 1px 0 rgba(255,255,255,.45); }
.pr-cta-btn:hover::after { background-position: -30% 0; }
.pr-cta-btn :deep(svg) { transition: transform .3s ease; }
.pr-cta-btn:hover :deep(svg) { transform: translateX(5px); }
.pr-cta-btn:focus-visible { outline: 3px solid #fff; outline-offset: 5px; }
.pr-cta-note { color: #cdc3d6; font-size: 13px; border-bottom: 1px solid rgba(205,195,214,.4); transition: color .2s ease, border-color .2s ease; }
.pr-cta-note:hover { color: #fff; border-color: #ff786e; }
@keyframes pr-halo { 0% { opacity: .9; transform: scale(.97); } 70%, 100% { opacity: 0; transform: scale(1.14, 1.4); } }

/* Responsive : les deux moitiés s'empilent (visuel au-dessus) */
@media (max-width: 899px) {
  .pr-item { min-height: 0; padding: 7svh 16px; }
  .pr-card { grid-template-columns: 1fr; min-height: 0; }
  .pr-item.armed:not(.is-in) .pr-card { transform: perspective(1200px) translate3d(calc(var(--dir) * 40vw), 0, 0) rotateY(calc(var(--dir) * 360deg)) scale(.85); }
  .pr-card.is-flip .pr-visual { order: 0; }
  .pr-card .pr-visual { border: 0; border-bottom: 1px solid rgba(255,255,255,.08); padding: 22px 18px 18px; }
  .pr-status { top: 12px; left: 12px; }
  .pr-id h3 { font-size: 24px; }
  .pr-link { width: 100%; justify-content: center; }
}
</style>
