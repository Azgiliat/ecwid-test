<template>
  <div v-if="products.length" class="products">
    <h2>Products</h2>
    <div class="grid">
      <ProductPreviewCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
  <div v-else class="empty">No products found</div>
</template>

<script setup lang="ts">
import type { ProductResponse } from '@/api/ProductsService.ts';
import ProductPreviewCard from '@/components/productsList/ProductPreviewCard.vue';

defineProps<{
  products: ProductResponse[];
}>();
</script>

<style scoped>
.products {
  padding: var(--sizing-l);
}

h2 {
  margin: var(--sizing-2xl) 0 var(--sizing-l);
  color: var(--color-gray-dark);
}

.empty {
  padding: var(--sizing-4xl);
  font-size: var(--sizing-xl);
  text-align: center;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(var(--sizing-9xl), 1fr));
  gap: var(--sizing-l);
  margin-bottom: var(--sizing-4xl);
}
</style>
