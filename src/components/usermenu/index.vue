<template>
  <h1 @click="toggle">{{ `Olá ` + authStore.getUser.name }}</h1>
  <Menu ref="menu" :model="items" popup />
</template>
<script lang="ts">
import { defineComponent } from 'vue'
import { useAuthStore } from '@/stores/auth'
import Menu from 'primevue/menu'
export default defineComponent({
  data() {
    return {
      showMenu: false,
      items: [
        { label: 'Settings', icon: 'pi pi-cog' },
        {
          label: 'Logout',
          icon: 'pi pi-sign-out',
          command: () => {
            ;(this.authStore as any)?.logout()
            this.$router.push('/login')
          },
        },
      ],
    }
  },
  setup() {
    const authStore = useAuthStore()
    return {
      authStore,
    }
  },
  methods: {
    toggle(event: Event) {
      ;(this.$refs.menu as any).toggle(event)
    },
  },
  components: {
    // eslint-disable-next-line vue/no-reserved-component-names
    Menu,
  },
})
</script>
