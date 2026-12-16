<template>
    <section class="section section-light expertise-section">
      <div class="container">
        <header class="section-heading" v-reveal><p class="eyebrow">Expertises techniques</p><h2 class="section-title">Une expertise qui couvre tout le cycle de vie d'un produit.</h2></header>
        <div class="expertise-grid">
          <div v-for="(expertise, index) in expertises" :key="expertise" class="expertise-item" v-reveal>
            <span>{{ String(index + 1).padStart(2, '0') }}</span><h3>{{ expertise }}</h3><span class="plus">+</span>
          </div>
        </div>
      </div>
    </section>
</template>
