<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';

import BreadCrumb from '@/components/categoriesBreadcrumbs/BreadCrumb.vue';

const route = useRoute();

const categories = computed(() => {
  if (route.name !== 'category-detail') {
    return [];
  }

  return route.params.categoryId;
});
</script>

<template>
  <div class="category-breadcrumbs">
    <BreadCrumb
      v-for="crumb in categories"
      :id="crumb"
      :key="crumb"
      class="crumb"
    />
  </div>
</template>

<style scoped>
.category-breadcrumbs {
  display: flex;
  gap: var(--sizing-2xs);
}

.crumb {
  position: relative;
  padding-right: var(--sizing-l);
}

.crumb:not(:last-of-type)::after {
  position: absolute;
  top: 50%;
  right: 0;
  transform: translateY(-50%);
  content: '>';
}
</style>
