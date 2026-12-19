<script setup lang="ts">
/**
 * AppFooter — pied de page bilingue FR/EN.
 * Colonnes de navigation, bloc marque (signature + réseaux), coordonnées, liens légaux,
 * réouverture du choix cookies et retour en haut de page. Reste sombre dans les deux thèmes.
 * Données de contact : utils/site.ts (source unique).
 */
const { locale } = useSitePreferences()
const { open: openCookies } = useConsent()

const c = useCopy({
  fr: {
    tagline: 'Construire ce qui compte.',
    about: 'Une entreprise indépendante qui conçoit ses propres produits et transforme ceux des autres.',
    company: 'Entreprise', aboutLink: 'À propos', contact: 'Contact', faq: 'FAQ', services: 'Services',
    expertises: 'Expertises', products: 'Produits', info: 'Informations',
    legal: 'Mentions légales', privacy: 'Confidentialité', terms: 'Conditions d’utilisation', cookies: 'Gérer les cookies',
    start: 'Démarrer un projet', follow: 'Suivez-nous', top: 'Haut de page', rights: 'Tous droits réservés.',
    nav: 'Navigation du pied de page', brand: 'MONARQ — Accueil'
  },
  en: {
    tagline: 'Build what matters.',
    about: 'An independent company that designs its own products and transforms the ones of others.',
    company: 'Company', aboutLink: 'About', contact: 'Contact', faq: 'FAQ', services: 'Services',
    expertises: 'Expertise', products: 'Products', info: 'Information',
    legal: 'Legal notice', privacy: 'Privacy', terms: 'Terms of use', cookies: 'Manage cookies',
    start: 'Start a project', follow: 'Follow us', top: 'Back to top', rights: 'All rights reserved.',
    nav: 'Footer navigation', brand: 'MONARQ — Home'
  }
})
const year = new Date().getFullYear()
const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <footer class="ft">
    <div class="container">
      <div class="ft-top">
        <div class="ft-brand">
          <NuxtLink to="/" class="brand" :aria-label="c.brand"><img src="/brand/monarq-butterfly.svg" alt="" width="28" height="26" loading="lazy"><span>MONARQ</span></NuxtLink>
          <p class="ft-tag">{{ c.tagline }}</p>
          <p class="ft-about">{{ c.about }}</p>
          <NuxtLink to="/demander-un-projet" class="ft-cta">{{ c.start }} <Icon name="mdi:arrow-top-right" size="16" /></NuxtLink>
        </div>

        <nav class="ft-cols" :aria-label="c.nav">
          <div><h3>{{ c.company }}</h3><NuxtLink to="/a-propos">{{ c.aboutLink }}</NuxtLink><NuxtLink to="/services">{{ c.services }}</NuxtLink><NuxtLink to="/faq">{{ c.faq }}</NuxtLink><NuxtLink to="/contact">{{ c.contact }}</NuxtLink></div>
          <div><h3>{{ c.expertises }}</h3><NuxtLink to="/expertises/products">Products</NuxtLink><NuxtLink to="/expertises/studio">Studio</NuxtLink><NuxtLink to="/expertises/systems">Systems</NuxtLink></div>
          <div><h3>{{ c.products }}</h3><NuxtLink v-for="p in products" :key="p.slug" :to="`/produits/${p.slug}`">{{ p.name }}</NuxtLink></div>
          <div><h3>{{ c.info }}</h3><NuxtLink to="/mentions-legales">{{ c.legal }}</NuxtLink><NuxtLink to="/confidentialite">{{ c.privacy }}</NuxtLink><NuxtLink to="/conditions-generales">{{ c.terms }}</NuxtLink><button type="button" class="ft-linkbtn" @click="openCookies">{{ c.cookies }}</button></div>
        </nav>
      </div>

      <div class="ft-contact">
        <div class="ft-info">
          <a :href="`mailto:${site.email}`"><Icon name="mdi:email-outline" size="17" />{{ site.email }}</a>
          <span><Icon name="mdi:map-marker-outline" size="17" />{{ site.location[locale] }}</span>
        </div>
        <div class="ft-social">
          <span>{{ c.follow }}</span>
          <a v-for="s in site.socials" :key="s.url" :href="s.url" :aria-label="s.name" target="_blank" rel="noopener noreferrer"><Icon :name="s.icon" size="19" /></a>
        </div>
      </div>

      <div class="ft-bottom">
        <span>© {{ year }} {{ site.legalName }}. {{ c.rights }}</span>
        <span class="ft-sign">MONARQ — {{ c.tagline }}</span>
        <button type="button" class="ft-top-btn" @click="scrollTop">{{ c.top }} <Icon name="mdi:arrow-up" size="15" /></button>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.ft { padding: 72px 0 28px; background: #181025; color: #fff; border-top: 1px solid rgba(255,255,255,.08); }
.ft-top { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 2fr); gap: 56px; }
.brand { display: inline-flex; align-items: center; gap: 9px; font-size: 15px; font-weight: 800; letter-spacing: .12em; }
.brand img { width: 26px; height: 26px; object-fit: contain; }
.ft-tag { margin: 20px 0 0; font-family: 'Manrope Variable', sans-serif; font-size: 20px; font-weight: 650; letter-spacing: -.03em; }
.ft-about { max-width: 330px; margin: 10px 0 0; color: #bfb7c7; font-size: 13px; line-height: 1.7; }
.ft-cta { display: inline-flex; align-items: center; gap: 8px; margin-top: 22px; padding: 11px 18px; border: 1px solid rgba(255,255,255,.3); border-radius: 10px; font-size: 12px; font-weight: 700; transition: background .25s, border-color .25s, transform .25s; }
.ft-cta:hover { background: #ff786e; border-color: #ff786e; color: #21152f; transform: translateY(-2px); }
.ft-cols { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; }
.ft h3 { margin: 0 0 16px; font-size: 12px; text-transform: uppercase; letter-spacing: .12em; }
.ft-cols a, .ft-linkbtn { display: block; margin: 10px 0; padding: 0; border: 0; background: none; color: #bfb7c7; font-size: 13.5px; text-align: left; cursor: pointer; transition: color .2s, transform .2s; }
.ft-cols a:hover, .ft-linkbtn:hover { color: #fff; transform: translateX(3px); }
.ft-contact { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; margin-top: 52px; padding-top: 28px; border-top: 1px solid rgba(255,255,255,.08); font-size: 13.5px; }
.ft-info { display: flex; flex-wrap: wrap; gap: 14px 28px; color: #d9d1e0; }
.ft-info a, .ft-info span { display: inline-flex; align-items: center; gap: 9px; }
.ft-info a:hover { color: #ff9a8f; }
.ft-social { display: flex; align-items: center; gap: 10px; color: #bfb7c7; }
.ft-social span { margin-right: 6px; font-size: 12px; }
.ft-social a { display: grid; place-items: center; width: 40px; height: 40px; border: 1px solid rgba(255,255,255,.2); border-radius: 50%; color: #fff; transition: background .25s, border-color .25s, transform .25s; }
.ft-social a:hover { background: #ff786e; border-color: #ff786e; color: #21152f; transform: translateY(-3px); }
.ft-bottom { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-top: 36px; padding-top: 22px; border-top: 1px solid rgba(255,255,255,.08); color: #a49bae; font-size: 12px; }
.ft-top-btn { display: inline-flex; align-items: center; gap: 6px; padding: 8px 4px; border: 0; background: none; color: #d9d1e0; font-size: 12px; cursor: pointer; }
.ft-top-btn:hover { color: #ff9a8f; }
.ft a:focus-visible, .ft button:focus-visible { outline: 2px solid #ff786e; outline-offset: 3px; }
@media (max-width: 960px) { .ft-top { grid-template-columns: 1fr; gap: 40px; } }
@media (max-width: 600px) { .ft-cols { grid-template-columns: 1fr 1fr; } .ft-bottom { display: grid; } }
</style>
