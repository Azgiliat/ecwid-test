<template>
  <header class="app-header">
    <div class="header-content">
      <router-link to="/" class="logo">
        <h1>🛒 Ecwid shop</h1>
      </router-link>
      <nav class="nav">
        <router-link to="/cart" class="nav-link cart-link">
          <span class="cart-icon">🛒</span>
          <span v-if="cart.itemCount > 0" class="cart-badge">
            {{ cart.itemCount }}
          </span>
          Cart
        </router-link>
      </nav>
      <CategoriesBreadcrumbs
        v-if="needToShowCategoriesBreadcrumbs"
        class="breadcrumbs"
      />
    </div>
  </header>
  <main class="main-content">
    <router-view />
  </main>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';

import CategoriesBreadcrumbs from '@/components/categoriesBreadcrumbs/CategoriesBreadcrumbs.vue';
import { useCartStore } from '@/stores/cart';

const route = useRoute();

const cart = useCartStore();

const needToShowCategoriesBreadcrumbs = computed(
  () => route.name === 'category-detail',
);
</script>

<style>
.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  color: var(--color-white);
  background-color: var(--color-blue-primary);
  box-shadow: 0 2px 4px var(--color-overlay-light);

  .breadcrumbs {
    flex-basis: 100%;
    flex-shrink: 0;
    margin-top: var(--sizing-2xs);
  }
}

.header-content {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  max-width: var(--sizing-15xl);
  margin: 0 auto;
  padding: var(--sizing-s) var(--sizing-l);
}

.logo {
  color: var(--color-white);
  text-decoration: none;
}

.logo h1 {
  font-weight: 600;
  font-size: var(--sizing-xl);
}

.nav {
  display: flex;
  gap: var(--sizing-l);
  align-items: center;
}

.nav-link {
  display: flex;
  gap: var(--sizing-2xs);
  align-items: center;
  padding: var(--sizing-2xs) var(--sizing-m);
  color: var(--color-white);
  font-weight: 500;
  text-decoration: none;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.nav-link:hover {
  background-color: var(--color-white-alpha-10);
}

.cart-link {
  position: relative;
}

.cart-icon {
  font-size: var(--sizing-l);
}

.cart-badge {
  position: absolute;
  top: -5px;
  right: -5px;
  min-width: var(--sizing-l);
  padding: 2px 6px;
  color: var(--color-white);
  font-weight: bold;
  font-size: var(--sizing-xs);
  text-align: center;
  background-color: var(--color-red-primary);
  border-radius: 50%;
}

.main-content {
  flex: 1;
  width: 100%;
  max-width: var(--sizing-15xl);
  margin: 0 auto;
}
</style>
