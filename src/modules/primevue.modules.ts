import type { App } from 'vue'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import Button from 'primevue/button'
import Card from 'primevue/card'
import DataView from 'primevue/dataview'
import InputNumber from 'primevue/inputnumber'
import ConfirmDialog from 'primevue/confirmdialog'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'

export function setPrimeVue(app: App): void {
  app.use(PrimeVue, {
    theme: {
      preset: Aura,
      options: {
        darkModeSelector: '.my-app-dark',
        cssLayer: false,
      },
    },
  })
  app.component('AppButton', Button)

  app.component('Card', Card)
  app.component('DataView', DataView)
  app.component('InputNumber', InputNumber)
  app.component('ConfirmDailog', ConfirmDialog)
  app.component('InputText', InputText)
  app.component('Password', Password)
}
