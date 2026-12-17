<script setup lang="ts">
const { t, locale } = useSitePreferences()
const pillars = [
  { number: '01', title: 'Nous imaginons', text: 'Des idées utiles, ancrées dans le réel.' },
  { number: '02', title: 'Nous construisons', text: 'Des expériences et des produits qui durent.' },
  { number: '03', title: 'Nous faisons évoluer', text: 'Des systèmes prêts pour la suite.' }
]
</script>

<template>
  <section class="hero section-dark" aria-labelledby="home-title">
    <div class="hero-atmosphere" aria-hidden="true">
      <div class="hero-glow hero-glow-a" />
      <div class="hero-glow hero-glow-b" />
      <div class="hero-grid-lines" />
      <div class="hero-city">
        <span v-for="n in 13" :key="n" class="city-tower" :class="`tower-${n}`"><i /><i /><i /></span>
      </div>
      <div class="hero-horizon" />
    </div>

    <div class="hero-inner container">
      <div class="hero-copy">
        <p class="hero-eyebrow"><span /> {{ t.eyebrow }}</p>
        <h1 id="home-title" class="hero-title">
          {{ t.titleA }} <span>{{ t.titleAccent }}</span><br class="desktop-break"> {{ t.titleB }}
        </h1>
        <p class="hero-description">{{ t.description }}</p>
        <div class="hero-actions">
          <NuxtLink to="/demander-un-projet" class="hero-primary">{{ t.project }} <Icon name="mdi:arrow-up-right" size="17" /></NuxtLink>
          <NuxtLink to="/expertises" class="hero-secondary">{{ t.explore }} <span>↗</span></NuxtLink>
        </div>
      </div>

      <div class="hero-emblem" aria-hidden="true">
        <div class="emblem-light light-coral" /><div class="emblem-light light-violet" />
        <div class="emblem-stage"><div class="emblem-ring ring-one" /><div class="emblem-ring ring-two" />
          <div class="emblem-shadow" /><div class="emblem-core"><img src="/brand/monarq-butterfly.svg" alt="" width="320" height="280" fetchpriority="high"></div>
          <span class="emblem-caption">MONARQ · BUILD WHAT MATTERS</span>
        </div>
      </div>

      <div class="hero-bottom">
        <span class="hero-index">01 <i /> 03</span>
        <p>{{ t.bottom }}</p>
        <a href="#notre-approche"  :aria-label="locale === 'fr' ? 'Faire défiler vers la suite' : 'Scroll to the next section'" class="scroll-cue"><span>{{ t.scroll }}</span><i /></a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; isolation: isolate; min-height: min(900px, 100svh); min-height: max(760px, 100svh); overflow: hidden; padding: 64px 0 0; background: var(--midnight); color: #fff; }
