import { useAuthStore } from '@/stores/auth'

export function authenticatedGuard(router: any) {
  router.beforeEach((to: any) => {
    if (to.meta.auth) {
      if (!useAuthStore().isAuthenticated) {
        return '/login'
      }
    }
    return true
  })
}
