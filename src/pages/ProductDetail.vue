<template>
  <div class="product-detail">
    <div v-if="isLoading" class="loading">Loading...</div>
    <div v-else-if="error" class="error">Failed to load product</div>

    <div v-else-if="data" class="product-container">
      <button class="btn btn-back" @click="goBack">← Back</button>

      <div class="product-content">
        <div class="product-image-section">
          <img
            v-if="data.imageUrl || data.thumbnailUrl"
            :src="data.imageUrl || data.thumbnailUrl"
            :alt="data.name"
            class="product-image"
          />
        </div>

        <div class="product-info">
          <h2>{{ data.name }}</h2>
          <div class="price">${{ data.price?.toFixed(2) || '0.00' }}</div>
          <div v-if="data.description" class="description">
            {{ data.description }}
          </div>
          <BaseButton class="add-to-cart-btn" @click="addToCart">
            Add to Cart
          </BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import BaseButton from '@/components/ui/BaseButton.vue';
import { useGetProduct } from '@/queries/useGetProduct.ts';
import { useCartStore } from '@/stores/cart.ts';

const router = useRouter();
const route = useRoute();
const cart = useCartStore();

const productId = computed(() => {
  if (route.name === 'product-detail') {
    return route.params.id;
  }

  return undefined;
});
const { data, isLoading, error } = useGetProduct(productId);

function addToCart() {
  if (data.value) {
    cart.addItem(data.value);
  }
}

function goBack() {
  router.back();
}
</script>

<style scoped>
.product-detail {
  max-width: var(--sizing-13xl);
  margin: 0 auto;
  padding: var(--sizing-l);
}

.loading,
.error {
  padding: var(--sizing-4xl);
  font-size: var(--sizing-xl);
  text-align: center;
}

.error {
  color: var(--color-red-primary);
}

.btn-back {
  margin-bottom: var(--sizing-l);
  color: var(--color-white);
  background-color: var(--color-gray-medium);
}

.btn-back:hover {
  background-color: var(--color-gray-medium-hover);
}

.product-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--sizing-4xl);
  margin-top: var(--sizing-l);
}

@media (width <= 768px) {
  .product-content {
    grid-template-columns: 1fr;
  }
}

.product-image-section {
  display: flex;
  align-items: flex-start;
  justify-content: center;
}

.product-image {
  width: 100%;
  max-width: var(--sizing-10xl);
  border-radius: 8px;
  box-shadow: 0 2px 8px var(--color-overlay-light);
}

.product-info h1 {
  margin: 0 0 var(--sizing-l);
  color: var(--color-gray-dark);
  font-size: var(--sizing-3xl);
}

.price {
  margin: var(--sizing-l) 0;
  color: var(--color-green-primary);
  font-weight: bold;
  font-size: var(--sizing-2xl);
}

.description {
  margin: var(--sizing-l) 0;
  color: var(--color-gray-darker);
  line-height: 1.6;
}

.btn {
  padding: var(--sizing-2xs) var(--sizing-l);
  font-weight: 500;
  font-size: var(--sizing-s);
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.add-to-cart-btn {
  margin-top: var(--sizing-l);
}
</style>
