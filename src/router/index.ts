import { type Router, createRouter, createWebHistory } from 'vue-router';

import CartPage from '@/pages/CartPage.vue';
import CategoryDetail from '@/pages/CategoryDetail.vue';
import CategoryIndex from '@/pages/CategoryIndex.vue';
import HomePage from '@/pages/HomePage.vue';
import NotFound from '@/pages/NotFound.vue';
import ProductDetail from '@/pages/ProductDetail.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
  },
  {
    path: '/category',
    name: 'category-index',
    component: CategoryIndex,
    children: [
      {
        path: ':categoryId+',
        name: 'category-detail',
        component: CategoryDetail,
      },
    ],
  },
  {
    path: '/product/:id',
    name: 'product-detail',
    component: ProductDetail,
  },
  {
    path: '/cart',
    name: 'cart',
    component: CartPage,
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFound,
  },
];

export const router: Router = createRouter({
  history: createWebHistory(),
  routes,
});
