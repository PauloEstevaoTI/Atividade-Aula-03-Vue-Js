<template>
  <main class="flex flex-col items-center justify-center min-h-screen">
    <h1 class="text-4xl font-bold mb-4">{{ 'Não encontrado 404' }}</h1>
    <AppButton :label="'Voltar para a página inicial'" @click="goBack" />
  </main>
</template>
<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'NotFound',

  methods: {
    goBack() {
      this.$router.push('/')
    },
  },
})
</script>
