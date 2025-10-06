import { defineStore } from 'pinia';
import { reactive, readonly } from 'vue';

import type { CategoryResponse } from '@/api/CategoriesService.ts';

export const useCategoriesBreadcrumbsStore = defineStore(
  'categoriesBreadcrumbs',
  () => {
    const categoriesCache = reactive(new Map<string, CategoryResponse>([]));

    function updateCategory(category: CategoryResponse) {
      categoriesCache.set(category.id.toString(), category);
    }

    return {
      categoriesCache: readonly(categoriesCache),
      updateCategory,
    };
  },
);
