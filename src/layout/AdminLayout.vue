<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  data() {
    return {
      items: [
        { label: 'Dashboard', comand: () => this.$router.push('/admin/') },
        { label: 'Products', comand: () => this.$router.push('/admin/products') },
      ],
    }
  },
})
</script>
<template>
  <div class="flex flex-row min-h-screen">
    <aside class="w-40 bg-amber-800 p-2">
      <ul class="flex flex-col gap-2">
        <li v-for="(item, index) in items" :key="index" @click="item.comand" class="p-3">
          {{ item.label }}
        </li>
      </ul>
    </aside>
    <div class="flex-1 min-h-screen">
      <RouterView />
    </div>
  </div>
</template>
