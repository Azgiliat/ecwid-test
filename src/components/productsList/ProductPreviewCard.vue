<template>
  <div class="card product-card" @click="navigateToProduct">
    <img
      v-if="product.imageUrl || product.thumbnailUrl"
      :src="product.imageUrl || product.thumbnailUrl"
      :alt="product.name"
      class="card-image"
    />
    <div class="card-content">
      <h3 class="clickable">
        {{ product.name }}
      </h3>
      <p class="price">${{ product.price?.toFixed(2) || '0.00' }}</p>
      <BaseButton class="add-btn" @click.stop="handleAddToCart">
        Add to Cart
      </BaseButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

import type { ProductsResponse } from '@/api/ProductsService';
import BaseButton from '@/components/ui/BaseButton.vue';
import { useCartStore } from '@/stores/cart';

const props = defineProps<{
  product: ProductsResponse['items'][number];
}>();

const router = useRouter();
const cart = useCartStore();

function navigateToProduct() {
  router.push({
    name: 'product-detail',
    params: {
      id: props.product.id.toString(),
    },
  });
}

function handleAddToCart() {
  cart.addItem(props.product);
}
</script>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  cursor: pointer;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.card:hover {
  box-shadow: 0 4px 12px var(--color-overlay-light);
  transform: translateY(-4px);
}

.card-image {
  width: 100%;
  height: var(--sizing-8xl);
  object-fit: cover;
}

.card-content {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  padding: var(--sizing-s);
}

.card-content h3 {
  color: var(--color-gray-dark);
  font-size: var(--sizing-xl);
}

.clickable {
  cursor: pointer;
}

.clickable:hover {
  color: var(--color-blue-primary);
}

.price {
  margin: auto 0 var(--sizing-2xs) 0;
  color: var(--color-green-primary);
  font-weight: bold;
  font-size: var(--sizing-l);
}
</style>
