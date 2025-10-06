<template>
  <div class="category-detail-page">
    <div v-if="isLoading" class="loading">Loading...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <template v-else-if="data">
      <CategoriesList :categories="subcategories" />
      <ProductsListByCategory v-if="categoryId" :category-id="categoryId" />
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, toRef } from 'vue';
import { useRoute } from 'vue-router';

import CategoriesList from '@/components/CategoriesList.vue';
import ProductsListByCategory from '@/components/productsList/ProductsListByCategory.vue';
import { useGetCategories } from '@/queries/useGetCategories.ts';
import { useGetCategory } from '@/queries/useGetCategory';

const route = useRoute();

const categoryId = computed(() => {
  if (route.name === 'category-detail') {
    return route.params.categoryId.at(-1);
  }

  return undefined;
});
const { isLoading, error, data } = useGetCategory(categoryId);
const { data: subcategories } = useGetCategories(
  toRef(() => ({
    parent: categoryId.value,
  })),
);
</script>

<style scoped>
.category-detail-page {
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
