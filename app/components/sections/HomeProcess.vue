<template>
    <section class="section section-lavender process-section">
      <div class="container">
        <header v-reveal><p class="eyebrow">Notre méthode</p><h2 class="section-title">De la vision à la réalité.</h2></header>
        <div class="process-grid">
          <article v-for="(step, index) in processSteps" :key="step[1]" v-reveal>
            <div class="process-marker"><span>{{ step[0] }}</span><i v-if="index < processSteps.length - 1"></i></div>
            <h3>{{ step[1] }}</h3><p>{{ step[2] }}</p>
          </article>
        </div>
      </div>
    </section>
</template>
