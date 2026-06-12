<template>
  <main class="flex flex-col items-center justify-center h-screen">
    <form class="flex flex-col w-full max-w-md border p-8 gap-4" @submit.prevent="submit">
      <header class="text-center text-2xl font-bold mb-5">
        {{ 'Faça seu login' }}
      </header>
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
      <p>
        Não tem uma conta?
        <RouterLink to="/register" class="text-blue-500 hover:underline">Registre-se</RouterLink>
      </p>
      <AppButton label="Login" type="submit" class="mt-5" :loading="loading" />
    </form>
  </main>
</template>
<script lang="ts">
import RegisterForm from '@/model/register.model'
import LoginRest from '@/services/rest/login.rest'
import useVuelidate from '@vuelidate/core'
import { email, minLength, required, helpers } from '@vuelidate/validators'
import { defineComponent } from 'vue'
import Error from '@/components/Error.vue'
import { useAuthStore } from '@/stores/auth'
import { useToast } from 'primevue/usetoast'
export default defineComponent({
  components: {
    Error,
  },
  data() {
    return {
      form: new RegisterForm(),
      rest: new LoginRest(),
      loading: false,
    }
  },
  setup() {
    const authStore = useAuthStore()
    const toast = useToast()
    return {
      authStore,
      v$: useVuelidate(),
      toast,
    }
  },
  methods: {
    submit() {
      this.v$.$validate().then((valid) => {
        if (valid) {
          this.login()
        } else {
          console.log('Formulário inválido, corrigindo erros...')
        }
      })
    },
    async login() {
      this.v$.$validate()

      if (this.v$.$invalid) return
      const body = {
        email: this.form.email,
        password: this.form.password,
      }
      this.loading = true
      await new Promise((resolve) => setTimeout(resolve, 2000))
      await this.rest
        .login(body)
        .then((res) => {
          this.authStore.setUser(res.user)
          this.authStore.setAccessToken(res.tokens.accessToken)
          this.authStore.setRefreshToken(res.tokens.refreshToken)

          this.toast.add({
            severity: 'success',
            summary: 'Sucesso',
            detail: 'Login realizado!',
            life: 3000,
          })

          if (this.authStore.user?.role === 'CUSTOMER') {
            this.$router.push({ path: '/history' })
            return
          }
          if (this.authStore.user?.role === 'ADMIN') {
            this.$router.push({ path: '/admin' })
            return
          }
        })
        .catch(() => {
          this.toast.add({
            severity: 'error',
            summary: 'Erro',
            detail: 'Credenciais inválidas',
            life: 3000,
          })
        })
        .finally(() => {
          this.loading = false
        })
    },
  },
  validations() {
    return {
      form: {
        email: {
          required: helpers.withMessage('Email é obrigatório', required),
          email: helpers.withMessage('Email inválido', email),
        },
        password: {
          required: helpers.withMessage('Password é obrigatório', required),
          minLength: helpers.withMessage('Password deve ter pelo menos 6 caracteres', minLength(6)),
        },
      },
    }
  },
})
</script>
