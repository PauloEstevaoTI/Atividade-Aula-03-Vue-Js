<template>
  <main class="flex flex-col items-center justify-center h-screen w-screen">
    <form class="flex flex-col w-full max-w-md border p-8 gap-4" @submit.prevent="register">
      <header class="text-center text-2xl font-bold mb-5">
        {{ 'Faça seu cadastro' }}
      </header>
      <label class="flex flex-col gap-2">
        name
        <InputText v-model="form.name" />
        <Error :value="v$.form.name" />
      </label>
      <label class="flex flex-col gap-2">
        email
        <InputText v-model="form.email" />
        <Error :value="v$.form.email" />
      </label>
      <label class="flex flex-col gap-2">
        password
        <Password
          v-model="form.password"
          class="w-full"
          inputClass="w-full"
          type="password"
          :feedback="false"
          :toggle-mask="true"
        />
        <Error :value="v$.form.password" />
      </label>
      <label class="flex flex-col gap-2">
        confirm password
        <Password
          v-model="form.confirmPassword"
          class="w-full"
          inputClass="w-full"
          type="password"
          :feedback="false"
          :toggle-mask="true"
        />
        <Error :value="v$.form.confirmPassword" />
      </label>
      <p>
        Já tem uma conta?
        <RouterLink to="/login" class="text-blue-500 hover:underline">Faça login</RouterLink>
      </p>
      <AppButton label="Registrar" type="submit" class="mt-5" :loading="loading" />
    </form>
  </main>
</template>
<script lang="ts">
import RegisterForm from '@/model/register.model'
import RegisterRest from '@/services/rest/register.rest'
import useVuelidate from '@vuelidate/core'
import { email, maxLength, minLength, required, sameAs, helpers } from '@vuelidate/validators'

import { defineComponent } from 'vue'
import Error from '@/components/Error.vue'
import { useAuthStore } from '@/stores/auth'
export default defineComponent({
  components: {
    Error,
  },
  data() {
    return {
      form: new RegisterForm(),
      rest: new RegisterRest(),
      loading: false,
    }
  },
  setup() {
    const authStore = useAuthStore()
    return {
      authStore,
      v$: useVuelidate(),
    }
  },
  validations() {
    return {
      form: {
        name: {
          required: helpers.withMessage('Nome é obrigatório', required),
          minLength: helpers.withMessage('Nome deve ter pelo menos 3 caracteres', minLength(3)),
          maxLength: helpers.withMessage('Nome não pode exceder 100 caracteres', maxLength(100)),
        },
        email: {
          required: helpers.withMessage('Email é obrigatório', required),
          email: helpers.withMessage('Email inválido', email),
        },
        password: {
          required: helpers.withMessage('Senha é obrigatória', required),
          minLength: helpers.withMessage('Senha deve ter pelo menos 6 caracteres', minLength(6)),
          maxLength: helpers.withMessage('Senha não pode exceder 72 caracteres', maxLength(72)),
        },
        confirmPassword: {
          required: helpers.withMessage('Confirmar senha é obrigatório', required),
          sameAsPassword: helpers.withMessage(
            'As senhas não coincidem',
            sameAs(this.form.password),
          ),
        },
      },
    }
  },
  methods: {
    register() {
      this.v$.$validate()

      if (this.v$.$invalid) return
      const body = {
        name: this.form.name,
        email: this.form.email,
        password: this.form.password,
      }
      this.loading = true
      this.rest
        .registerUser(body)
        .then((res) => {
          this.authStore.setUser(res.user)
          this.authStore.setAccessToken(res.tokens.accessToken)
          this.authStore.setRefreshToken(res.tokens.refreshToken)

          if (this.authStore.user?.role === 'CUSTOMER') {
            this.$router.push({ path: '/history' })
            return
          }
          if (this.authStore.user?.role === 'ADMIN') {
            this.$router.push('/admin')
            return
          }
        })
        .catch(() => {})
        .finally(() => {
          this.loading = false
        })
    },
  },
})
</script>
