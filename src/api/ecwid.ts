import { CategoriesService } from '@/api/CategoriesService';
import { type GetProductsParams, ProductsService } from '@/api/ProductsService';
import type { PaginationParams } from '@/api/types';

export type {
  CategoryResponse,
  CategoriesResponse,
} from '@/api/CategoriesService';
export type { ProductResponse, ProductsResponse } from '@/api/ProductsService';
export type { PaginationParams, GetProductsParams };
export { CategoriesService, ProductsService };

const STORE_ID = import.meta.env.VITE_ECWID_STORE_ID;
const TOKEN = import.meta.env.VITE_ECWID_TOKEN;
const BASE_URL = `https://app.ecwid.com/api/v3/${STORE_ID}`;

export const categoriesService = new CategoriesService(BASE_URL, TOKEN);
export const productsService = new ProductsService(BASE_URL, TOKEN);
