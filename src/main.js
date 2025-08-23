import { createApp } from 'vue'
import './style.css'
import router from '../src/router/index.js';
import 'leaflet/dist/leaflet.css'
import App from './App.vue'

createApp(App).use(router).mount('#app')
