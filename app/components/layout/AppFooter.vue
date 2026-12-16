<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <NuxtLink to="/" class="brand" aria-label="MONARQ — Accueil"><img src="/brand/monarq-butterfly.svg" alt="" width="28" height="26" loading="lazy"><span>MONARQ</span></NuxtLink>
          <p>Construire ce qui compte.</p>
        </div>
        <div><h3>Entreprise</h3><NuxtLink to="/a-propos">À propos</NuxtLink><NuxtLink to="/contact">Contact</NuxtLink></div>
        <div><h3>Découvrir</h3><NuxtLink to="/services">Services</NuxtLink><NuxtLink to="/expertises">Expertises</NuxtLink></div>
        <div><h3>Expertises</h3><NuxtLink to="/expertises/products">Products</NuxtLink><NuxtLink to="/expertises/studio">Studio</NuxtLink><NuxtLink to="/expertises/systems">Systems</NuxtLink></div>
        <div><h3>Produits</h3><NuxtLink to="/produits">Ovialys</NuxtLink><NuxtLink to="/produits">ARS-1</NuxtLink><NuxtLink to="/produits">Booking Land</NuxtLink><NuxtLink to="/produits">HIVE</NuxtLink></div>
        <div><h3>Informations</h3><NuxtLink to="/faq">FAQ</NuxtLink><NuxtLink to="/confidentialite">Confidentialité</NuxtLink><NuxtLink to="/mentions-legales">Mentions légales</NuxtLink></div>
      </div>
      <div class="contacts"><a :href="`mailto:${site.email}`">{{ site.email }}</a><span v-if="site.location">{{ site.location }}</span><a v-for="s in site.socials" :key="s.url" :href="s.url" :aria-label="s.name" rel="noopener"><Icon :name="s.icon" /></a></div>
      <div class="footer-bottom"><span>© {{ new Date().getFullYear() }} MONARQ. Tous droits réservés.</span><span>MONARQ — Construire ce qui compte.</span></div>
    </div>
  </footer>
</template>

<style scoped>
.footer { padding: 72px 0 28px; background: #181025; color: white; border-top: 1px solid rgba(255,255,255,.08); }
.footer-grid { display: grid; grid-template-columns: 1.5fr repeat(5, 1fr); gap: 24px; }
.brand { display: inline-flex; align-items: center; gap: 9px; font-size: 15px; font-weight: 800; letter-spacing: .12em; }
.brand img { width: 26px; height: 26px; object-fit: contain; }
.footer p { color: var(--muted); margin-top: 18px; }
.footer h3 { margin: 0 0 18px; font-size: 13px; text-transform: uppercase; letter-spacing: .12em; }
.footer-grid div > a:not(.brand) { display: block; margin: 10px 0; color: #bfb7c7; font-size: 14px; }
.footer-grid div > a:hover { color: white; }
.footer-bottom { display: flex; justify-content: space-between; margin-top: 64px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,.08); color: var(--muted); font-size: 12px; }
@media (max-width: 767px) {
  .footer-grid { grid-template-columns: 1fr 1fr; }
  .footer-grid > div:first-child { grid-column: 1 / -1; margin-bottom: 12px; }
  .footer-bottom { display: grid; gap: 10px; }
}
.contacts { display: flex; flex-wrap: wrap; gap: 20px; margin-top: 40px; font-size: 14px; }
</style>
