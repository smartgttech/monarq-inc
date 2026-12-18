<script setup lang="ts">
/**
 * HomePhilosophy — section « Notre approche » (landing page)
 *
 * Structure (de haut en bas) :
 *  1. En-tête : sur-titre + grand titre (plus compact qu'avant)
 *  2. Contenu : texte d'introduction + bénéfices | 3 principes numérotés
 *  3. Illustration SVG « du problème à la solution » (3 vignettes)
 *
 * Choix techniques :
 *  - Textes FR/EN centralisés dans `copy` (même logique que le hero).
 *  - SVG inline : thémables (clair/sombre), sans requête réseau, textes en HTML
 *    (donc traduisibles, sélectionnables et lus par les lecteurs d'écran).
 *  - Aucune bibliothèque d'animation : transitions CSS déclenchées par la
 *    directive v-reveal (classe `is-visible`).
 */
const { locale } = useSitePreferences()

const copy = {
  fr: {
    eyebrow: 'Notre approche',
    // Le titre est découpé en deux lignes : la 2e reçoit le dégradé de marque.
    title: 'La technologie comme outil de résolution des problèmes',
    lineA: 'La technologie comme outil',
    lineB: 'de résolution des problèmes',
    intro: [
      'Chez MONARQ, chaque projet part d’un besoin réel : une tâche trop longue, des outils qui ne communiquent pas, une information introuvable. Nous commençons par comprendre ce qui bloque.',
      'Puis nous unissons stratégie, conception et ingénierie pour construire une solution simple à utiliser, fiable au quotidien et capable d’évoluer avec votre activité.'
    ],
    benefitsLabel: 'Ce que cela change pour vous',
    benefits: ['Gain de temps', 'Moins d’erreurs', 'Données fiables', 'Évolutivité'],
    cta: 'Découvrir nos expertises',
    pillars: [
      { n: '01', title: 'Partir du réel', text: 'Nous observons les usages avant de dessiner la moindre interface : qui utilise l’outil, à quel moment, et ce qui le ralentit.' },
      { n: '02', title: 'Simplifier avant d’ajouter', text: 'Chaque fonctionnalité doit justifier sa présence. Moins d’écrans et d’étapes, c’est plus d’adoption et moins d’erreurs.' },
      { n: '03', title: 'Construire pour durer', text: 'Architecture évolutive, code maintenable, documentation claire : la solution reste utile quand votre activité grandit.' }
    ],
    storyLabel: 'Du problème à la solution',
    stories: [
      { tag: 'Le constat', title: 'Des outils qui ne se parlent pas', text: 'Tâches en double, informations dispersées, retards qui s’accumulent.' },
      { tag: 'Notre travail', title: 'Comprendre, puis concevoir', text: 'Nous cartographions le besoin et dessinons la solution la plus simple.' },
      { tag: 'Le résultat', title: 'Un système clair et connecté', text: 'Une plateforme unique, des données à jour et une activité qui avance.' }
    ]
  },
  en: {
    eyebrow: 'Our approach',
    title: 'Technology as a tool for solving problems',
    lineA: 'Technology as a tool',
    lineB: 'for solving problems',
    intro: [
      'At MONARQ, every project starts with a real need: a task that takes too long, tools that do not talk to each other, information nobody can find. We begin by understanding what is getting in the way.',
      'Then we bring strategy, design and engineering together to build a solution that is simple to use, reliable every day and ready to grow with your business.'
    ],
    benefitsLabel: 'What it changes for you',
    benefits: ['Time saved', 'Fewer errors', 'Reliable data', 'Room to grow'],
    cta: 'Explore our expertise',
    pillars: [
      { n: '01', title: 'Start from reality', text: 'We observe real usage before drawing a single screen: who uses the tool, when, and what slows them down.' },
      { n: '02', title: 'Simplify before adding', text: 'Every feature has to earn its place. Fewer screens and steps mean higher adoption and fewer mistakes.' },
      { n: '03', title: 'Build to last', text: 'Scalable architecture, maintainable code, clear documentation: the solution stays useful as your business grows.' }
    ],
    storyLabel: 'From problem to solution',
    stories: [
      { tag: 'The problem', title: 'Tools that do not talk', text: 'Duplicated tasks, scattered information, delays that pile up.' },
      { tag: 'Our work', title: 'Understand, then design', text: 'We map the need and design the simplest solution that works.' },
      { tag: 'The result', title: 'A clear, connected system', text: 'One platform, up-to-date data and a business that keeps moving.' }
    ]
  }
} as const

