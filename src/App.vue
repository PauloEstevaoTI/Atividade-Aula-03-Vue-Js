<script lang="ts">
import { Product } from './model/product.model'
import ProductCard from './components/card/ProductCard.vue'
import CartItem from './components/card/CartItem.vue'
import { Cart } from './model/cart.model'
import { Category } from './model/category.model'

export default {
  data() {
    const category1 = new Category(1, 'Roupas')
    const category2 = new Category(2, 'Calçados')

    return {
      category1,
      category2,
      cart: new Cart(),
      products: [
        new Product(1, 'Camiseta Nike', 29.99, category1),
        new Product(2, 'Calça Jeans Adidas', 99.99, category1),
        new Product(3, 'Tênis Adidas', 199.99, category2),
        new Product(4, 'Bota Timberland', 299.99, category2),
      ],
    }
  },
  methods: {
    addToCart(product: Product) {
      this.cart.addItem(product, 1)
    },
    removeFromCart(product: Product) {
      this.cart.removeItem(product, 1)
    },
    deleteFromCart(product: Product) {
      this.cart.deleteItem(product)
    },
    getFinalPrice() {
      return this.cart.getTotalPrice().toFixed(2).replace('.', ',')
    },
  },
  components: {
    ProductCard,
    CartItem,
  },
}
</script>

<template>
  <main>
    <section
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6 justify-items-center"
    >
      <div v-for="product in products" :key="product.id">
        <ProductCard :product="product" @add-to-cart="addToCart" />
      </div>
    </section>
  </main>
  <div class="flex flex-col gap-4">
    <h1>Carrinho</h1>
    <!-- <div v-if="cart.list.length > 0" class="flex flex-col gap-4">
      <div v-for="item in cart.list" :key="item.product.id">
        <CartItem
          :item="item"
          @remove-from-cart="removeFromCart"
          @delete-from-cart="deleteFromCart"
        />
      </div>
    </div> -->
    <DataView :value="cart.list">
      <!-- LISTA -->
      <template #list="slotProps">
        <div class="flex flex-col gap-4">
          <div v-for="item in slotProps.items" :key="item.product.id">
            <CartItem
              :item="item"
              @add-to-cart="addToCart"
              @remove-from-cart="removeFromCart"
              @delete-from-cart="deleteFromCart"
            />
          </div>
        </div>
      </template>

      <!-- ESTADO VAZIO -->
      <template #empty>
        <div
          class="border border-slate-500 bg-slate-400 rounded-md flex items-center justify-center h-64 w-105!"
        >
          <p class="text-gray-500 text-lg">🛒 Seu carrinho está vazio</p>
        </div>
      </template>
    </DataView>

    <div v-if="cart.list.length > 0" class="">
      <p class="font-bold text-xl">Total R$ {{ getFinalPrice() }}</p>
    </div>
  </div>
</template>
