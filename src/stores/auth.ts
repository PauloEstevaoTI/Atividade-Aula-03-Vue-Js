import { User } from '@/model/user.model'
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')!) : new User(),
    accessToken: localStorage.getItem('accessToken') as string | null,
    refreshToken: localStorage.getItem('refreshToken') as string | null,
  }),
  getters: {
    getUser(state) {
      return state.user
    },
    getEmail(state) {
      return state.user?.email ?? 'No email available'
    },
    getRole(state): 'ADMIN' | 'CUSTOMER' | null {
      return state.user?.role ?? 'No role available'
    },
    isAuthenticated(state): boolean {
      return !!state.accessToken
    },
  },
  actions: {
    setUser(user: User) {
      localStorage.setItem('user', JSON.stringify(user))
      this.user = user
    },
    setAccessToken(token: string) {
      localStorage.setItem('accessToken', token)
      this.accessToken = token
    },
    setRefreshToken(token: string) {
      localStorage.setItem('refreshToken', token)
      this.refreshToken = token
    },
    logout() {
      localStorage.removeItem('user')
      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')

      this.user = new User()
      this.accessToken = null
      this.refreshToken = null
    },
  },
})
