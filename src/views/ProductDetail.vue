<script lang="ts">
import ProductCard from '@/components/card/ProductCard.vue'
import { Category } from '@/model/category.model'
import { Product } from '@/model/product.model'
import { defineComponent } from 'vue'
export default defineComponent({
  data() {
    return {
      productId: Number(this.$route.params.id),
      product: {} as Product | undefined,
    }
  },
  components: {
    ProductCard,
  },
  methods: {
    getProduct() {
      const products = [
        new Product(1, 'Camiseta Nike', 29.99, new Category(1, 'Roupas')),
        new Product(2, 'Calça Jeans Adidas', 99.99, new Category(1, 'Roupas')),
        new Product(3, 'Tênis Adidas', 199.99, new Category(2, 'Calçados')),
        new Product(4, 'Bota Timberland', 299.99, new Category(2, 'Calçados')),
      ]

      this.product = products.find((p) => p.id === this.productId)
    },
  },
  mounted() {
    const state = history.state
    if (state && state.product) {
      this.product = state.product
    } else {
      this.getProduct()
    }
  },
})
</script>
<template>
  <main class="px-5">
    <h1>Product Detail</h1>
    <div v-if="product?.id">
      <ProductCard :product="product" />
    </div>
    <div v-else>
      <p>Produto não encontrado.</p>
    </div>
  </main>
</template>
