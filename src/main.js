import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify'
import { ScrollAnimatePlugin } from './directives/vScrollAnimate'

import './assets/styles/main.scss'

const app = createApp(App)

app.use(router)
app.use(vuetify)
app.use(ScrollAnimatePlugin)

app.mount('#app')
