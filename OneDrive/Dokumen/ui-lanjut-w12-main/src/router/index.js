import { createRouter, createWebHistory } from 'vue-router';
import Todo from '@/views/Todo.vue';
import Completed from '@/views/Completed.vue';

const routes = [
  { path: '/', component: Todo },
  { path: '/completed', component: Completed },
  { path: '/stats', name: 'Stats', component: () => import('@/views/Stats.vue') } // <-- tambahkan di sini
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;