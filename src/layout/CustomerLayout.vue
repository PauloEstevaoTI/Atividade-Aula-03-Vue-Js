<template>
  <div class="flex flex-col min-h-screen">
    <menu class="p-4 flex flex-row items-center gap-4">
      <RouterLink to="/" class="text-lg font-bold">Home</RouterLink>
      <RouterLink to="/products" class="text-lg font-bold">Products</RouterLink>
    </menu>
    <main class="flex-1">
      <RouterView />
    </main>
  </div>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  data() {
    return {
      items: [
        { label: 'Home', value: 'home', comand: () => this.$router.push('/') },
        { label: 'Products', value: 'products', comand: () => this.$router.push('/products') },
      ],
    }
  },
})
</script>
