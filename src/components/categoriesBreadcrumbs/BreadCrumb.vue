<script setup lang="ts">
import { computed, toRef } from 'vue';
import type { RouteLocationRaw } from 'vue-router';
import { useRoute } from 'vue-router';

import { useGetCategory } from '@/queries/useGetCategory.ts';

const props = defineProps<{
  id: string;
}>();

const route = useRoute();

const { isLoading, data } = useGetCategory(toRef(() => props.id));

const navigateParams = computed<
  RouteLocationRaw<'category-detail' | 'not-found'>
>(() => {
  if (route.name !== 'category-detail') {
    return {
      name: 'not-found',
    };
  }

  const positionInPath = route.params.categoryId.indexOf(props.id);

  if (positionInPath === -1) {
    return {
      name: 'not-found',
    };
  }

  return {
    name: 'category-detail',
    params: {
      categoryId: route.params.categoryId.slice(0, positionInPath + 1),
    },
  };
});
</script>

<template>
  <router-link class="breadcrumb nav-link" :to="navigateParams">
    <span :class="{ skeleton: isLoading && !data }">
      {{ data?.name || '' }}
    </span>
  </router-link>
</template>

<style scoped>
.skeleton {
  width: var(--sizing-8xl);
  height: var(--sizing-2xl);
  background: linear-gradient(
    90deg,
    var(--color-gray-lighter) 25%,
    var(--color-gray-lightest) 50%,
    var(--color-gray-lighter) 75%
  );
  background-size: 200% 100%;
  border-radius: 4px;
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% {
    background-position: 200% 0;
  }

  100% {
    background-position: -200% 0;
  }
}
</style>
