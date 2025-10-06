import type { Ref } from 'vue';
import { computed } from 'vue';

import { productsService } from '@/api/ecwid';
import { useQuery } from '@tanstack/vue-query';

export function useGetProduct(productId: Ref<string | undefined>) {
  return useQuery({
    queryKey: ['product', productId],
    queryFn: () =>
      productId.value
        ? productsService.getProduct(productId.value)
        : Promise.resolve(undefined),
    enabled: computed(() => !!productId.value),
  });
}
