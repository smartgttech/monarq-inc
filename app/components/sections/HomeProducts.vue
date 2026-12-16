<template>
    <section class="section section-dark products-section">
      <div class="container">
        <header class="products-heading" v-reveal><div><p class="eyebrow">MONARQ Products</p><h2 class="section-title">Des idées transformées en produits.</h2></div><NuxtLink to="/produits" class="button button-secondary">Voir tous les produits</NuxtLink></header>
        <div class="product-grid">
          <article v-for="product in products" :key="product.name" class="product-card" v-reveal>
            <div class="product-visual" :style="{ '--product-color': product.color }">
              <div class="product-window"><span></span><span></span><span></span><div class="window-panel"></div></div>
            </div>
            <div class="product-info"><div><span class="status">{{ product.status }}</span><h3><NuxtLink :to="`/produits/${product.slug}`">{{ product.name }}</NuxtLink></h3></div><span class="category">{{ product.category }}</span></div>
          </article>
        </div>
      </div>
    </section>
</template>
