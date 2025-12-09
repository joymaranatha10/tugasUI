import { createApp } from 'vue'
import App from '@/App.vue'

import './style.css'

// Router & Pinia
import router from '@/router'
import pinia from '@/stores'


const app = createApp(App)

// Plugin
app.use(pinia)
app.use(router)

app.mount('#app')
