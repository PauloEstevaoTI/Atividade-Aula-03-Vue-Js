import { useAuthStore } from '@/stores/auth'

export function authorizedGuard(router: any) {
  router.beforeEach((to: any) => {
    if (to.meta?.role?.length > 0) {
      if (to.meta.role.includes(useAuthStore().getRole)) {
        return true
      }
      return false
    }
    return true
  })
}
