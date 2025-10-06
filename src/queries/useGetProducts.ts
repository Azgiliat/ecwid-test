import type { Ref } from 'vue';
import { computed } from 'vue';

import { type GetProductsParams, productsService } from '@/api/ecwid';
import { useInfiniteQuery } from '@tanstack/vue-query';

export function useGetProducts(params: Ref<GetProductsParams | undefined>) {
  const { data, ...query } = useInfiniteQuery({
    queryKey: ['products', params],
    queryFn: ({ pageParam = 0 }) =>
      productsService.getProducts({
        ...(params.value || {}),
        offset: pageParam,
        limit: 50,
      }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const nextOffset = (lastPage?.offset || 0) + (lastPage?.count || 0);
      return nextOffset < (lastPage?.total || 0) ? nextOffset : undefined;
    },
  });

  return {
    data: computed(() => data.value?.pages.flatMap((p) => p.items) || []),
    ...query,
  };
}
