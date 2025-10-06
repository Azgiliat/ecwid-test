<template>
  <div v-if="categories.length" class="categories">
    <h2>Categories</h2>
    <div class="grid">
      <RouterLink
        v-for="category in categories"
        :key="category.id"
        class="card category-card"
        :to="inferCategoryRoute(category.id)"
      >
        <img
          v-if="category.thumbnailUrl"
          :src="category.thumbnailUrl"
          :alt="category.name"
          class="card-image"
        />
        <div class="card-content">
          <h3>{{ category.name }}</h3>
        </div>
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { type RouteLocationRaw, useRoute } from 'vue-router';

import type { CategoriesResponse } from '@/api/CategoriesService.ts';

const props = defineProps<{
  categories: CategoriesResponse['items'];
}>();

const route = useRoute();

const categories = computed(() => props.categories || []);

function inferCategoryRoute(
  categoryId: number,
): RouteLocationRaw<'category-detail'> {
  if (route.name === 'category-detail') {
    return {
      name: 'category-detail',
      params: {
        categoryId: [...route.params.categoryId, categoryId],
      },
    };
  }

  return {
    name: 'category-detail',
    params: {
      categoryId: [categoryId],
    },
  };
}
</script>

<style scoped>
.categories {
  padding: var(--sizing-l);
}

h2 {
  margin: var(--sizing-2xl) 0 var(--sizing-l);
  color: var(--color-gray-dark);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(var(--sizing-9xl), 1fr));
  gap: var(--sizing-l);
  margin-bottom: var(--sizing-4xl);
}

.card {
  overflow: hidden;
  background: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.card:hover {
  box-shadow: 0 4px 12px var(--color-overlay-light);
  transform: translateY(-4px);
}

.category-card {
  cursor: pointer;
}

.card-image {
  width: 100%;
  height: var(--sizing-8xl);
  object-fit: cover;
  cursor: pointer;
}

.card-content {
  padding: var(--sizing-s);
}

.card-content h3 {
  margin: 0 0 var(--sizing-2xs);
  color: var(--color-gray-dark);
  font-size: var(--sizing-xl);
}
</style>
