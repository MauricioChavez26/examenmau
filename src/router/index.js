import { createRouter, createWebHistory } from 'vue-router';
import Formulario from '../views/Formulario.vue'; // <- ruta corregida

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Formulario
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