const c = computed(() => copy[locale.value])
// Découpage en mots pour l'animation d'apparition du titre (comme dans le hero).
const lineAWords = computed(() => c.value.lineA.split(' '))
const lineBWords = computed(() => c.value.lineB.split(' '))
</script>

<template>
  <section id="notre-approche" class="approach" aria-labelledby="approach-title">
    <!-- Halos décoratifs statiques (aucune animation permanente : bon pour la performance) -->
    <div class="ap-glow ap-glow-a" aria-hidden="true" />
    <div class="ap-glow ap-glow-b" aria-hidden="true" />

    <div class="container ap-inner">
      <!-- 1 · EN-TÊTE DE SECTION ------------------------------------------------>
      <header class="ap-head" v-reveal>
        <p class="ap-eyebrow"><span />{{ c.eyebrow }}</p>
        <!-- aria-label = titre complet ; les mots animés sont masqués aux lecteurs d'écran -->
        <h2 id="approach-title" class="ap-title" :aria-label="c.title">
          <span class="ap-line" aria-hidden="true">
            <span v-for="(word, i) in lineAWords" :key="`a-${i}`" class="w-mask"><span class="word" :style="{ '--w': i }">{{ word }}</span></span>
          </span>
          <span class="ap-line ap-accent" aria-hidden="true">
            <span v-for="(word, i) in lineBWords" :key="`b-${i}`" class="w-mask"><span class="word" :style="{ '--w': i + lineAWords.length }">{{ word }}</span></span>
          </span>
        </h2>
      </header>

      <!-- 2 · CONTENU : texte + principes ---------------------------------------->
      <div class="ap-body">
        <div class="ap-copy" v-reveal>
          <p v-for="(paragraph, i) in c.intro" :key="i">{{ paragraph }}</p>

          <p class="ap-benefits-label">{{ c.benefitsLabel }}</p>
          <ul class="ap-benefits">
            <li v-for="benefit in c.benefits" :key="benefit"><Icon name="mdi:check" size="14" />{{ benefit }}</li>
          </ul>

          <NuxtLink to="/expertises" class="ap-link">{{ c.cta }} <Icon name="mdi:arrow-top-right" size="16" /></NuxtLink>
        </div>

        <ol class="ap-pillars">
          <li v-for="(pillar, i) in c.pillars" :key="pillar.n" v-reveal :style="{ '--d': i }">
            <span class="ap-num">{{ pillar.n }}</span>
            <div>
              <h3>{{ pillar.title }}</h3>
              <p>{{ pillar.text }}</p>
            </div>
          </li>
        </ol>
      </div>

      <!-- 3 · ILLUSTRATION SVG : du problème à la solution ----------------------->
      <div class="ap-story">
        <p class="ap-story-label">{{ c.storyLabel }}</p>
        <ol class="story">
          <li v-for="(story, i) in c.stories" :key="story.tag" class="story-item" v-reveal :style="{ '--d': i }">
            <div class="story-art">
              <!-- Vignette 1 — LE CONSTAT : outils isolés, liens rompus, retards -->
              <svg v-if="i === 0" viewBox="0 0 320 200" aria-hidden="true" focusable="false">
                <g transform="rotate(-6 66 59)">
                  <rect class="s-card" x="24" y="30" width="84" height="58" rx="8" />
                  <path class="s-bar" d="M24 42v-4a8 8 0 0 1 8-8h68a8 8 0 0 1 8 8v4z" />
                  <circle class="s-coral-f" cx="33" cy="36" r="2" />
                  <rect class="s-ln" x="34" y="52" width="52" height="4" rx="2" />
                  <rect class="s-ln" x="34" y="62" width="36" height="4" rx="2" />
                  <rect class="s-ln" x="34" y="72" width="46" height="4" rx="2" />
                </g>
                <g transform="rotate(5 252 50)">
                  <rect class="s-card" x="210" y="24" width="84" height="52" rx="8" />
                  <path class="s-bar" d="M210 36v-4a8 8 0 0 1 8-8h68a8 8 0 0 1 8 8v4z" />
                  <rect class="s-ln" x="222" y="58" width="9" height="12" rx="2" />
                  <rect class="s-ln" x="238" y="50" width="9" height="20" rx="2" />
                  <rect class="s-coral-f" x="254" y="62" width="9" height="8" rx="2" />
                  <rect class="s-ln" x="270" y="46" width="9" height="24" rx="2" />
                </g>
                <g transform="rotate(-3 165 148)">
                  <rect class="s-card" x="120" y="120" width="90" height="56" rx="8" />
                  <path class="s-bar" d="M120 132v-4a8 8 0 0 1 8-8h74a8 8 0 0 1 8 8v4z" />
                  <rect class="s-ln" x="130" y="142" width="58" height="4" rx="2" />
                  <rect class="s-ln" x="130" y="152" width="40" height="4" rx="2" />
                  <rect class="s-ln" x="130" y="162" width="50" height="4" rx="2" />
                  <circle class="s-coral-f" cx="206" cy="122" r="10" />
                  <rect x="205" y="116" width="2" height="7" rx="1" fill="#21152f" />
                  <circle cx="206" cy="127" r="1.3" fill="#21152f" />
                </g>
                <g transform="rotate(7 264 148)">
                  <path class="s-note" d="M236 120h56v42l-14 14h-42z" />
                  <path class="s-ln" d="M278 176v-14h14z" />
                  <path class="s-coral-s" d="M246 134h30M246 144h22M246 154h26" />
                </g>
                <circle class="s-clock" cx="159" cy="56" r="15" />
                <path class="s-coral-s" d="M159 56V46M159 56l7 4" />
                <!-- Liens rompus entre les outils (pointillés + croix) -->
                <path class="s-broken" d="M104 66C122 80 128 96 140 112" />
                <path class="s-coral-s" d="M118 84l10 10m0-10l-10 10" />
                <path class="s-broken" d="M214 70C200 88 196 100 188 116" />
                <path class="s-coral-s" d="M198 87l10 10m0-10l-10 10" />
              </svg>

              <!-- Vignette 2 — NOTRE TRAVAIL : cadrage, maquette, ciblage du besoin -->
              <svg v-else-if="i === 1" viewBox="0 0 320 200" aria-hidden="true" focusable="false">
                <defs>
                  <pattern id="ap-grid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="var(--s-stroke)" stroke-width=".5" /></pattern>
                </defs>
                <rect width="320" height="200" fill="url(#ap-grid)" opacity=".45" />
                <rect class="s-card" x="64" y="28" width="192" height="124" rx="10" />
                <path class="s-bar" d="M64 44v-6a10 10 0 0 1 10-10h172a10 10 0 0 1 10 10v6z" />
                <circle class="s-coral-f" cx="76" cy="36" r="2.2" /><circle class="s-violet-f" cx="85" cy="36" r="2.2" />
                <rect class="s-soft-f" x="74" y="56" width="36" height="86" rx="5" />
                <rect class="s-soft-f" x="120" y="56" width="60" height="38" rx="5" />
                <rect class="s-soft-f" x="188" y="56" width="58" height="38" rx="5" />
                <!-- bloc encore « en cours de dessin » -->
                <rect class="s-dash" x="120" y="102" width="126" height="40" rx="5" />
                <!-- crayon -->
                <g transform="translate(206 146) rotate(-35)">
                  <path class="s-coral-f" d="M0 0l16-6v12z" />
                  <rect class="s-violet-f" x="16" y="-6" width="54" height="12" />
                  <rect class="s-soft-f" x="70" y="-6" width="10" height="12" rx="2" />
                </g>
                <!-- loupe : ciblage du besoin réel -->
                <circle class="s-lens" cx="60" cy="150" r="20" />
                <path class="s-violet-s" d="M75 165l16 16" />
                <path class="s-coral-s" d="M52 150h16M60 142v16" />
                <path class="s-coral-s" d="M284 40v10M279 45h10M36 62v8M32 66h8" />
              </svg>

              <!-- Vignette 3 — LE RÉSULTAT : plateforme unique, données qui progressent -->
              <svg v-else viewBox="0 0 320 200" aria-hidden="true" focusable="false">
                <path class="s-link" d="M33 52H48M290 164L272 150M34 164L48 150" />
                <circle class="s-violet-f" cx="26" cy="52" r="7" />
                <circle class="s-violet-f" cx="296" cy="168" r="7" />
                <circle class="s-coral-f" cx="28" cy="168" r="6" />
                <rect class="s-card" x="48" y="28" width="224" height="140" rx="12" />
                <path class="s-bar" d="M48 44v-4a12 12 0 0 1 12-12h200a12 12 0 0 1 12 12v4z" />
                <circle class="s-coral-f" cx="60" cy="36" r="2.2" /><circle class="s-violet-f" cx="69" cy="36" r="2.2" /><circle class="s-ln" cx="78" cy="36" r="2.2" />
                <rect class="s-soft-f" x="56" y="54" width="28" height="106" rx="6" />
                <rect class="s-violet-f" x="62" y="62" width="16" height="6" rx="3" />
                <rect class="s-ln" x="62" y="76" width="16" height="6" rx="3" /><rect class="s-ln" x="62" y="90" width="16" height="6" rx="3" /><rect class="s-ln" x="62" y="104" width="16" height="6" rx="3" />
                <!-- indicateurs -->
                <rect class="s-soft-f" x="96" y="54" width="52" height="30" rx="6" /><rect class="s-soft-f" x="156" y="54" width="52" height="30" rx="6" /><rect class="s-soft-f" x="216" y="54" width="52" height="30" rx="6" />
                <rect class="s-ln" x="104" y="62" width="22" height="4" rx="2" /><rect class="s-violet-f" x="104" y="71" width="32" height="6" rx="3" />
                <rect class="s-ln" x="164" y="62" width="22" height="4" rx="2" /><rect class="s-violet-f" x="164" y="71" width="28" height="6" rx="3" />
                <rect class="s-ln" x="224" y="62" width="22" height="4" rx="2" /><rect class="s-coral-f" x="224" y="71" width="34" height="6" rx="3" />
                <!-- histogramme (les barres « poussent » à l'apparition) -->
                <rect class="s-soft-f" x="96" y="94" width="172" height="66" rx="6" />
                <rect class="bar s-violet-f" :style="{ '--i': 0 }" x="108" y="134" width="10" height="18" rx="2" />
                <rect class="bar s-violet-f" :style="{ '--i': 1 }" x="128" y="126" width="10" height="26" rx="2" />
                <rect class="bar s-violet-f" :style="{ '--i': 2 }" x="148" y="130" width="10" height="22" rx="2" />
                <rect class="bar s-violet-f" :style="{ '--i': 3 }" x="168" y="116" width="10" height="36" rx="2" />
                <rect class="bar s-violet-f" :style="{ '--i': 4 }" x="188" y="108" width="10" height="44" rx="2" />
                <rect class="bar s-coral-f" :style="{ '--i': 5 }" x="208" y="100" width="10" height="52" rx="2" />
                <path class="trend" pathLength="1" d="M113 124L133 114L153 118L173 104L193 96L213 88L250 78" />
                <circle class="s-coral-f" cx="272" cy="30" r="15" />
                <path d="M265 30l5 5 9-10" fill="none" stroke="#21152f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <p class="story-tag"><b>{{ String(i + 1).padStart(2, '0') }}</b>{{ story.tag }}</p>
            <h3>{{ story.title }}</h3>
            <p class="story-text">{{ story.text }}</p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ───────────── Thème : sombre par défaut, surcharge pour le mode clair ───────────── */
.approach {
  --ap-bg-1: #2a1a40; --ap-bg-2: #21152f;
  --ap-ink: #f7f5f9; --ap-muted: #cdc3d6; --ap-accent: #ff9a8f;
  --ap-line: rgba(247,245,249,.13); --ap-card: rgba(255,255,255,.045); --ap-art: rgba(33,21,47,.55);
  --ap-grad: linear-gradient(100deg,#ff9a8f 4%,#f17b9e 44%,#a77be0 100%);
  /* variables des illustrations SVG */
  --s-card: rgba(255,255,255,.07); --s-stroke: rgba(247,245,249,.38); --s-soft: rgba(167,123,224,.28);
  --s-coral: #ff786e; --s-violet: #a77be0; --s-note: rgba(255,120,110,.22);
  position: relative; isolation: isolate; overflow: hidden;
  padding: clamp(72px, 9vw, 112px) 0;
  /* l'en-tête fixe fait 64 px : évite que l'ancre #notre-approche passe dessous */
  scroll-margin-top: 64px;
  color: var(--ap-ink);
  background: linear-gradient(180deg, var(--ap-bg-1), var(--ap-bg-2));
}
/* Halos : écho discret des aurores du hero */
.ap-glow { position: absolute; z-index: -1; border-radius: 50%; filter: blur(70px); pointer-events: none; }
.ap-glow-a { top: -18%; right: -8%; width: 46vw; max-width: 640px; aspect-ratio: 1; background: radial-gradient(circle, rgba(151,101,220,.28), transparent 70%); }
.ap-glow-b { bottom: -22%; left: -10%; width: 38vw; max-width: 520px; aspect-ratio: 1; background: radial-gradient(circle, rgba(255,119,111,.16), transparent 70%); }

/* ───────────── 1 · En-tête ───────────── */
.ap-head { max-width: 760px; margin-bottom: clamp(36px, 5vw, 56px); }
.ap-eyebrow { display: flex; align-items: center; gap: 11px; margin: 0 0 20px; color: var(--ap-accent); font-size: 10px; font-weight: 650; letter-spacing: .16em; text-transform: uppercase; }
.ap-eyebrow span { width: 24px; height: 1px; background: #ff786e; }
.ap-title { display: grid; gap: 2px; margin: 0; font-family: 'Manrope Variable', sans-serif; font-size: clamp(26px, 3.1vw, 41px); font-weight: 650; line-height: 1.14; letter-spacing: -.05em; text-wrap: balance; }
.ap-line { display: flex; flex-wrap: wrap; column-gap: .24em; }
.w-mask { display: inline-block; overflow: hidden; padding: 0 .025em .12em; margin-bottom: -.12em; }
.word { display: inline-block; transition: transform .85s cubic-bezier(.16,1,.3,1) calc(.08s + var(--w) * .08s), opacity .6s ease calc(.08s + var(--w) * .08s); }
.ap-accent .word { color: transparent; -webkit-text-fill-color: transparent; background: var(--ap-grad); -webkit-background-clip: text; background-clip: text; }
/* État « avant apparition » uniquement si le JS a posé .reveal : sans JS, le titre reste visible */
.reveal:not(.is-visible) .word { opacity: 0; transform: translate3d(0, 110%, 0); }

/* ───────────── 2 · Contenu ───────────── */
.ap-body { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(36px, 6vw, 96px); padding-top: clamp(28px, 4vw, 44px); border-top: 1px solid var(--ap-line); }
.ap-copy p { margin: 0 0 16px; max-width: 460px; color: var(--ap-muted); font-size: 15px; line-height: 1.75; }
.ap-copy .ap-benefits-label { margin-top: 28px; color: var(--ap-ink); font-family: 'Manrope Variable', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
.ap-benefits { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 28px; padding: 0; list-style: none; }
.ap-benefits li { display: inline-flex; align-items: center; gap: 6px; padding: 7px 12px; border: 1px solid var(--ap-line); border-radius: 999px; background: var(--ap-card); color: var(--ap-ink); font-size: 12px; font-weight: 600; }
.ap-benefits li :deep(svg) { color: #ff786e; }
.ap-link { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; color: var(--ap-ink); font-size: 13px; font-weight: 700; border-bottom: 1px solid #ff786e; transition: gap .25s ease, color .25s ease; }
.ap-link:hover { gap: 13px; color: var(--ap-accent); }
.ap-link :deep(svg) { color: #ff786e; }

.ap-pillars { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--ap-line); }
.ap-pillars li { display: grid; grid-template-columns: 52px 1fr; gap: 18px; padding: 26px 0; border-bottom: 1px solid var(--ap-line); }
.ap-num { color: var(--ap-accent); font-family: 'Manrope Variable', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: .08em; padding-top: 5px; }
.ap-pillars h3 { margin: 0 0 8px; font-size: 18px; font-weight: 650; letter-spacing: -.02em; }
.ap-pillars p { margin: 0; max-width: 560px; color: var(--ap-muted); font-size: 14px; line-height: 1.7; }

/* ───────────── 3 · Illustration : du problème à la solution ───────────── */
.ap-story { margin-top: clamp(48px, 7vw, 88px); }
.ap-story-label { display: flex; align-items: center; gap: 11px; margin: 0 0 22px; color: var(--ap-muted); font-size: 10px; font-weight: 650; letter-spacing: .16em; text-transform: uppercase; }
.ap-story-label::before { content: ''; width: 24px; height: 1px; background: var(--ap-line); }
.story { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 22px; margin: 0; padding: 0; list-style: none; }
.story-item { position: relative; padding: 14px 14px 22px; border: 1px solid var(--ap-line); border-radius: 16px; background: var(--ap-card); transition: transform .35s cubic-bezier(.16,1,.3,1), border-color .3s ease; }
.story-art { margin-bottom: 18px; overflow: hidden; border-radius: 10px; background: var(--ap-art); }
.story-art svg { display: block; width: 100%; height: auto; }
.story-tag { display: flex; align-items: center; gap: 9px; margin: 0 8px 8px; color: var(--ap-accent); font-size: 10px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; }
.story-tag b { color: var(--ap-muted); font-weight: 600; }
.story-item h3 { margin: 0 8px 6px; font-size: 16px; font-weight: 650; letter-spacing: -.02em; }
.story-text { margin: 0 8px; color: var(--ap-muted); font-size: 13px; line-height: 1.65; }
/* Flèche entre deux vignettes (desktop) */
.story-item:not(:last-child)::after { content: ''; position: absolute; top: 34%; right: -22px; z-index: 2; width: 22px; height: 22px; border-radius: 50%; background: #ff786e; }
.story-item:not(:last-child)::before { content: ''; position: absolute; top: calc(34% + 7px); right: -15px; z-index: 3; width: 6px; height: 6px; border-top: 2px solid #21152f; border-right: 2px solid #21152f; transform: rotate(45deg); }
@media (hover: hover) { .story-item:hover { transform: translateY(-5px); border-color: rgba(255,120,110,.45); } }

/* Éléments de dessin SVG (couleurs pilotées par les variables du thème) */
.s-card { fill: var(--s-card); stroke: var(--s-stroke); stroke-width: 1.2; }
.s-bar, .s-soft-f { fill: var(--s-soft); }
.s-ln { fill: var(--s-stroke); opacity: .5; }
.s-coral-f { fill: var(--s-coral); }
.s-violet-f { fill: var(--s-violet); }
.s-note { fill: var(--s-note); stroke: var(--s-coral); stroke-width: 1.2; }
.s-clock { fill: var(--s-card); stroke: var(--s-coral); stroke-width: 2; }
.s-lens { fill: var(--s-card); stroke: var(--s-violet); stroke-width: 4; fill-opacity: .8; }
.s-coral-s, .s-violet-s, .s-broken, .s-link, .s-dash, .trend { fill: none; stroke-linecap: round; stroke-linejoin: round; }
.s-coral-s { stroke: var(--s-coral); stroke-width: 2; }
.s-violet-s { stroke: var(--s-violet); stroke-width: 6; }
.s-broken { stroke: var(--s-coral); stroke-width: 1.6; stroke-dasharray: 3 6; }
.s-link { stroke: var(--s-violet); stroke-width: 1.6; }
.s-dash { stroke: var(--s-violet); stroke-width: 1.6; stroke-dasharray: 5 5; }
.trend { stroke: var(--s-coral); stroke-width: 2.4; stroke-dasharray: 1; stroke-dashoffset: 0; transition: stroke-dashoffset 1.3s cubic-bezier(.45,0,.25,1) .5s; }
.bar { transform-box: fill-box; transform-origin: bottom; transition: transform .9s cubic-bezier(.16,1,.3,1) calc(.3s + var(--i) * .09s); }
/* Avant apparition : barres basses et courbe non tracée (seulement si v-reveal est actif) */
.reveal:not(.is-visible) .bar { transform: scaleY(.1); }
.reveal:not(.is-visible) .trend { stroke-dashoffset: 1; }

/* ───────────── Responsive ───────────── */
@media (max-width: 1023px) {
  .ap-body { grid-template-columns: 1fr; gap: 36px; }
  .ap-copy p { max-width: 640px; }
  .story { gap: 16px; }
  .story-item:not(:last-child)::after { right: -19px; }
  .story-item:not(:last-child)::before { right: -12px; }
  .story-item h3 { font-size: 15px; }
}
@media (max-width: 767px) {
  .ap-title { font-size: clamp(24px, 7.4vw, 32px); }
  .ap-copy p { font-size: 14px; }
  .ap-pillars li { grid-template-columns: 38px 1fr; gap: 12px; padding: 22px 0; }
  .story { grid-template-columns: 1fr; gap: 28px; }
  /* Flèche orientée vers le bas entre deux vignettes empilées */
  .story-item:not(:last-child)::after { top: auto; right: auto; bottom: -25px; left: calc(50% - 11px); }
  .story-item:not(:last-child)::before { top: auto; right: auto; bottom: -17px; left: calc(50% - 4px); transform: rotate(135deg); }
}

/* Accessibilité : mouvement réduit → états finaux immédiats, aucune transition */
@media (prefers-reduced-motion: reduce) {
  .word, .bar, .trend, .story-item, .ap-link { transition: none !important; }
  .reveal:not(.is-visible) .word { opacity: 1; transform: none; }
  .reveal:not(.is-visible) .bar { transform: none; }
  .reveal:not(.is-visible) .trend { stroke-dashoffset: 0; }
}
</style>

<!-- Mode clair : bloc NON scopé, car le compilateur CSS déplaçait les variables sur <html>
     quand la règle était écrite avec :global() dans le bloc scoped. -->
<style>
html[data-theme='light'] .approach {
  --ap-bg-1: #f7f5f9; --ap-bg-2: #efeaf4;
  --ap-ink: #21152f; --ap-muted: #5f5668; --ap-accent: #b8433a;
  --ap-line: rgba(33,21,47,.13); --ap-card: #fff; --ap-art: #f3eff7;
  --ap-grad: linear-gradient(100deg,#d9473c 0%,#b8407e 46%,#7650a8 100%);
  --s-card: #fff; --s-stroke: rgba(33,21,47,.42); --s-soft: rgba(118,80,168,.16);
  --s-coral: #ff786e; --s-violet: #7650a8; --s-note: rgba(255,120,110,.2);
}
html[data-theme='light'] .approach .ap-glow { opacity: .55; }
</style>
