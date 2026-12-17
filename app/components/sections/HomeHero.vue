<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
const { locale } = useSitePreferences()
const activeScene = ref(0)
let timer: ReturnType<typeof setInterval> | undefined
const scenes = computed(() => locale.value === 'fr' ? [
  { eyebrow: 'L’indépendance de penser · La précision de construire', title: 'Nous donnons forme', accent: 'à vos ambitions.', subtitle: 'Nous transformons les intuitions en expériences claires, utiles et mémorables.', object: 'butterfly', note: 'IMAGINER AVEC INTENTION' },
  { eyebrow: 'Du sens avant la technologie', title: 'Nous créons', accent: 'ce qui vous ressemble.', subtitle: 'Nous révélons le potentiel de vos idées avec justesse, exigence et caractère.', object: 'orb', note: 'DONNER DU SENS AUX IDÉES' },
  { eyebrow: 'La vision devient matière', title: 'Nous construisons', accent: 'pour aller plus loin.', subtitle: 'Nous réunissons stratégie, design et technologie pour faire avancer vos projets.', object: 'prism', note: 'CONSTRUIRE POUR DURER' },
  { eyebrow: 'Le mouvement ne s’arrête pas', title: 'Nous faisons évoluer', accent: 'les possibles.', subtitle: 'Nous concevons des solutions qui grandissent avec vos ambitions et le monde qui change.', object: 'butterfly', note: 'OUVRIR DE NOUVELLES VOIES' }
] : [
  { eyebrow: 'Independent thinking · Precision in every build', title: 'We give shape', accent: 'to your ambitions.', subtitle: 'We turn early ideas into clear, useful and memorable experiences.', object: 'butterfly', note: 'IMAGINE WITH INTENT' },
  { eyebrow: 'Meaning before technology', title: 'We create', accent: 'what feels like you.', subtitle: 'We reveal the potential of your ideas with clarity, craft and character.', object: 'orb', note: 'GIVE IDEAS MEANING' },
  { eyebrow: 'Vision becomes tangible', title: 'We build', accent: 'for what comes next.', subtitle: 'We bring strategy, design and technology together to move your projects forward.', object: 'prism', note: 'BUILD TO LAST' },
  { eyebrow: 'Progress never stands still', title: 'We evolve', accent: 'what is possible.', subtitle: 'We design solutions that grow with your ambitions and a changing world.', object: 'butterfly', note: 'OPEN NEW POSSIBILITIES' }
])
const current = computed(() => scenes.value[activeScene.value]!)
const titleWords = computed(() => current.value.title.split(/\s+/))
const accentWords = computed(() => current.value.accent.split(/\s+/))
function nextScene() { activeScene.value = (activeScene.value + 1) % scenes.value.length }
onMounted(() => { timer = setInterval(nextScene, 7200) })
onUnmounted(() => { if (timer) clearInterval(timer) })
</script>

