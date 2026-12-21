<script setup lang="ts">
/**
 * LegalDoc — gabarit des pages légales : hero sobre + sections (titre, paragraphes, liste).
 * Les jetons {email} {domain} {legal} {address} {reg} {host} sont remplacés par utils/site.ts,
 * pour ne jamais recopier ces informations à la main dans les textes.
 */
const props = defineProps<{ eyebrow: string; title: string; intro?: string; updated: string; sections: readonly { h: string; p?: readonly string[]; l?: readonly string[] }[] }>()
const { locale } = useSitePreferences()
const fill = (t: string) => t
  .replaceAll('{email}', site.email).replaceAll('{domain}', site.domain).replaceAll('{legal}', site.legalName)
  .replaceAll('{address}', site.location[locale.value]).replaceAll('{director}', site.director).replaceAll('{host}', site.host)
const mailto = computed(() => `mailto:${site.email}`)
</script>

<template>
  <div>
    <PageHeroSimple :eyebrow="eyebrow" :title="title" :description="intro ? fill(intro) : undefined" />
    <section class="section section-light">
      <div class="container legal-copy">
        <p class="legal-updated" v-reveal>{{ updated }}</p>
        <article v-for="(s, i) in sections" :key="s.h" class="legal-block" v-reveal>
          <h2><span>{{ String(i + 1).padStart(2, '0') }}</span>{{ s.h }}</h2>
          <p v-for="para in s.p" :key="para">{{ fill(para) }}</p>
          <ul v-if="s.l"><li v-for="item in s.l" :key="item">{{ fill(item) }}</li></ul>
        </article>
        <p class="legal-contact" v-reveal><a :href="mailto">{{ site.email }}</a></p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.legal-updated { margin: 0 0 8px; color: #83778d; font-size: 12px; }
.legal-block h2 { display: flex; align-items: baseline; gap: 14px; margin: 44px 0 12px; font-size: clamp(19px, 2vw, 24px); }
.legal-block h2 span { color: var(--digital); font-size: 11px; font-weight: 800; letter-spacing: .12em; }
.legal-block p { margin: 0 0 12px; }
.legal-block ul { margin: 0 0 12px; padding-left: 20px; color: #665d6c; line-height: 1.8; }
.legal-contact { margin-top: 44px; font-weight: 700; }
.legal-contact a { color: var(--royal); text-decoration: underline; text-underline-offset: 4px; }
</style>
