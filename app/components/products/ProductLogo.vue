<script setup lang="ts">
/**
 * ProductLogo — LOGOS TEMPORAIRES des produits MONARQ.
 * Pastille dégradée + pictogramme simple, en attendant les vrais logos.
 * Pour remplacer : déposer le vrai SVG dans /public/logos/<slug>.svg puis remplacer
 * le contenu de ce composant par <img :src="`/logos/${slug}.svg`" :alt="`Logo ${slug}`">.
 */
const props = withDefaults(defineProps<{ slug: string; size?: number }>(), { size: 48 })

// Couleurs de la pastille (départ → arrivée) selon le produit
const palette: Record<string, [string, string]> = {
  ovialys: ['#9b6fd6', '#4a2a78'],
  'ars-1': ['#ff8a80', '#c2413a'],
  'booking-land': ['#f4a98e', '#8a4fb0'],
  hive: ['#f17b9e', '#5a2f8c'],
  'reserv-ai': ['#c9a2ff', '#3d2468']
}
const colors = computed(() => palette[props.slug] ?? ['#9b6fd6', '#4a2a78'])
const gid = computed(() => `pl-${props.slug}`)
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 64 64" role="img" :aria-label="`Logo ${slug}`" focusable="false">
    <defs>
      <linearGradient :id="gid" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" :stop-color="colors[0]" /><stop offset="1" :stop-color="colors[1]" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="16" :fill="`url(#${gid})`" />
    <rect width="64" height="64" rx="16" fill="none" stroke="rgba(255,255,255,.28)" />
    <g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <!-- Ovialys : anneau + mèche -->
      <template v-if="slug === 'ovialys'">
        <circle cx="32" cy="32" r="15" />
        <path d="M26 40C26 31 38 34 38 24" stroke-width="3.5" />
      </template>
      <!-- ARS-1 : hexagone + « A » -->
      <template v-else-if="slug === 'ars-1'">
        <path d="M32 11l18 10.5v21L32 53 14 42.500v-21z" stroke-width="3" />
        <path d="M25 41l7-16 7 16M28 36h8" stroke-width="3.2" />
      </template>
      <!-- Booking Land : repère de lieu + point -->
      <template v-else-if="slug === 'booking-land'">
        <path d="M32 12c-8.500 0-14 6.200-14 13.500C18 36 32 52 32 52s14-16 14-26.500C46 18.200 40.500 12 32 12z" fill="#fff" stroke="none" />
        <circle cx="32" cy="26" r="5.500" :fill="colors[1]" stroke="none" />
      </template>
      <!-- Reserv_AI : bulle de discussion + étincelle -->
      <template v-else-if="slug === 'reserv-ai'">
        <path d="M16 20a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H30l-9 8v-8h-1a6 6 0 0 1-4-6z" stroke-width="3.2" />
        <path d="M32 21v10M27 26h10" stroke-width="3.2" />
      </template>
      <!-- HIVE : trois alvéoles -->
      <template v-else>
        <path d="M24 14l8.500 5v10L24 34l-8.500-5V19z" stroke-width="3" />
        <path d="M40 30l8.500 5v10L40 50l-8.500-5V35z" stroke-width="3" />
        <path d="M17 36l7 4v8l-7 4-7-4v-8z" stroke-width="3" opacity=".7" />
      </template>
    </g>
  </svg>
</template>
