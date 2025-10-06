<template>
  <div class="home-page">
    <div v-if="loading" class="loading">Loading...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <CategoriesList v-else :categories="categories" />
    <ProductsList :products="products" />
  </div>
</template>

<script setup lang="ts">
import CategoriesList from '@/components/CategoriesList.vue';
import ProductsList from '@/components/productsList/ProductsList.vue';
import { useLoadHomePreview } from '@/composables/useLoadHomePreview.ts';

const { categories, loading, error, products } = useLoadHomePreview();
</script>

<style scoped>
.home-page {
  padding: 20px;
}

.loading,
.error {
  padding: 40px;
  font-size: 18px;
  text-align: center;
}

.error {
  color: #d32f2f;
}
</style>
