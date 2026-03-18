<!-- eslint-disable vue/no-mutating-props -->
<template>
  <!-- <h3>{{ item.product.name }}</h3>
    <p>R$ {{ item.product.price.toFixed(2).replace('.', ',') }}</p>
    <span>{{ item.quantity }} <button @click="removeFromCart(item.product)">-</button></span>
    <button @click="deleteFromCart(item.product)">Deletar</button>
  </div> -->
  <Card style="width: 100%; min-width: 200px; max-width: 420px">
    <template #content>
      <div class="flex flex-row gap-2">
        <img :src="'https://picsum.photos/200/100'" class="w-20 object-cover" />
        <h3 class="flex-1 px-4">{{ item.product.name }}</h3>
        <p>Preço: R$ {{ item.product.price?.toFixed(2).replace('.', ',') }}</p>
        <!-- <p>Categoria: {{ item.product.category.name }}</p> -->
      </div>
    </template>

    <template #footer>
      <div class="flex justify-end gap-2">
        <!-- <AppButton @click="addToCart(item.product)">Adicionar</AppButton>
        <span class="flex items-center justify-center text-xl"
          ><strong>{{ item.quantity }}</strong></span
        > -->
        <!-- <AppButton @click="removeFromCart(item.product)">-</AppButton> -->

        <InputNumber
          v-model="item.quantity"
          showButtons
          buttonLayout="horizontal"
          :step="1"
          :min="1"
        >
          <template #incrementicon>
            <span class="pi pi-plus"></span>
          </template>

          <template #decrementicon>
            <span class="pi pi-minus"></span>
          </template>
        </InputNumber>
        <AppButton @click="deleteFromCart(item.product)">Excluir</AppButton>
      </div>
    </template>
  </Card>
</template>
<script lang="ts">
import { defineComponent } from 'vue'
import type { PropType } from 'vue'
import { type CartItem } from '@/model/cart.model'
import { Product } from '@/model/product.model'

export default defineComponent({
  props: {
    item: {
      type: Object as PropType<CartItem>,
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
  },
})
</script>
