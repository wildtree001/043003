import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import './style.css'

// 导入页面组件
import Home from './views/Home.vue'
import ClothesManagement from './views/ClothesManagement.vue'
import OutfitManagement from './views/OutfitManagement.vue'
import ShoppingList from './views/ShoppingList.vue'
import ColorSimilarity from './views/ColorSimilarity.vue'

// 路由配置
const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/clothes', name: 'ClothesManagement', component: ClothesManagement },
  { path: '/outfits', name: 'OutfitManagement', component: OutfitManagement },
  { path: '/shopping', name: 'ShoppingList', component: ShoppingList },
  { path: '/similarity', name: 'ColorSimilarity', component: ColorSimilarity }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

const app = createApp(App)
app.use(router)
app.mount('#app')
