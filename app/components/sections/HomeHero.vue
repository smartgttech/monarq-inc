<template>
    <section class="hero section-dark">
      <div class="hero-grid container">
        <div class="hero-copy">
          <p class="eyebrow">Entreprise technologique indépendante</p>
          <h1 class="display">Nous construisons les technologies qui font avancer les entreprises.</h1>
          <p class="lead">MONARQ imagine, développe et exploite des produits numériques et des systèmes conçus pour résoudre des problèmes réels.</p>
          <div class="hero-actions">
            <NuxtLink to="/demander-un-projet" class="button button-primary">Démarrer un projet <span aria-hidden="true">↗</span></NuxtLink>
            <NuxtLink to="/produits" class="button button-secondary">Découvrir nos produits</NuxtLink>
          </div>
        </div>
        <div class="hero-art">
          <div class="orb orb-one"></div>
          <div class="orb orb-two"></div>
          <HeroButterfly />
          <div class="orbit orbit-one"></div>
          <div class="orbit orbit-two"></div>
        </div>
      </div>
      <div class="hero-activities container">
        <NuxtLink v-for="item in activities" :key="item.number" :to="item.link"><span>{{ item.number }}</span>{{ item.name }}</NuxtLink>
      </div>
    </section>
</template>
