<script lang="ts">
import type { CartItem } from '@/model/cart.model'
import { defineComponent } from 'vue'

export default defineComponent({
  data() {
    return {
      cart: [] as CartItem[],
      total: 0,
    }
  },

  mounted() {
    const state = history.state

    if (state?.cart?.list) {
      this.cart = state.cart.list
      this.total = state.cart.total
    }
  },
  methods: {
    calculateTotal() {
      return (this.total = this.cart.reduce((acc, item) => {
        return acc + item.product.price * item.quantity
      }, 0))
    },

    finishOrder() {
      alert('Compra finalizada com sucesso! 🎉')

      this.cart = []
      this.total = 0

      this.$router.push('/')
    },
  },
})
</script>
<template>
  <main class="p-5">
    <h1 class="text-2xl font-bold">Checkout</h1>

    <div v-if="cart.length > 0">
      <div v-for="item in cart" :key="item.product.id">
        <p>{{ item.product.name }} - {{ item.quantity }}</p>
      </div>

      <h2>Total: R$ {{ calculateTotal() }}</h2>

      <AppButton @click="finishOrder">Finalizar Compra</AppButton>
    </div>

    <div v-else>
      <p>Seu carrinho está vazio 🛒</p>
    </div>
  </main>
</template>
