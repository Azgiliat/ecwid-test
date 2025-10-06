import type { Ref } from 'vue';

import { categoriesService } from '@/api/ecwid';
import { useQuery } from '@tanstack/vue-query';

export function useGetCategory(categoryId: Ref<string | undefined>) {
  return useQuery({
    queryKey: ['category', categoryId],
    queryFn: () => {
      if (categoryId.value) {
        return categoriesService.getCategory(categoryId.value);
      }
      return Promise.resolve(undefined);
    },
  });
}
