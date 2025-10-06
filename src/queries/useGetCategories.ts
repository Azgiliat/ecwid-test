import type { Ref } from 'vue';
import { computed } from 'vue';

import type { CategoriesParams } from '@/api/CategoriesService';
import { categoriesService } from '@/api/ecwid';
import { useInfiniteQuery } from '@tanstack/vue-query';

export function useGetCategories(
  params: Ref<CategoriesParams | undefined>,
  enabled?: Ref<boolean>,
) {
  const { data, ...query } = useInfiniteQuery({
    queryKey: ['categories', params],
    queryFn: ({ pageParam = 0 }) =>
      categoriesService.getCategories({
        ...(params.value || {}),
        offset: pageParam,
        limit: 50,
      }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const nextOffset = (lastPage?.offset || 0) + (lastPage?.count || 0);
      return nextOffset < (lastPage?.total || 0) ? nextOffset : undefined;
    },
    enabled,
  });

  return {
    data: computed(() => data.value?.pages.flatMap((p) => p.items) || []),
    ...query,
  };
}