<template>
  <section class="hero section-dark" aria-labelledby="home-title">
    <div class="hero-cinema" aria-hidden="true">
      <div class="cinema-aurora aurora-one" /><div class="cinema-aurora aurora-two" />
      <div class="cinema-lens" /><div class="cinema-grain" />
      <div class="cinema-beam beam-one" /><div class="cinema-beam beam-two" />
      <div class="cinema-aura aura-violet" /><div class="cinema-aura aura-coral" />
      <div class="cinema-floor" />
      <div class="cinema-particles"><i v-for="n in 22" :key="n" :style="{ '--i': n, left: `${(n * 37) % 100}%`, top: `${(n * 19) % 92}%` }" /></div>
    </div>
    <div class="hero-inner container">
      <div class="hero-copy">
        <Transition name="scene-copy" mode="out-in">
          <div :key="activeScene" class="scene-copy">
            <p class="hero-eyebrow"><span />{{ current.eyebrow }}</p>
            <h1 id="home-title" class="hero-title">
              <span class="title-line">
                <span v-for="(word, index) in titleWords" :key="`t-${activeScene}-${index}`" class="title-word" :style="{ '--word-index': index }">{{ word }}</span>
              </span>
              <span class="title-line title-accent">
                <span v-for="(word, index) in accentWords" :key="`a-${activeScene}-${index}`" class="title-word" :style="{ '--word-index': titleWords.length + index }">{{ word }}</span>
              </span>
            </h1>
            <p class="hero-description">{{ current.subtitle }}</p>
          </div>
        </Transition>
        <div class="discover-check"><span>✓</span>{{ locale === 'fr' ? 'Faites défiler pour découvrir notre univers' : 'Scroll to explore our world' }}</div>
      </div>

      <div class="hero-object" :class="`object-${current.object}`" aria-hidden="true">
        <div class="object-backlight" /><div class="object-halo halo-a" /><div class="object-halo halo-b" />
        <div class="object-orbit orbit-a" /><div class="object-orbit orbit-b" />
        <div v-if="current.object === 'butterfly'" class="object-butterfly"><img src="/brand/monarq-butterfly.svg" alt="" width="360" height="300"></div>
        <div v-else-if="current.object === 'orb'" class="object-orb"><span /><i /><b /></div>
        <div v-else class="object-prism"><i /><span /><b /></div>
        <div class="object-reflection" />
        <p class="object-caption">MONARQ <span>·</span> {{ current.note }}</p>
      </div>

      <a class="hero-discover" href="#notre-approche">
        <span>{{ locale === 'fr' ? 'Découvrir MONARQ' : 'Discover MONARQ' }}</span>
        <Icon name="mdi:arrow-down" size="16" />
      </a>

      <div class="hero-bottom">
        <div class="scene-progress"><span>{{ String(activeScene + 1).padStart(2, '0') }}</span><i><b :key="activeScene" /></i><span>04</span></div>
        <p>{{ locale === 'fr' ? 'Des idées au réel. Avec intention.' : 'From ideas to reality. With intention.' }}</p>
        <div class="scene-dots" aria-label="Hero scenes">
          <button v-for="(scene, index) in scenes" :key="index" :aria-label="`Scene ${index + 1}`" :aria-current="activeScene === index ? 'true' : undefined" @click="activeScene = index" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero{position:relative;isolation:isolate;height:100svh;min-height:560px;overflow:hidden;padding:64px 0 0;background:var(--midnight);color:#fff}
.hero-inner{position:relative;z-index:2;height:100%;min-height:0;display:flex;flex-direction:column;justify-content:center;padding-top:22px;padding-bottom:82px}
.hero-cinema{position:absolute;inset:0;overflow:hidden;pointer-events:none;background:radial-gradient(ellipse at 72% 42%,rgba(118,80,168,.28),transparent 42%),linear-gradient(118deg,#21152f 0%,#301a4b 52%,#241432 100%)}
.cinema-aurora{position:absolute;inset:-35%;pointer-events:none;filter:blur(58px);mix-blend-mode:screen;will-change:transform,opacity}
.aurora-one{background:conic-gradient(from 210deg at 66% 42%,transparent 0deg,rgba(126,83,190,.0) 38deg,rgba(150,104,220,.23) 76deg,transparent 118deg,rgba(255,118,109,.13) 170deg,transparent 220deg);animation:aurora-flow 24s cubic-bezier(.45,0,.55,1) infinite alternate}
.aurora-two{background:conic-gradient(from 20deg at 38% 60%,transparent 0deg,rgba(255,118,109,.0) 45deg,rgba(255,118,109,.19) 82deg,transparent 132deg,rgba(130,87,194,.17) 190deg,transparent 245deg);animation:aurora-flow-reverse 31s cubic-bezier(.45,0,.55,1) infinite alternate}
.cinema-lens{position:absolute;inset:-20%;background:linear-gradient(112deg,transparent 34%,rgba(255,255,255,.025) 44%,rgba(255,196,190,.09) 48%,rgba(255,255,255,.018) 52%,transparent 62%);transform:translateX(-45%) rotate(-8deg);animation:lens-sweep 18s cubic-bezier(.4,0,.2,1) infinite}

.cinema-grain{position:absolute;inset:-50%;opacity:.035;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.92' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.32'/%3E%3C/svg%3E");animation:grain-shift 8s ease-in-out infinite alternate}
.cinema-beam{position:absolute;width:65vw;height:100vh;top:-20%;filter:blur(45px);opacity:.13;transform-origin:top center}
.beam-one{right:2%;background:linear-gradient(180deg,rgba(255,118,109,.7),transparent 70%);clip-path:polygon(45% 0,57% 0,100% 100%,0 100%);animation:beam-sweep 18s ease-in-out infinite alternate}
.beam-two{right:18%;background:linear-gradient(180deg,rgba(160,117,230,.8),transparent 75%);clip-path:polygon(46% 0,55% 0,100% 100%,0 100%);animation:beam-sweep 23s ease-in-out infinite alternate-reverse}
.cinema-aura{position:absolute;border-radius:50%;filter:blur(85px);mix-blend-mode:screen;will-change:transform,opacity}
.aura-violet{width:48vw;height:48vw;max-width:650px;max-height:650px;right:4%;top:5%;background:radial-gradient(circle,rgba(142,91,211,.48),rgba(118,80,168,.08) 55%,transparent 72%);animation:aura-violet 16s ease-in-out infinite alternate}
.aura-coral{width:35vw;height:35vw;max-width:480px;max-height:480px;right:27%;bottom:-24%;background:radial-gradient(circle,rgba(255,118,109,.34),transparent 68%);animation:aura-coral 13s ease-in-out infinite alternate}
.cinema-floor{position:absolute;left:20%;right:0;bottom:-34%;height:56%;transform:perspective(500px) rotateX(68deg);transform-origin:top;background:repeating-linear-gradient(90deg,rgba(255,255,255,.035) 0 1px,transparent 1px 95px),repeating-linear-gradient(0deg,rgba(255,255,255,.045) 0 1px,transparent 1px 70px);mask-image:linear-gradient(to bottom,rgba(0,0,0,.65),transparent 75%);animation:floor-glow 9s ease-in-out infinite alternate}
.cinema-particles{position:absolute;inset:0}.cinema-particles i{position:absolute;width:2px;height:2px;border-radius:50%;background:#ffd5d0;box-shadow:0 0 12px 2px rgba(255,118,109,.45);opacity:0;animation:particle-rise calc(8s + var(--i)*.31s) linear infinite;animation-delay:calc(var(--i)*-.7s)}
.hero-copy{position:relative;z-index:5;width:min(650px,54%);padding:0 0 58px 2.5%}
.scene-copy{min-height:290px}.hero-eyebrow{display:flex;align-items:center;gap:11px;margin:0 0 24px;color:#e1d5eb;font-size:10px;font-weight:650;letter-spacing:.16em;text-transform:uppercase}.hero-eyebrow span{width:24px;height:1px;background:var(--coral)}
.hero-title{display:grid;justify-items:start;max-width:670px;margin:0;font-family:'Manrope Variable',sans-serif;font-size:clamp(38px,4.7vw,62px);font-weight:650;line-height:1.08;letter-spacing:-.065em;text-wrap:balance}.hero-title .title-line{display:flex;flex-wrap:wrap;column-gap:.22em}
.hero-title .title-accent{background:linear-gradient(100deg,#ff9a8f 4%,#f17b9e 44%,#a77be0 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.title-word{display:inline-block;opacity:0;transform:translate3d(0,18px,0);filter:blur(5px);animation:word-arrive .78s cubic-bezier(.16,1,.3,1) forwards;animation-delay:calc(var(--word-index)*.105s + .08s);will-change:transform,opacity,filter}
.hero-description{max-width:440px;margin:21px 0 0;color:rgba(250,246,252,.82);font-size:14px;line-height:1.85}
.hero-discover{position:absolute;z-index:8;left:50%;bottom:88px;transform:translateX(-50%);display:inline-flex;align-items:center;gap:20px;min-height:44px;margin:0;padding:0 18px;border:1px solid rgba(255,255,255,.6);border-radius:2px;color:#fff;font-size:11px;font-weight:650;letter-spacing:.02em;transition:background .3s,border-color .3s,transform .3s}.hero-discover:hover{background:rgba(255,255,255,.12);border-color:var(--coral);transform:translate(-50%,-2px)}.hero-discover :deep(svg){color:var(--coral);animation:arrow-nudge 1.8s ease-in-out infinite}
.discover-check{display:flex;align-items:center;gap:9px;margin-top:13px;color:rgba(255,255,255,.64);font-size:10px;letter-spacing:.02em}.discover-check span{display:grid;place-items:center;width:14px;height:14px;border:1px solid rgba(255,118,109,.7);border-radius:50%;color:#ff9a8f;font-size:9px}
.hero-object{position:absolute;z-index:1;right:1%;top:43%;width:min(47vw,610px);aspect-ratio:1;transform:translateY(-50%);perspective:1200px;display:grid;place-items:center;animation:object-enter 1.6s cubic-bezier(.2,.75,.25,1) both}
.object-backlight{position:absolute;inset:14%;border-radius:50%;background:radial-gradient(circle,rgba(255,118,109,.2),rgba(118,80,168,.18) 42%,transparent 72%);filter:blur(30px);animation:backlight-pulse 8s ease-in-out infinite}
.object-halo{position:absolute;border-radius:50%;filter:blur(35px);mix-blend-mode:screen}.halo-a{width:58%;height:44%;background:rgba(255,118,109,.2);transform:translate(-19%,24%);animation:halo-drift 12s ease-in-out infinite alternate}.halo-b{width:54%;height:54%;background:rgba(137,91,210,.28);transform:translate(20%,-19%);animation:halo-drift 15s ease-in-out infinite alternate-reverse}
.object-orbit{position:absolute;width:88%;height:38%;border:1px solid rgba(255,226,222,.24);border-radius:50%;transform:rotateX(68deg) rotateZ(-24deg);box-shadow:0 0 22px rgba(255,118,109,.08);animation:orbit-spin 25s linear infinite}.orbit-b{width:72%;height:55%;border-color:rgba(160,117,230,.34);transform:rotateX(68deg) rotateZ(42deg);animation:orbit-spin-reverse 31s linear infinite}
.object-butterfly{position:relative;z-index:3;width:64%;filter:drop-shadow(0 28px 38px rgba(7,2,16,.58)) drop-shadow(0 0 34px rgba(255,118,109,.4));animation:butterfly-cinema 11s ease-in-out infinite}.object-butterfly img{display:block;width:100%;height:auto;animation:butterfly-light 9s ease-in-out infinite alternate}
.object-orb{position:relative;z-index:3;width:43%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 32% 25%,rgba(255,255,255,.96),rgba(255,191,185,.8) 7%,rgba(255,118,109,.52) 18%,rgba(118,80,168,.65) 45%,rgba(28,15,45,.95) 72%);box-shadow:inset -25px -25px 45px rgba(8,3,18,.6),inset 12px 10px 25px rgba(255,255,255,.22),0 0 65px rgba(255,118,109,.3),0 45px 70px rgba(8,3,18,.5);animation:orb-float 9s ease-in-out infinite}.object-orb span{position:absolute;inset:8% 15% 58% 12%;border-radius:50%;background:linear-gradient(120deg,rgba(255,255,255,.7),transparent);filter:blur(9px)}.object-orb i{position:absolute;inset:-12%;border:1px solid rgba(255,220,215,.38);border-radius:50%;transform:rotateX(70deg) rotateZ(-22deg)}.object-orb b{position:absolute;inset:15%;border:1px solid rgba(185,143,239,.3);border-radius:50%;transform:rotateY(65deg)}
.object-prism{position:relative;z-index:3;width:42%;height:55%;transform-style:preserve-3d;transform:rotateY(-28deg) rotateX(14deg);animation:prism-turn 12s ease-in-out infinite}.object-prism i,.object-prism span,.object-prism b{position:absolute;inset:0;clip-path:polygon(50% 0,100% 76%,50% 100%,0 76%);background:linear-gradient(145deg,rgba(255,255,255,.78),rgba(255,118,109,.28) 35%,rgba(118,80,168,.72) 75%,rgba(25,12,39,.9));border:1px solid rgba(255,255,255,.45);filter:drop-shadow(0 0 25px rgba(255,118,109,.35))}.object-prism span{transform:translateX(25%) scale(.78);opacity:.7;background:linear-gradient(140deg,rgba(183,143,239,.8),rgba(48,26,75,.65))}.object-prism b{transform:translateX(-25%) scale(.78);opacity:.65;background:linear-gradient(140deg,rgba(255,118,109,.7),rgba(48,26,75,.75))}
.object-reflection{position:absolute;bottom:21%;width:45%;height:8%;border-radius:50%;background:rgba(255,118,109,.25);filter:blur(28px);transform:rotateX(70deg);animation:reflection-breathe 7s ease-in-out infinite}
.object-caption{position:absolute;bottom:9%;margin:0;color:rgba(255,226,222,.64);font-size:8px;letter-spacing:.3em;text-align:center}.object-caption span{color:var(--coral);padding:0 7px}
.hero-bottom{position:absolute;z-index:5;left:0;right:0;bottom:0;display:flex;align-items:center;min-height:62px;border-top:1px solid rgba(255,255,255,.13)}.scene-progress{display:flex;align-items:center;gap:10px;color:#ff9a8f;font-size:9px;letter-spacing:.14em}.scene-progress i{width:66px;height:1px;background:rgba(255,255,255,.25);overflow:hidden}.scene-progress b{display:block;width:100%;height:1px;background:var(--coral);transform-origin:left;animation:progress-run 7.2s linear}.hero-bottom p{margin:0 0 0 26px;color:rgba(255,255,255,.62);font-size:10px}.scene-dots{display:flex;gap:8px;margin-left:auto}.scene-dots button{width:18px;height:3px;padding:0;border:0;background:rgba(255,255,255,.28);cursor:pointer;transition:background .3s,width .3s}.scene-dots button[aria-current=true]{width:34px;background:var(--coral)}
.scene-copy-enter-active,.scene-copy-leave-active{transition:opacity .85s cubic-bezier(.22,1,.36,1),transform .85s cubic-bezier(.22,1,.36,1),filter .85s ease}.scene-copy-enter-from{opacity:0;transform:translateY(22px);filter:blur(5px)}.scene-copy-leave-to{opacity:0;transform:translateY(-14px);filter:blur(4px)}
@keyframes word-arrive{to{opacity:1;transform:translate3d(0,0,0);filter:blur(0)}}@keyframes aurora-flow{to{transform:translate3d(5%,3%,0) rotate(18deg) scale(1.08);opacity:.82}}@keyframes aurora-flow-reverse{to{transform:translate3d(-4%,-2%,0) rotate(-16deg) scale(1.12);opacity:.72}}@keyframes lens-sweep{0%,12%{transform:translateX(-55%) rotate(-8deg);opacity:0}35%{opacity:.8}72%,100%{transform:translateX(55%) rotate(-8deg);opacity:0}}@keyframes object-enter{from{opacity:0;transform:translate(35px,-46%) scale(.92)}to{opacity:1;transform:translate(0,-50%) scale(1)}}@keyframes butterfly-cinema{0%,100%{transform:translate3d(0,0,0) rotateY(-13deg) rotateX(5deg) scale(1)}25%{transform:translate3d(-17px,-12px,35px) rotateY(8deg) rotateX(-4deg) scale(1.04)}55%{transform:translate3d(10px,14px,10px) rotateY(18deg) rotateX(4deg) scale(.98)}78%{transform:translate3d(-7px,-7px,25px) rotateY(-4deg) rotateX(-3deg) scale(1.025)}}@keyframes butterfly-light{0%{filter:hue-rotate(0) brightness(.94) saturate(1.1)}50%{filter:hue-rotate(17deg) brightness(1.24) saturate(1.25)}100%{filter:hue-rotate(-13deg) brightness(1.04) saturate(1.4)}}@keyframes orb-float{0%,100%{transform:translateY(0) rotateY(-12deg)}50%{transform:translateY(-24px) rotateY(18deg)}}@keyframes prism-turn{0%,100%{transform:rotateY(-28deg) rotateX(14deg) translateY(0)}50%{transform:rotateY(28deg) rotateX(-8deg) translateY(-17px)}}@keyframes orbit-spin{to{transform:rotateX(68deg) rotateZ(336deg)}}@keyframes orbit-spin-reverse{to{transform:rotateX(68deg) rotateZ(-318deg)}}@keyframes backlight-pulse{0%,100%{opacity:.55;transform:scale(.86)}50%{opacity:1;transform:scale(1.13)}}@keyframes halo-drift{to{transform:translate(15%,-18%) scale(1.3)}}@keyframes aura-violet{to{transform:translate(-18%,18%) scale(1.2);opacity:.8}}@keyframes aura-coral{to{transform:translate(24%,-30%) scale(1.25);opacity:.8}}@keyframes beam-sweep{to{transform:translateX(-15%) rotate(9deg);opacity:.23}}@keyframes floor-glow{to{opacity:.7;filter:brightness(1.5)}}@keyframes reflection-breathe{50%{opacity:.45;transform:rotateX(70deg) scaleX(1.3)}}@keyframes particle-rise{0%{opacity:0;transform:translate3d(0,25px,0) scale(.5)}20%{opacity:.65}80%{opacity:.3}100%{opacity:0;transform:translate3d(20px,-120px,0) scale(1.2)}}@keyframes grain-shift{0%{transform:translate(0,0)}100%{transform:translate(-2%,1%)}}@keyframes arrow-nudge{0%,100%{transform:translateY(-2px)}50%{transform:translateY(3px)}}@keyframes progress-run{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@media(max-width:900px){.hero-copy{width:58%;padding-left:0}.hero-object{right:-4%;width:49vw;opacity:.92}.hero-title{font-size:clamp(36px,5.2vw,54px)}}
@media(max-height:720px) and (min-width:651px){.hero-inner{padding-top:8px;padding-bottom:70px}.hero-copy{padding-bottom:38px}.scene-copy{min-height:245px}.hero-title{font-size:clamp(34px,4vw,52px)}.hero-object{width:min(42vw,500px)}.hero-discover{bottom:74px}.hero-bottom{min-height:52px}}
@media(max-width:650px){.hero{height:100svh;min-height:560px;padding-top:60px}.hero-inner{height:100%;min-height:0;padding-top:26px;padding-bottom:112px}.hero-copy{width:100%;padding:0 0 0}.scene-copy{min-height:250px}.hero-eyebrow{max-width:300px;font-size:8px;line-height:1.7}.hero-title{max-width:470px;font-size:clamp(35px,9.5vw,48px)}.hero-description{max-width:370px;font-size:13px}.hero-object{top:auto;bottom:105px;right:-7%;width:min(58vw,280px);transform:none;opacity:.72}.object-caption{bottom:5%;font-size:7px}.hero-discover{bottom:78px;min-height:40px;white-space:nowrap}.hero-bottom{min-height:54px}.hero-bottom p{display:none}.scene-progress i{width:42px}.scene-dots{gap:6px}}
@media(min-width:1500px){.hero-title{font-size:68px}.hero-object{width:700px}}
@media(prefers-reduced-motion:reduce){.cinema-aurora,.cinema-lens,.cinema-grain,.cinema-beam,.cinema-floor,.cinema-particles i,.hero-object,.object-backlight,.object-halo,.object-orbit,.object-butterfly,.object-butterfly img,.object-orb,.object-prism,.object-reflection,.title-word,.scene-progress b{animation:none!important;transition:none!important}.title-word{opacity:1;transform:none;filter:none}}
</style>

<style>
html[data-theme="light"] .hero-cinema{background:radial-gradient(ellipse at 73% 43%,rgba(118,80,168,.24),transparent 39%),linear-gradient(118deg,#f7f5f9 0%,#e8e1ef 52%,#f3edf6 100%)}
html[data-theme="light"] .cinema-aurora{opacity:.52}
html[data-theme="light"] .cinema-lens{opacity:.42}
html[data-theme="light"] .cinema-grain{opacity:.055}
html[data-theme="light"] .hero-eyebrow{color:#563875}
html[data-theme="light"] .hero-description{color:rgba(33,21,47,.82)}
html[data-theme="light"] .hero-discover{color:#301a4b;border-color:rgba(48,26,75,.55)}
html[data-theme="light"] .hero-discover:hover{background:rgba(48,26,75,.08);border-color:#e96f75}
html[data-theme="light"] .discover-check{color:rgba(33,21,47,.72)}
html[data-theme="light"] .hero-bottom{border-color:rgba(33,21,47,.17)}
html[data-theme="light"] .hero-bottom p{color:rgba(33,21,47,.68)}
html[data-theme="light"] .scene-progress{color:#8e3f55}
html[data-theme="light"] .scene-progress i{background:rgba(33,21,47,.2)}
html[data-theme="light"] .scene-dots button{background:rgba(33,21,47,.25)}
html[data-theme="light"] .scene-dots button[aria-current="true"]{background:#e96f75}
html[data-theme="light"] .object-caption{color:rgba(48,26,75,.68)}
</style>