.hero-inner { position: relative; z-index: 2; min-height: calc(100svh - 64px); min-height: max(696px, calc(100svh - 64px)); display: flex; flex-direction: column; justify-content: center; padding-top: 58px; padding-bottom: 28px; }
.hero-copy { position: relative; z-index: 3; width: min(760px, 70%); padding: 0 0 82px 2.5%; animation: hero-rise .9s cubic-bezier(.2,.75,.25,1) both; }
.hero-eyebrow { display: flex; align-items: center; gap: 11px; margin: 0 0 25px; color: #d6c9e2; font-size: 10px; font-weight: 600; letter-spacing: .17em; text-transform: uppercase; }
.hero-eyebrow span { width: 23px; height: 1px; background: var(--coral); }
.hero-title { max-width: 780px; margin: 0; font-family: "Manrope Variable", sans-serif; font-size: clamp(38px, 5.1vw, 66px); font-weight: 650; line-height: 1.08; letter-spacing: -.065em; text-wrap: balance; }
.hero-title span { color: var(--coral); }
.hero-description { max-width: 475px; margin: 22px 0 0; color: rgba(245,239,250,.76); font-size: clamp(13px, 1.15vw, 15px); line-height: 1.85; }
.hero-actions { display: flex; align-items: center; gap: 25px; margin-top: 31px; }
.hero-primary { display: inline-flex; align-items: center; gap: 20px; min-height: 44px; padding: 0 17px; border: 1px solid var(--coral); border-radius: 3px; background: var(--coral); color: var(--midnight); font-size: 11px; font-weight: 750; transition: transform .25s ease, box-shadow .25s ease; }
.hero-primary:hover { transform: translateY(-3px); box-shadow: 0 12px 35px rgba(255,118,109,.2); }
.hero-secondary { display: inline-flex; align-items: center; gap: 12px; color: rgba(255,255,255,.82); font-size: 11px; font-weight: 600; transition: color .2s ease; }
.hero-secondary:hover { color: var(--coral); }
.hero-secondary span { color: var(--coral); font-size: 16px; }
.hero-emblem { perspective: 1100px; position: absolute; z-index: 1; width: min(48vw, 570px); aspect-ratio: 1; right: -2%; top: 45%; transform: translateY(-50%); display: grid; place-items: center; animation: emblem-in 1.3s .15s cubic-bezier(.2,.75,.25,1) both; }
.emblem-stage { position:relative; width:100%; height:100%; display:grid; place-items:center; transform-style:preserve-3d; animation:stage-drift 10s ease-in-out infinite; }
.emblem-light { position:absolute; width:58%; height:48%; border-radius:50%; filter:blur(58px); mix-blend-mode:screen; pointer-events:none; }
.light-coral { background:radial-gradient(ellipse,rgba(255,118,109,.45),transparent 68%); transform:translate(-18%,22%); }
.light-violet { background:radial-gradient(ellipse,rgba(142,91,211,.55),transparent 70%); transform:translate(18%,-20%); }
.emblem-shadow { position:absolute; width:42%; height:10%; bottom:27%; border-radius:50%; background:#090510; filter:blur(22px); transform:rotateX(72deg) translateZ(-50px); opacity:.7; }
.emblem-core { position: relative; z-index: 2; display: grid; place-items: center; width: 48%; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle, rgba(118,80,168,.26), rgba(48,26,75,.04) 68%, transparent 70%); filter: drop-shadow(0 28px 32px rgba(8,3,18,.55)) drop-shadow(0 0 48px rgba(255,118,109,.28)); transform:rotateY(-16deg) rotateX(8deg) translateZ(48px); }
.emblem-core img { width: 84%; height: auto; object-fit: contain; animation: emblem-float 7s ease-in-out infinite; transform:translateZ(60px); }
.emblem-ring { position: absolute; border: 1px solid rgba(255,226,222,.16); border-radius: 50%; transform: rotate(-28deg) scaleY(.72); }
.ring-one { inset: 8%; animation: orbit 28s linear infinite; transform:rotateX(64deg) rotateZ(-18deg); }
.ring-two { inset: 18%; border-color: rgba(255,118,109,.24); transform: rotate(38deg) scaleY(.72); animation: orbit-reverse 34s linear infinite; transform:rotateX(64deg) rotateZ(18deg); }
.emblem-caption { position: absolute; bottom: 12%; color: rgba(255,226,222,.54); font-size: 8px; letter-spacing: .32em; }
.hero-atmosphere { position: absolute; z-index: 0; inset: 0; overflow: hidden; pointer-events: none; background: radial-gradient(ellipse at 76% 48%, rgba(86,56,117,.48), transparent 39%), linear-gradient(180deg, #21152f 0%, #301a4b 62%, #21152f 100%); }
.hero-glow { position: absolute; border-radius: 50%; filter: blur(70px); opacity: .34; }
.hero-glow-a { width: 420px; height: 260px; right: 15%; top: 18%; background: #7650a8; }
.hero-glow-b { width: 340px; height: 220px; right: 34%; bottom: 4%; background: #ff766d; opacity: .13; }
.hero-grid-lines { position: absolute; inset: 48% -10% -35%; opacity: .22; transform: perspective(420px) rotateX(61deg); transform-origin: top; background-image: linear-gradient(rgba(255,226,222,.22) 1px, transparent 1px), linear-gradient(90deg, rgba(255,226,222,.18) 1px, transparent 1px); background-size: 70px 48px; mask-image: linear-gradient(to bottom, black, transparent 82%); }
.hero-city { position: absolute; inset: auto 0 0; height: 39%; display: flex; align-items: end; justify-content: space-around; gap: 5px; padding: 0 2%; opacity: .78; mask-image: linear-gradient(to top, black 45%, transparent); }
.city-tower { position: relative; display: block; width: 7.2%; height: 55%; border: 1px solid rgba(214,180,236,.24); background: linear-gradient(110deg, rgba(118,80,168,.42), rgba(35,19,55,.92) 70%); box-shadow: inset 0 0 22px rgba(255,118,109,.09), 0 0 25px rgba(118,80,168,.1); clip-path: polygon(0 5%, 100% 0, 100% 100%, 0 100%); }
.city-tower:nth-child(2n) { height: 78%; width: 5.6%; background: linear-gradient(100deg, rgba(118,80,168,.5), rgba(26,14,40,.94)); }
.city-tower:nth-child(3n) { height: 42%; width: 9%; }
.city-tower:nth-child(5n) { height: 92%; width: 4.5%; clip-path: polygon(0 13%, 50% 0, 100% 13%, 100% 100%, 0 100%); }
.city-tower i { display: block; height: 1px; margin: 15px 8% 0; background: rgba(255,118,109,.5); box-shadow: 0 10px rgba(255,226,222,.18), 0 20px rgba(255,118,109,.24); }
.tower-4, .tower-9 { height: 68%; }
.tower-7 { height: 100%; width: 3.8%; clip-path: polygon(50% 0, 100% 100%, 0 100%); }
.tower-11 { height: 62%; }
.hero-horizon { position: absolute; bottom: 0; left: 0; right: 0; height: 1px; background: linear-gradient(90deg, transparent, rgba(255,118,109,.65), rgba(214,180,236,.45), transparent); box-shadow: 0 -18px 65px rgba(255,118,109,.13); }
.hero-bottom { position: relative; z-index: 4; display: flex; align-items: center; min-height: 76px; margin-top: auto; border-top: 1px solid rgba(255,255,255,.13); }
.hero-index { display: flex; align-items: center; gap: 10px; color: var(--coral); font-size: 9px; letter-spacing: .15em; }
.hero-index i { width: 38px; height: 1px; background: rgba(255,255,255,.3); }
.hero-bottom p { margin: 0 0 0 28px; color: rgba(255,255,255,.62); font-size: 10px; line-height: 1.6; }
.scroll-cue { display: flex; align-items: center; gap: 14px; margin-left: auto; color: rgba(255,255,255,.65); font-size: 9px; letter-spacing: .12em; text-transform: uppercase; }
.scroll-cue i { display: block; width: 1px; height: 29px; background: var(--coral); transform-origin: top; animation: scroll-pulse 1.8s ease-in-out infinite; }
@keyframes stage-drift { 0%,100% { transform:rotateY(-5deg) rotateX(2deg) translateY(0); } 50% { transform:rotateY(5deg) rotateX(-2deg) translateY(-13px); } }
@keyframes hero-rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
@keyframes emblem-in { from { opacity: 0; transform: translate(25px,-46%) scale(.94); } to { opacity: 1; transform: translate(0,-50%) scale(1); } }
@keyframes emblem-float { 50% { transform: translateY(-10px) rotate(2deg); } }
@keyframes orbit { to { transform: rotate(332deg) scaleY(.72); } }
@keyframes orbit-reverse { to { transform: rotate(-322deg) scaleY(.72); } }
@keyframes scroll-pulse { 50% { transform: scaleY(.55); opacity: .55; } }
@media (max-width: 900px) { .hero-copy { width: 76%; } .hero-emblem { right: -14%; width: 54vw; opacity: .82; } }
@media (max-width: 650px) { .emblem-core { transform:rotateY(-10deg) translateZ(28px); } .hero { min-height: 780px; padding-top: 60px; } .hero-inner { min-height: 720px; padding-top: 50px; } .hero-copy { width: 100%; padding: 0 0 245px; } .hero-eyebrow { max-width: 300px; font-size: 8px; line-height: 1.7; } .hero-title { max-width: 470px; font-size: clamp(35px, 10vw, 49px); } .desktop-break { display: none; } .hero-description { max-width: 390px; font-size: 13px; } .hero-actions { align-items: flex-start; flex-direction: column; gap: 18px; } .hero-primary { min-height: 42px; } .hero-emblem { top: auto; bottom: 105px; right: -4%; width: 290px; transform: none; opacity: .78; } .emblem-caption { bottom: 8%; } .hero-city { height: 27%; } .hero-bottom { min-height: 65px; } .hero-bottom p { margin-left: 15px; font-size: 9px; } .scroll-cue { gap: 8px; font-size: 8px; } }
@media (prefers-reduced-motion: reduce) { .hero-copy, .hero-emblem, .emblem-core img, .emblem-ring, .scroll-cue i { animation: none !important; } }
</style>
