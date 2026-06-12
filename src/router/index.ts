import AdminLayout from '@/layout/AdminLayout.vue'
import CustomerLayout from '@/layout/CustomerLayout.vue'
import Home from '@/views/Home.vue'
import ProductDetail from '@/views/ProductDetail.vue'
import Products from '@/views/Products.vue'
import Dashboard from '@/views/admin/Dashboard.vue'
import ProductAdmin from '@/views/admin/ProductAdmin.vue'
import NotFound from '@/views/NotFound.vue'
import History from '@/views/History.vue'
import Checkout from '@/views/Checkout.vue'
import Login from '@/views/Login.vue'
import Register from '@/views/Register.vue'
import { createRouter, createWebHistory, type Router } from 'vue-router'
import { authorizedGuard } from './guards/authorized.guard'
import { authenticatedGuard } from './guards/authenticated.guard'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      component: Login,
      meta: {
        auth: false,
      },
    },
    {
      path: '/register',
      component: Register,
    },
    {
      path: '/',
      component: CustomerLayout,
      children: [
        {
          path: '',
          component: Home,
        },
        {
          path: 'products',
          component: Products,
        },
        {
          path: 'products/:id',
          component: ProductDetail,
          meta: {
            auth: true,
            role: ['CUSTOMER'],
          },
        },
        {
          path: 'history',
          component: History,
          meta: {
            auth: true,
            role: ['CUSTOMER'],
          },
        },
        {
          path: 'checkout',
          component: Checkout,
          meta: {
            auth: true,
            role: ['CUSTOMER'],
          },
        },
      ],
    },
    {
      path: '/admin',
      meta: {
        auth: true,
        role: ['ADMIN'],
      },
      component: AdminLayout,
      children: [
        {
          path: 'dashboard',
          component: Dashboard,
        },
        {
          path: 'products',
          component: ProductAdmin,
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      component: NotFound,
    },
  ],
})

authorizedGuard(router)
authenticatedGuard(router)

export default router
