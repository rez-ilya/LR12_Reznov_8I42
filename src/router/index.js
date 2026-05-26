import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ApiView from '../views/ApiView.vue'
import FormView from '../views/FormView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/api-data', component: ApiView },
  { path: '/form', component: FormView },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
