import 'normalize.css' // 放在最前面引入
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from '@/stores/index'
import { loadSvg } from '@/icons'
import './styles/app.css'
import 'virtual:uno.css'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { lazyPlugin } from '@/directives'

const app = createApp(App)
loadSvg(app)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  //@ts-ignore
  app.component(key, component)
}
app.use(ElementPlus)

app.use(store)
app.use(router)
app.use(lazyPlugin)

app.mount('#app')
