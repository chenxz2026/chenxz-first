import { fileURLToPath, URL } from 'node:url'
import path from 'path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import ElementPlus from 'unplugin-element-plus/vite'
import UnoCSS from 'unocss/vite'

// SVG 插件（本地雪碧图方案）
import svgLoader from 'vite-svg-loader'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [
    vue(),
    UnoCSS(),
    // 自动按需导入 Vue 核心 API / ElementPlus 函数
    AutoImport({
      resolvers: [ElementPlusResolver({ importStyle: 'sass' })]
    }),
    // 自动按需注册 ElementPlus 组件
    Components({
      resolvers: [
        ElementPlusResolver({ importStyle: 'sass' })
        // 注意：这里删除了 IconsResolver，防止它去拦截接管你的自定义 <SvgIcon> 标签
      ]
    }),
    ElementPlus({
      useSource: true
    }),
    // 注意：删除了 Icons({ autoInstall: true })，避免 Iconify 方案抢占本地 SVG 命名空间

    // 老师用的本地 SVG 解决方案
    svgLoader(),
    createSvgIconsPlugin({
      iconDirs: [path.resolve(process.cwd(), 'src/icons/svg')],
      symbolId: 'icon-[dir]-[name]'
    })
  ],

  define: {
    // 显式定义 Vue 的编译标志
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false'
  },

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },

  css: {
    preprocessorOptions: {
      scss: {
        // 自动导入全局 Sass 变量
        additionalData: `
        @use "@/styles/constant.sass" as *;
        `
      }
    }
  },

  server: {
    port: 4132,
    open: true,
    cors: true,
    strictPort: false,
    proxy: {
      '/api': {
        // 如果后端 API 端口是 3001（比如老师配置的端口），记得把下面改成 http://localhost:3001
        //$env:PORT=3002; pnpm dlx NeteaseCloudMusicApi
        target: 'http://localhost:3002',
        ws: true,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
/* 
$env:ELECTRON_MIRROR="https://npmmirror.com/mirrors/electron/"
node .\node_modules\.pnpm\electron@25.1.1\node_modules\electron\install.js
pnpm exec electron --version
pnpm exec electron electron/main.cjs
pnpm electron
*/
