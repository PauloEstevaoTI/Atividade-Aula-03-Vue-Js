<template>
  <!-- <article>
    <h1>{{ product.name }}</h1>

    <p>Preço: R$ {{ product.price?.toFixed(2).replace('.', ',') }}</p>
    <p>Categoria: {{ product.category.name }}</p>
  </article>

  <button @click="addToCart(product)">Adicionar ao carrinho</button>
  <button @click="removeFromCart(product)">Remover do carrinho</button>
  <button @click="deleteFromCart(product)">Excluir do carrinho</button> -->

  <Card style="width: 100%; min-width: 200px; max-width: 220px">
    <template #header>
      <img :src="'https://picsum.photos/200/100'" class="w-full object-cover" />
    </template>

    <template #title>
      {{ product.name }}
    </template>

    <template #content>
      <p>Preço: R$ {{ product.price?.toFixed(2).replace('.', ',') }}</p>
      <p>Categoria: {{ product.category.name }}</p>
    </template>

    <template #footer>
      <div class="flex justify-around">
        <AppButton @click.stop="addToCart(product)">Adicionar</AppButton>
        <!-- <AppButton @click="removeFromCart(product)">-</AppButton>
        <AppButton @click="deleteFromCart(product)">Excluir</AppButton> -->
      </div>
    </template>
  </Card>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import type { PropType } from 'vue'
import { Product } from '@/model/product.model'

export default defineComponent({
  props: {
    product: {
      type: Object as PropType<Product>,
      required: true,
    },
  },

  emits: ['add-to-cart', 'remove-from-cart', 'delete-from-cart'],

  methods: {
    addToCart(product: Product) {
      this.$emit('add-to-cart', product)
    },

    removeFromCart(product: Product) {
      this.$emit('remove-from-cart', product)
    },

    deleteFromCart(product: Product) {
      this.$emit('delete-from-cart', product)
    },

    goToDetails(product: Product) {
      const id = product.id
      this.$router.push({ path: `/products/${id}` })
    },
  },
})
</script>
