import 'primeicons/primeicons.css'
import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { setPrimeVue } from './modules/primevue.modules'
import ConfirmationService from 'primevue/confirmationservice'
import ToastService from 'primevue/toastservice'

const app = createApp(App)
setPrimeVue(app)

app.use(createPinia())
app.use(ConfirmationService)
app.use(router)
app.use(ToastService)

app.mount('#app')
