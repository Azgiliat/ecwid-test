<script setup lang="ts">
import { toRef } from 'vue';

import ProductsList from '@/components/productsList/ProductsList.vue';
import { useGetProducts } from '@/queries/useGetProducts.ts';

const props = defineProps<{
  categoryId: string;
}>();

const { isLoading, data } = useGetProducts(
  toRef(() => ({
    category: props.categoryId,
  })),
);
</script>

<template>
  <p v-if="isLoading" class="loading">Loading...</p>
  <ProductsList v-else :products="data" />
</template>
