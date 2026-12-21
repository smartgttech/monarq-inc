<script setup lang="ts">
/**
 * PageHero — hero des pages principales : même architecture que le hero de la landing
 * (fond « cinéma » aurores + rubans + étoiles, titre mot par mot avec ligne d'accent en dégradé,
 * objet 3D abstrait à droite, légende) mais en une seule scène, sur une hauteur réduite.
 * Reste sombre dans les deux thèmes (comme la landing). Textes fournis par la page (donc bilingues).
 */
withDefaults(defineProps<{
  eyebrow: string
  title: string
  accent?: string
  description?: string
  object?: 'butterfly' | 'orb' | 'prism' | 'nodes'
  note?: string
  back?: { to: string; label: string }
  ctas?: { to: string; label: string; variant?: 'primary' | 'ghost' }[]
}>(), { object: 'butterfly' })
</script>

<template>
  <section class="ph" aria-labelledby="ph-title">
    <div class="ph-cinema" aria-hidden="true">
      <div class="ph-aurora a1" /><div class="ph-aurora a2" />
      <div class="ph-ribbon r1" /><div class="ph-ribbon r2" />
      <div class="ph-sweep" /><div class="ph-core" />
      <div class="ph-stars"><i v-for="n in 20" :key="n" :style="{ '--i': n, left: `${(n * 37) % 100}%`, top: `${(n * 19) % 92}%` }" /></div>
    </div>

    <div class="ph-inner container">
      <div :key="title" class="ph-copy">
        <NuxtLink v-if="back" :to="back.to" class="ph-back"><Icon name="mdi:arrow-left" size="15" /> {{ back.label }}</NuxtLink>
        <p class="ph-eyebrow"><span />{{ eyebrow }}</p>
        <h1 id="ph-title" class="ph-title">
          <span class="ph-line"><span v-for="(w, i) in title.split(' ')" :key="`t-${i}`" class="ph-mask"><span class="ph-word" :style="{ '--k': i }">{{ w }}</span>{{ ' ' }}</span></span>
          <span v-if="accent" class="ph-line ph-accent"><span v-for="(w, i) in accent.split(' ')" :key="`a-${i}`" class="ph-mask"><span class="ph-word" :style="{ '--k': i + title.split(' ').length }">{{ w }}</span>{{ ' ' }}</span></span>
        </h1>
        <p v-if="description" class="ph-desc">{{ description }}</p>
        <div v-if="ctas?.length" class="ph-actions">
          <NuxtLink v-for="cta in ctas" :key="cta.to + cta.label" :to="cta.to" class="ph-btn" :class="cta.variant === 'ghost' ? 'ph-ghost' : 'ph-primary'">{{ cta.label }}</NuxtLink>
        </div>
      </div>

      <div class="ph-object" aria-hidden="true">
        <div class="ph-backlight" /><div class="ph-halo ha" /><div class="ph-halo hb" />
        <div class="ph-orbit oa" /><div class="ph-orbit ob" />
        <div v-if="object === 'butterfly'" class="ph-butterfly"><img src="/brand/monarq-butterfly.svg" alt="" width="360" height="300"></div>
        <div v-else-if="object === 'orb'" class="ph-orb"><span /><i /><b /></div>
        <div v-else-if="object === 'prism'" class="ph-prism"><i /><span /><b /></div>
        <div v-else class="ph-nodes"><i /><span /><b /></div>
        <div class="ph-reflection" />
        <p v-if="note" class="ph-caption">MONARQ <span>·</span> {{ note }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ph{position:relative;isolation:isolate;overflow:hidden;min-height:min(86svh,820px);min-height:min(86vh,820px);padding:64px 0 0;background:#21152f;color:#fff}
.ph-inner{position:relative;z-index:2;min-height:inherit;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(300px,.95fr);align-items:center;padding-top:40px;padding-bottom:56px}
.ph-cinema{position:absolute;z-index:0;inset:0;overflow:hidden;pointer-events:none;background:radial-gradient(ellipse at 73% 46%,rgba(105,57,157,.30),transparent 48%),radial-gradient(ellipse at 24% 88%,rgba(255,118,109,.12),transparent 40%),linear-gradient(118deg,#21152f 0%,#301a4b 53%,#21132f 100%)}
.ph-aurora{position:absolute;width:68vw;height:68vw;max-width:980px;max-height:980px;border-radius:50%;filter:blur(75px);mix-blend-mode:screen}
.a1{top:-45%;right:-12%;background:radial-gradient(circle,rgba(151,101,220,.36),rgba(104,61,153,.12) 43%,transparent 70%);animation:ph-aur1 26s cubic-bezier(.45,0,.25,1) infinite alternate}
.a2{bottom:-62%;left:8%;background:radial-gradient(circle,rgba(255,119,111,.28),rgba(191,83,135,.10) 42%,transparent 70%);animation:ph-aur2 31s cubic-bezier(.45,0,.25,1) infinite alternate}
.ph-ribbon{position:absolute;width:110vw;height:42vw;left:-8%;border:1px solid rgba(227,188,255,.09);border-radius:50%;transform:rotate(-17deg);box-shadow:0 0 55px rgba(163,111,220,.10)}
.r1{top:20%;animation:ph-rib 34s cubic-bezier(.45,0,.25,1) infinite alternate}
.r2{top:33%;left:-18%;border-color:rgba(255,157,145,.11);transform:rotate(13deg) scale(.82);animation:ph-rib2 39s cubic-bezier(.45,0,.25,1) infinite alternate}
.ph-sweep{position:absolute;inset:-35% -20%;opacity:.42;background:linear-gradient(112deg,transparent 35%,rgba(255,181,172,.045) 46%,rgba(183,145,255,.10) 50%,transparent 62%);animation:ph-sweep 19s cubic-bezier(.4,0,.2,1) infinite}
.ph-core{position:absolute;width:45vw;height:45vw;max-width:650px;max-height:650px;right:13%;top:15%;border-radius:50%;background:radial-gradient(circle,rgba(178,131,238,.12),rgba(255,118,109,.045) 35%,transparent 70%);filter:blur(30px);animation:ph-core 12s ease-in-out infinite}
.ph-stars{position:absolute;inset:0}
.ph-stars i{position:absolute;width:2px;height:2px;border-radius:50%;background:#ffe0dc;box-shadow:0 0 12px 2px rgba(255,145,139,.5);opacity:0;animation:ph-star calc(10s + var(--i)*.42s) linear infinite;animation-delay:calc(var(--i)*-.83s)}

.ph-copy{position:relative;z-index:5;width:100%;max-width:650px;padding:0 0 8px 2.5%}
.ph-back{display:inline-flex;align-items:center;gap:8px;margin-bottom:34px;color:#c9bdcf;font-size:11px;transition:color .25s}.ph-back:hover{color:#fff}
.ph-eyebrow{display:flex;align-items:center;gap:11px;margin:0 0 23px;color:#e1d5eb;font-size:10px;font-weight:650;letter-spacing:.16em;text-transform:uppercase;animation:ph-fade .9s .05s both cubic-bezier(.16,1,.3,1)}
.ph-eyebrow span{width:24px;height:1px;background:#ff786e}
.ph-title{display:grid;gap:3px;max-width:670px;margin:0;font-family:'Manrope Variable',sans-serif;font-size:clamp(34px,4.3vw,60px);font-weight:650;line-height:1.09;letter-spacing:-.06em;text-wrap:balance}
.ph-line{display:flex;flex-wrap:wrap;column-gap:.24em}
.ph-mask{display:inline-block;overflow:hidden;padding:0 .025em .12em;margin-bottom:-.12em}
.ph-word{display:inline-block;opacity:0;transform:translate3d(0,110%,0) rotateX(-35deg);transform-origin:50% 100%;animation:ph-word .82s cubic-bezier(.16,1,.3,1) forwards;animation-delay:calc(.12s + var(--k)*.105s)}
.ph-accent .ph-word{color:transparent;-webkit-text-fill-color:transparent;background:linear-gradient(100deg,#ff9a8f 4%,#f17b9e 44%,#a77be0 100%);-webkit-background-clip:text;background-clip:text}
.ph-desc{max-width:480px;margin:22px 0 0;color:rgba(250,246,252,.84);font-size:14.5px;line-height:1.85;animation:ph-fade .9s .55s both cubic-bezier(.16,1,.3,1)}
.ph-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px;animation:ph-fade .9s .75s both cubic-bezier(.16,1,.3,1)}
.ph-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 24px;border:1.5px solid transparent;border-radius:10px;font-size:13px;font-weight:700;transition:transform .25s ease,background-color .25s ease,border-color .25s ease}
.ph-btn:hover{transform:translateY(-3px)}
.ph-primary{background:#ff786e;color:#21152f}.ph-primary:hover{background:#ff9189}
.ph-ghost{border-color:rgba(255,255,255,.4);color:#fff}.ph-ghost:hover{border-color:#ff9a8f;background:rgba(255,255,255,.06)}

.ph-object{position:relative;z-index:3;justify-self:center;width:min(40vw,520px);aspect-ratio:1;display:grid;place-items:center;perspective:1400px;transform-style:preserve-3d;animation:ph-settle 1.8s cubic-bezier(.16,1,.3,1) both,ph-breathe 18s 1.8s cubic-bezier(.45,0,.25,1) infinite}
.ph-backlight{position:absolute;inset:13%;border-radius:50%;background:radial-gradient(circle,rgba(255,118,109,.24),rgba(118,80,168,.22) 42%,transparent 72%);filter:blur(35px);animation:ph-pulse 13s ease-in-out infinite}
.ph-halo{position:absolute;border-radius:50%;filter:blur(42px);mix-blend-mode:screen}
.ha{width:59%;height:43%;background:rgba(255,118,109,.23);transform:translate(-19%,24%);animation:ph-ha 18s ease-in-out infinite alternate}
.hb{width:54%;height:54%;background:rgba(137,91,210,.30);transform:translate(20%,-19%);animation:ph-hb 21s ease-in-out infinite alternate}
.ph-orbit{position:absolute;width:88%;height:38%;border:1px solid rgba(255,226,222,.25);border-radius:50%;transform:rotateX(68deg) rotateZ(-24deg);box-shadow:0 0 28px rgba(255,118,109,.09);animation:ph-orb1 48s linear infinite}
.ob{width:72%;height:55%;border-color:rgba(160,117,230,.36);transform:rotateX(68deg) rotateZ(42deg);animation:ph-orb2 57s linear infinite}
.ph-butterfly{position:relative;z-index:3;width:66%;filter:drop-shadow(0 28px 38px rgba(7,2,16,.52)) drop-shadow(0 0 34px rgba(255,118,109,.42));animation:ph-bf 17s cubic-bezier(.45,0,.25,1) infinite;transform-style:preserve-3d}
.ph-butterfly img{display:block;width:100%;height:auto}
.ph-orb{position:relative;z-index:3;width:43%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 32% 25%,rgba(255,255,255,.96),rgba(255,191,185,.8) 7%,rgba(255,118,109,.52) 18%,rgba(118,80,168,.65) 45%,rgba(28,15,45,.95) 72%);box-shadow:inset -25px -25px 45px rgba(8,3,18,.6),inset 12px 10px 25px rgba(255,255,255,.22),0 0 65px rgba(255,118,109,.3),0 45px 70px rgba(8,3,18,.5);animation:ph-orbf 16s cubic-bezier(.45,0,.25,1) infinite}
.ph-orb span{position:absolute;inset:8% 15% 58% 12%;border-radius:50%;background:linear-gradient(120deg,rgba(255,255,255,.7),transparent);filter:blur(9px)}
.ph-orb i{position:absolute;inset:-12%;border:1px solid rgba(255,220,215,.38);border-radius:50%;transform:rotateX(70deg) rotateZ(-22deg)}
.ph-orb b{position:absolute;inset:15%;border:1px solid rgba(185,143,239,.3);border-radius:50%;transform:rotateY(65deg)}
.ph-prism{position:relative;z-index:3;width:42%;height:55%;transform-style:preserve-3d;transform:rotateY(-28deg) rotateX(14deg);animation:ph-prism 19s cubic-bezier(.45,0,.25,1) infinite}
.ph-prism i,.ph-prism span,.ph-prism b{position:absolute;inset:0;clip-path:polygon(50% 0,100% 76%,50% 100%,0 76%);background:linear-gradient(145deg,rgba(255,255,255,.78),rgba(255,118,109,.28) 35%,rgba(118,80,168,.72) 75%,rgba(25,12,39,.9));filter:drop-shadow(0 0 25px rgba(255,118,109,.35))}
.ph-prism span{transform:translateX(25%) scale(.78);opacity:.7;background:linear-gradient(140deg,rgba(183,143,239,.8),rgba(48,26,75,.65))}
.ph-prism b{transform:translateX(-25%) scale(.78);opacity:.65;background:linear-gradient(140deg,rgba(255,118,109,.7),rgba(48,26,75,.75))}
/* Systems : trois anneaux concentriques portant chacun un nœud lumineux, autour d'un cœur */
.ph-nodes{position:relative;z-index:3;width:58%;aspect-ratio:1;animation:ph-orbf 16s cubic-bezier(.45,0,.25,1) infinite}
.ph-nodes i,.ph-nodes span,.ph-nodes b{position:absolute;border:1px solid rgba(255,220,215,.38);border-radius:50%}
.ph-nodes i{inset:0;animation:ph-spin 34s linear infinite}
.ph-nodes span{inset:17%;border-color:rgba(185,143,239,.5);animation:ph-spin 24s linear infinite reverse}
.ph-nodes b{inset:34%;border-color:rgba(255,120,110,.6);animation:ph-spin 15s linear infinite}
.ph-nodes i::after,.ph-nodes span::after,.ph-nodes b::after{content:'';position:absolute;top:-5px;left:50%;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:#ff786e;box-shadow:0 0 18px #ff786e}
.ph-nodes::after{content:'';position:absolute;inset:44%;border-radius:50%;background:radial-gradient(circle,#fff,#ff9a8f 45%,#a77be0);box-shadow:0 0 40px rgba(255,118,109,.7)}
.ph-reflection{position:absolute;bottom:21%;width:45%;height:8%;border-radius:50%;background:rgba(255,118,109,.25);filter:blur(28px);transform:rotateX(70deg);animation:ph-refl 12s ease-in-out infinite}
.ph-caption{position:absolute;bottom:9%;margin:0;color:rgba(255,226,222,.68);font-size:8px;letter-spacing:.3em;text-align:center;white-space:nowrap}.ph-caption span{color:#ff786e;padding:0 7px}

@keyframes ph-word{0%{opacity:0;transform:translate3d(0,110%,0) rotateX(-35deg);filter:blur(7px)}100%{opacity:1;transform:none;filter:blur(0)}}
@keyframes ph-fade{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes ph-settle{from{opacity:0;transform:translate3d(0,18px,0) scale(.9)}to{opacity:1;transform:none}}
@keyframes ph-breathe{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -11px;rotate:1deg}}
@keyframes ph-bf{0%,100%{transform:translate3d(0,0,0) rotateY(-10deg) rotateX(3deg)}25%{transform:translate3d(-11px,-13px,22px) rotateY(5deg) rotateX(-2deg) scale(1.025)}55%{transform:translate3d(9px,8px,12px) rotateY(12deg) rotateX(3deg) scale(.99)}78%{transform:translate3d(-5px,-6px,18px) rotateY(-3deg) rotateX(-2deg) scale(1.015)}}
@keyframes ph-orbf{0%,100%{transform:translate3d(0,0,0) rotateY(-12deg)}50%{transform:translate3d(0,-18px,0) rotateY(15deg)}}
@keyframes ph-prism{0%,100%{transform:rotateY(-28deg) rotateX(14deg) translateY(0)}50%{transform:rotateY(25deg) rotateX(-7deg) translateY(-13px)}}
@keyframes ph-spin{to{transform:rotate(360deg)}}
@keyframes ph-orb1{to{transform:rotateX(68deg) rotateZ(336deg)}}
@keyframes ph-orb2{to{transform:rotateX(68deg) rotateZ(-318deg)}}
@keyframes ph-pulse{0%,100%{opacity:.55;transform:scale(.9)}50%{opacity:1;transform:scale(1.1)}}
@keyframes ph-ha{to{transform:translate(13%,-15%) scale(1.22)}}
@keyframes ph-hb{to{transform:translate(-12%,18%) scale(1.18)}}
@keyframes ph-aur1{to{transform:translate3d(-16%,18%,0) scale(1.14);opacity:.72}}
@keyframes ph-aur2{to{transform:translate3d(22%,-24%,0) scale(1.2);opacity:.8}}
@keyframes ph-rib{to{transform:translate3d(5%,-8%,0) rotate(-10deg) scale(1.08)}}
@keyframes ph-rib2{to{transform:translate3d(-6%,9%,0) rotate(18deg) scale(.9)}}
@keyframes ph-sweep{0%{transform:translateX(-48%) rotate(-8deg);opacity:.08}45%{opacity:.48}100%{transform:translateX(48%) rotate(-8deg);opacity:.12}}
@keyframes ph-core{0%,100%{transform:scale(.88);opacity:.65}50%{transform:scale(1.12);opacity:1}}
@keyframes ph-star{0%{opacity:0;transform:translate3d(0,20px,0)}20%{opacity:.55}80%{opacity:.25}100%{opacity:0;transform:translate3d(16px,-110px,0)}}
@keyframes ph-refl{50%{opacity:.48;transform:rotateX(70deg) scaleX(1.28)}}

@media(max-width:900px){.ph-inner{grid-template-columns:minmax(0,1fr) minmax(240px,.8fr)}.ph-object{width:min(44vw,420px)}}
@media(max-width:650px){.ph{min-height:600px}.ph-inner{display:block;padding-top:24px;padding-bottom:64px}.ph-copy{padding:clamp(36px,8vh,70px) 0 0}.ph-eyebrow{font-size:8px;line-height:1.7}.ph-title{font-size:clamp(32px,8.7vw,44px)}.ph-desc{max-width:370px;font-size:13px}.ph-object{position:absolute;width:min(62vw,280px);right:-6%;bottom:18px;opacity:.5}.ph-caption{display:none}.ph-ribbon{width:160vw;height:65vw}}
</style>
