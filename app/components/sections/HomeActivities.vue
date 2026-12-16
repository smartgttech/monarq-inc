<template>
    <section class="section activities-section">
      <div class="container">
        <header class="section-heading" v-reveal><p class="eyebrow">Nos activités</p><h2 class="section-title">Trois métiers.<br>Une seule exigence.</h2></header>
        <div class="activities-grid">
          <article v-for="item in activities" :key="item.name" class="activity-card" v-reveal>
            <div class="activity-top"><span>{{ item.number }}</span><div class="activity-glyph" :class="item.type"></div></div>
            <h3>{{ item.name }}</h3>
            <p class="activity-lead">{{ item.text }}</p>
            <p>{{ item.detail }}</p>
            <NuxtLink :to="item.link" class="text-link">Découvrir <span>↗</span></NuxtLink>
          </article>
        </div>
      </div>
    </section>
</template>
