<template>
  <span v-if="value?.$errors?.length" class="flex flex-col w-full">
    <p
      v-for="error in value.$errors"
      :key="error.$uid"
      class="text-red-500 text-sm wrap-break-word"
    >
      {{ error.$message }}
    </p>
  </span>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  props: {
    value: {
      type: Object,
    },
    field: {
      type: String,
    },
  },
})
</script>
