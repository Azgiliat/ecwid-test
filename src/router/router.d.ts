// import the `RouteRecordInfo` type from vue-router to type your routes
import type { RouteRecordInfo } from 'vue-router';

// Define an interface of routes based on src/router/index.ts
export interface RouteNamedMap {
  home: RouteRecordInfo<
    'home',
    '/',
    Record<never, never>,
    Record<never, never>,
    never
  >;
  'category-index': RouteRecordInfo<
    'category-index',
    '/category',
    Record<never, never>,
    Record<never, never>,
    'category-detail'
  >;
  'category-detail': RouteRecordInfo<
    'category-detail',
    '/category/:categoryId+',
    { categoryId: Array<string | number> },
    { categoryId: Array<string> },
    never
  >;
  'product-detail': RouteRecordInfo<
    'product-detail',
    '/product/:id',
    { id: string | number },
    { id: string },
    never
  >;
  cart: RouteRecordInfo<
    'cart',
    '/cart',
    Record<never, never>,
    Record<never, never>,
    never
  >;
  'not-found': RouteRecordInfo<
    'not-found',
    '/:pathMatch(.*)*',
    Record<never, never>,
    Record<never, never>,
    never
  >;
}

// Augment the Vue Router types with this map of routes
declare module 'vue-router' {
  interface TypesConfig {
    RouteNamedMap: RouteNamedMap;
  }
}
