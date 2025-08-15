import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import installReveal from './plugins/reveal'

const app = createApp(App)
app.use(router)
installReveal(app)
app.mount('#app')
