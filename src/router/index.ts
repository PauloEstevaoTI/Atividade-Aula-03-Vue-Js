import AdminLayout from '@/layout/AdminLayout.vue'
import CustomerLayout from '@/layout/CustomerLayout.vue'
import Home from '@/views/Home.vue'
import ProductDetail from '@/views/ProductDetail.vue'
import Products from '@/views/Products.vue'
import Dashboard from '@/views/admin/Dashboard.vue'
import ProductAdmin from '@/views/admin/ProductAdmin.vue'
import Checkout from '@/views/Checkout.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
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
            role: ['customer'],
          },
        },
        {
          path: 'checkout',
          component: Checkout,
          meta: {
            auth: true,
            role: ['customer'],
          },
        },
      ],
    },
    {
      path: '/admin',
      meta: {
        auth: true,
        role: ['admin'],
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
  ],
})

router.beforeEach((to) => {
  if (to?.meta?.auth) {
    const token = {
      isAuth: true,
      role: 'customer',
    }
    if (token.isAuth) {
      const roles = to.meta.role as string[]
      if (roles.some((role) => role === token.role)) return true
      else return 'login'
    } else {
      return 'login'
    }
  } else {
    return true
  }
})

export default router
