<template>
  <div class="flex flex-col min-h-screen">
    <menu
      class="p-2 flex flex-row items-center justify-between gap-4 border-b-solid border-b border-gray-200"
    >
      <div class="flex gap-4">
        <RouterLink to="/" class="text-lg font-bold">Home</RouterLink>
        <RouterLink to="/products" class="text-lg font-bold">Products</RouterLink>
      </div>
      <RouterLink v-if="!authStore.isAuthenticated" to="/login" class="text-lg font-bold"
        >Login</RouterLink
      >
      <UserMenu v-if="authStore.isAuthenticated" />
    </menu>
    <main class="flex-1">
      <RouterView />
    </main>
  </div>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
import UserMenu from '@/components/usermenu/index.vue'
import { useAuthStore } from '@/stores/auth'
export default defineComponent({
  data() {
    return {
      items: [
        { label: 'Home', value: 'home', comand: () => this.$router.push('/') },
        { label: 'Products', value: 'products', comand: () => this.$router.push('/products') },
      ],
    }
  },
  setup() {
    const authStore = useAuthStore()

    return {
      authStore,
    }
  },

  components: {
    UserMenu,
  },
})
</script>
