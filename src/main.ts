import { createPinia } from 'pinia';
import { createApp } from 'vue';

import App from '@/App.vue';
import '@/assets/css/colors.css';
import '@/assets/css/sizing.css';
import '@/assets/main.css';
import { router } from '@/router';
import {
  QueryClient,
  VueQueryPlugin,
  type VueQueryPluginOptions,
} from '@tanstack/vue-query';

const pinia = createPinia();

const queryClient = new QueryClient();
const vueQueryOptions: VueQueryPluginOptions = { queryClient };

createApp(App)
  .use(pinia)
  .use(router)
  .use(VueQueryPlugin, vueQueryOptions)
  .mount('#app');
