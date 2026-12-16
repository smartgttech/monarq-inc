<script setup lang="ts">
const paused = ref(false)
</script>
<template>
  <div class="bf" :class="{ paused }">
    <svg viewBox="0 0 240 200" aria-hidden="true">
      <defs><linearGradient id="bf-g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FF786E"/><stop offset="1" stop-color="#7650A8"/></linearGradient></defs>
      <g class="wing"><path id="bf-w" d="M118 92C90 30 30 8 14 36s14 76 98 68C52 108 38 152 60 174s52-10 58-60Z" fill="url(#bf-g)"/></g>
      <g transform="matrix(-1 0 0 1 240 0)"><g class="wing"><use href="#bf-w"/></g></g>
      <rect x="116" y="70" width="8" height="90" rx="4" fill="#F7F5F9"/>
    </svg>
    <button type="button" :aria-pressed="paused" @click="paused = !paused">{{ paused ? 'Reprendre l’animation' : 'Mettre en pause' }}</button>
  </div>
</template>
<style scoped>
.bf { position: absolute; z-index: 3; inset: 25% 12%; display: grid; justify-items: center; }
svg { width: 100%; animation: float 5s ease-in-out infinite; }
.wing { transform-origin: 120px 110px; animation: flap 2.4s ease-in-out infinite; }
button { background: none; border: 0; color: #d0c8d7; font-size: 12px; min-height: 44px; }
.paused * { animation-play-state: paused; }
@keyframes flap { 50% { transform: scaleX(.65); } }
@keyframes float { 50% { transform: translateY(-12px); } }
@media (prefers-reduced-motion: reduce) { svg, .wing { animation: none; } button { display: none; } }
</style>
