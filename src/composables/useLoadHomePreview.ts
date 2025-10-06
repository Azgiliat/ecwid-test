import { computed, ref } from 'vue';

import { useGetCategories } from '@/queries/useGetCategories';
import { useGetProducts } from '@/queries/useGetProducts';

export function useLoadHomePreview() {
  const categoriesParams = ref(undefined);
  const productsParams = ref(undefined);

  const {
    data: categoriesData,
    isLoading: categoriesLoading,
    error: categoriesError,
  } = useGetCategories(categoriesParams);

  const {
    data: productsData,
    isLoading: productsLoading,
    error: productsError,
  } = useGetProducts(productsParams);

  const categories = computed(() =>
    categoriesData.value.filter((c) => !c.parentId),
  );
  const error = computed(() => categoriesError.value || productsError.value);
  const loading = computed(
    () => categoriesLoading.value || productsLoading.value,
  );

  return { categories, products: productsData, loading, error };
}
