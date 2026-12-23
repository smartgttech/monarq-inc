<script setup lang="ts">
/**
 * ProductMockup — maquettes d'interface TEMPORAIRES (SVG) pour chaque produit.
 * À remplacer par de vraies captures d'écran (WebP/AVIF) quand elles seront prêtes.
 * Le SVG est toujours « sombre » : il s'inscrit dans la carte produit, quel que soit le thème.
 */
const props = defineProps<{ slug: string }>()
const accents: Record<string, string> = { ovialys: '#a77be0', 'ars-1': '#ff786e', 'booking-land': '#e8e1ef', hive: '#f17b9e', 'reserv-ai': '#c9a2ff' }
const accent = computed(() => accents[props.slug] ?? '#a77be0')
// Alvéole hexagonale centrée en (cx, cy), rayon r
const hex = (cx: number, cy: number, r: number) =>
  [0, 1, 2, 3, 4, 5].map((i) => { const a = Math.PI / 3 * i - Math.PI / 6; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}` }).join(' ')
</script>

<template>
  <svg class="mock" viewBox="0 0 520 380" aria-hidden="true" focusable="false" :style="{ '--m': accent }">
    <!-- Fenêtre -->
    <rect class="win" x="8" y="8" width="504" height="364" rx="16" />
    <path class="bar" d="M8 44v-20a16 16 0 0 1 16-16h472a16 16 0 0 1 16 16v20z" />
    <circle cx="26" cy="26" r="4" class="acc" /><circle cx="40" cy="26" r="4" class="dim" /><circle cx="54" cy="26" r="4" class="dim" />

    <!-- OVIALYS : agenda d'un salon -->
    <g v-if="slug === 'ovialys'">
      <rect class="pan" x="18" y="54" width="52" height="308" rx="10" />
      <rect class="acc" x="30" y="68" width="28" height="8" rx="4" />
      <rect v-for="n in 4" :key="n" class="dim" x="30" :y="86 + n * 18" width="28" height="8" rx="4" />
      <rect class="ln" x="84" y="62" width="96" height="9" rx="4.500" /><rect class="accsoft" x="400" y="60" width="92" height="14" rx="7" />
      <g v-for="(x, c) in [84, 212, 340]" :key="c">
        <circle class="acc" :cx="x + 12" cy="98" r="9" :opacity="1 - c * .25" /><rect class="ln" :x="x + 28" y="93" width="52" height="8" rx="4" />
        <rect v-for="r in 5" :key="r" class="grid" :x="x" :y="104 + r * 44" width="120" height="1" />
      </g>
      <rect class="acc" x="84" y="150" width="120" height="58" rx="9" opacity=".9" /><rect class="accsoft" x="84" y="238" width="120" height="40" rx="9" />
      <rect class="accsoft" x="212" y="194" width="120" height="76" rx="9" /><rect class="acc" x="212" y="290" width="120" height="46" rx="9" opacity=".7" />
      <rect class="acc" x="340" y="130" width="120" height="48" rx="9" opacity=".8" /><rect class="accsoft" x="340" y="222" width="120" height="58" rx="9" />
      <g transform="translate(300 292)"><rect class="card" width="192" height="62" rx="12" /><circle cx="26" cy="31" r="11" class="acc" /><path d="M21 31l4 4 7-8" fill="none" stroke="#21152f" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" /><rect class="ln" x="46" y="21" width="104" height="8" rx="4" /><rect class="dim" x="46" y="36" width="70" height="7" rx="3.500" /></g>
    </g>

    <!-- ARS-1 : radar / télémétrie -->
    <g v-else-if="slug === 'ars-1'">
      <circle class="ring" cx="150" cy="206" r="110" /><circle class="ring" cx="150" cy="206" r="73" /><circle class="ring" cx="150" cy="206" r="36" />
      <path class="grid" d="M40 206h220M150 96v220" stroke-width="1" />
      <path d="M150 206L238 150A104 104 0 0 1 254 206z" class="sweep" />
      <circle class="acc" cx="206" cy="160" r="5" /><circle class="acc" cx="112" cy="250" r="4" opacity=".7" /><circle class="acc" cx="190" cy="262" r="3.500" opacity=".5" />
      <g v-for="(y, k) in [64, 150, 236]" :key="k"><rect class="pan" x="290" :y="y" width="206" height="74" rx="12" /><rect class="ln" x="304" :y="y + 12" width="70" height="8" rx="4" /><rect class="acc" x="304" :y="y + 30" :width="[96, 64, 120][k]" height="12" rx="6" /><rect class="dim" x="304" :y="y + 52" width="150" height="6" rx="3" /></g>
      <path class="line" d="M300 330C330 308 346 340 376 316S430 300 486 322" />
    </g>

    <!-- BOOKING LAND : calendrier + créneaux -->
    <g v-else-if="slug === 'booking-land'">
      <rect class="pan" x="22" y="58" width="256" height="300" rx="14" />
      <rect class="ln" x="40" y="76" width="96" height="9" rx="4.500" /><rect class="dim" x="224" y="74" width="40" height="13" rx="6.500" />
      <g v-for="r in 5" :key="r"><circle v-for="c in 7" :key="c" :class="r === 3 && c === 4 ? 'acc' : 'dim'" :cx="48 + (c - 1) * 33" :cy="116 + (r - 1) * 46" :r="r === 3 && c === 4 ? 14 : 9" :opacity="r === 3 && c === 4 ? 1 : .55" /></g>
      <rect class="pan" x="296" y="58" width="208" height="300" rx="14" />
      <rect class="ln" x="312" y="76" width="110" height="9" rx="4.500" />
      <rect v-for="n in 5" :key="n" :class="n === 3 ? 'acc' : 'slot'" x="312" :y="100 + (n - 1) * 40" width="176" height="30" rx="15" />
      <rect class="coral" x="312" y="316" width="176" height="32" rx="10" /><rect x="360" y="328" width="80" height="8" rx="4" fill="#21152f" opacity=".75" />
    </g>

    <!-- RESERV_AI : discussion avec l'assistant + étapes de la réservation -->
    <g v-else-if="slug === 'reserv-ai'">
      <rect class="pan" x="22" y="58" width="290" height="300" rx="14" />
      <rect class="accsoft" x="40" y="78" width="170" height="34" rx="14" /><rect class="ln" x="54" y="92" width="110" height="7" rx="3.500" />
      <rect class="slot" x="120" y="126" width="174" height="34" rx="14" /><rect class="dim" x="134" y="140" width="120" height="7" rx="3.500" />
      <rect class="accsoft" x="40" y="174" width="196" height="50" rx="14" /><rect class="ln" x="54" y="188" width="150" height="7" rx="3.500" /><rect class="ln" x="54" y="203" width="96" height="7" rx="3.500" />
      <rect class="slot" x="40" y="318" width="254" height="26" rx="13" />
      <g v-for="n in 4" :key="n"><circle :class="n < 3 ? 'acc' : 'dim'" cx="344" :cy="92 + (n - 1) * 62" r="14" /><rect class="ln" x="370" :y="86 + (n - 1) * 62" width="100" height="8" rx="4" /><rect class="dim" x="370" :y="102 + (n - 1) * 62" width="72" height="6" rx="3" /></g>
      <path class="line" d="M344 106v34M344 168v34M344 230v34" />
      <rect class="coral" x="330" y="318" width="150" height="30" rx="10" />
    </g>

    <!-- HIVE : réseau d'alvéoles + équipe -->
    <g v-else>
      <path class="line" d="M150 150L88 112M150 150L214 112M150 150L88 198M150 150L214 198M150 150L150 224M88 198L88 258" />
      <polygon class="acc" :points="hex(150, 150, 34)" />
      <polygon v-for="(p, k) in [[88, 112], [214, 112], [88, 198], [214, 198], [150, 224]]" :key="k" class="hexc" :points="hex(p[0], p[1], 24)" />
      <polygon class="hexc" :points="hex(88, 258, 18)" opacity=".6" />
      <rect class="pan" x="290" y="58" width="214" height="300" rx="14" />
      <rect class="ln" x="306" y="76" width="90" height="9" rx="4.500" />
      <g v-for="n in 4" :key="n"><circle :class="n % 2 ? 'acc' : 'accsoft'" cx="326" :cy="116 + (n - 1) * 56" r="14" /><rect class="ln" x="350" :y="106 + (n - 1) * 56" width="96" height="8" rx="4" /><rect class="dim" x="350" :y="122 + (n - 1) * 56" :width="[120, 84, 104, 70][n - 1]" height="7" rx="3.500" /></g>
      <rect class="pan" x="22" y="300" width="248" height="58" rx="12" /><rect class="dim" x="38" y="326" width="216" height="8" rx="4" /><rect class="acc" x="38" y="326" width="146" height="8" rx="4" />
    </g>
  </svg>
</template>

<style scoped>
.mock { display: block; width: 100%; height: auto; filter: drop-shadow(0 30px 40px rgba(0,0,0,.45)); }
.win { fill: #1b1128; stroke: rgba(255,255,255,.16); stroke-width: 1.200; }
.bar { fill: rgba(255,255,255,.06); }
.pan, .card { fill: rgba(255,255,255,.055); stroke: rgba(255,255,255,.1); }
.card { fill: #2b1a42; stroke: rgba(255,255,255,.2); filter: drop-shadow(0 12px 18px rgba(0,0,0,.5)); }
.acc { fill: var(--m); }
.accsoft { fill: var(--m); opacity: .3; }
.dim { fill: rgba(255,255,255,.2); }
.ln { fill: rgba(255,255,255,.55); }
.slot { fill: rgba(255,255,255,.08); stroke: rgba(255,255,255,.14); }
.coral { fill: #ff786e; }
.grid { fill: rgba(255,255,255,.1); stroke: rgba(255,255,255,.1); }
.ring { fill: none; stroke: rgba(255,255,255,.16); }
.sweep { fill: var(--m); opacity: .28; }
.line { fill: none; stroke: var(--m); stroke-width: 2.200; stroke-linecap: round; opacity: .75; }
.hexc { fill: rgba(255,255,255,.07); stroke: var(--m); stroke-width: 1.800; }
</style>
