// vite.config.ts
import { fileURLToPath, URL } from "node:url";
import path from "path";
import { defineConfig } from "file:///C:/Users/86150/Desktop/vue3/chenxz-first/node_modules/.pnpm/vite@4.1.4_@types+node@24.13.3_sass@1.102.0/node_modules/vite/dist/node/index.js";
import vue from "file:///C:/Users/86150/Desktop/vue3/chenxz-first/node_modules/.pnpm/@vitejs+plugin-vue@6.0.8_vi_ed2006b55457cc96c45e16f1d9550afc/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import AutoImport from "file:///C:/Users/86150/Desktop/vue3/chenxz-first/node_modules/.pnpm/unplugin-auto-import@21.0.0_fff31396adf194e39d0d17f2faf7dc27/node_modules/unplugin-auto-import/dist/vite.mjs";
import Components from "file:///C:/Users/86150/Desktop/vue3/chenxz-first/node_modules/.pnpm/unplugin-vue-components@32._fbeef0f032cb63e3315821721f908ba2/node_modules/unplugin-vue-components/dist/vite.mjs";
import { ElementPlusResolver } from "file:///C:/Users/86150/Desktop/vue3/chenxz-first/node_modules/.pnpm/unplugin-vue-components@32._fbeef0f032cb63e3315821721f908ba2/node_modules/unplugin-vue-components/dist/resolvers.mjs";
import ElementPlus from "file:///C:/Users/86150/Desktop/vue3/chenxz-first/node_modules/.pnpm/unplugin-element-plus@0.11._cb1eaeddedef8bed2cb7a20b66766222/node_modules/unplugin-element-plus/dist/vite.mjs";
import UnoCSS from "file:///C:/Users/86150/Desktop/vue3/chenxz-first/node_modules/.pnpm/unocss@66.7.5_vite@4.1.4_@types+node@24.13.3_sass@1.102.0_/node_modules/unocss/dist/vite.mjs";
import svgLoader from "file:///C:/Users/86150/Desktop/vue3/chenxz-first/node_modules/.pnpm/vite-svg-loader@5.1.1_vue@3.5.40_typescript@6.0.3_/node_modules/vite-svg-loader/index.js";
import { createSvgIconsPlugin } from "file:///C:/Users/86150/Desktop/vue3/chenxz-first/node_modules/.pnpm/vite-plugin-svg-icons@2.0.1_530023a912fcb8b3616bd1618204cb64/node_modules/vite-plugin-svg-icons/dist/index.mjs";
var __vite_injected_original_import_meta_url = "file:///C:/Users/86150/Desktop/vue3/chenxz-first/vite.config.ts";
var vite_config_default = defineConfig({
  base: "/",
  plugins: [
    vue(),
    UnoCSS(),
    // 自动按需导入 Vue 核心 API / ElementPlus 函数
    AutoImport({
      resolvers: [ElementPlusResolver({ importStyle: "sass" })]
    }),
    // 自动按需注册 ElementPlus 组件
    Components({
      resolvers: [
        ElementPlusResolver({ importStyle: "sass" })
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
      iconDirs: [path.resolve(process.cwd(), "src/icons/svg")],
      symbolId: "icon-[dir]-[name]"
    })
  ],
  define: {
    // 显式定义 Vue 的编译标志
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: "false"
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", __vite_injected_original_import_meta_url))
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
      "/api": {
        // 如果后端 API 端口是 3001（比如老师配置的端口），记得把下面改成 http://localhost:3001
        //$env:PORT=3002; pnpm dlx NeteaseCloudMusicApi
        target: "http://localhost:3002",
        ws: true,
        changeOrigin: true,
        rewrite: (path2) => path2.replace(/^\/api/, "")
      }
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFw4NjE1MFxcXFxEZXNrdG9wXFxcXHZ1ZTNcXFxcY2hlbnh6LWZpcnN0XCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFw4NjE1MFxcXFxEZXNrdG9wXFxcXHZ1ZTNcXFxcY2hlbnh6LWZpcnN0XFxcXHZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9DOi9Vc2Vycy84NjE1MC9EZXNrdG9wL3Z1ZTMvY2hlbnh6LWZpcnN0L3ZpdGUuY29uZmlnLnRzXCI7aW1wb3J0IHsgZmlsZVVSTFRvUGF0aCwgVVJMIH0gZnJvbSAnbm9kZTp1cmwnXG5pbXBvcnQgcGF0aCBmcm9tICdwYXRoJ1xuaW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSAndml0ZSdcbmltcG9ydCB2dWUgZnJvbSAnQHZpdGVqcy9wbHVnaW4tdnVlJ1xuaW1wb3J0IEF1dG9JbXBvcnQgZnJvbSAndW5wbHVnaW4tYXV0by1pbXBvcnQvdml0ZSdcbmltcG9ydCBDb21wb25lbnRzIGZyb20gJ3VucGx1Z2luLXZ1ZS1jb21wb25lbnRzL3ZpdGUnXG5pbXBvcnQgeyBFbGVtZW50UGx1c1Jlc29sdmVyIH0gZnJvbSAndW5wbHVnaW4tdnVlLWNvbXBvbmVudHMvcmVzb2x2ZXJzJ1xuaW1wb3J0IEVsZW1lbnRQbHVzIGZyb20gJ3VucGx1Z2luLWVsZW1lbnQtcGx1cy92aXRlJ1xuaW1wb3J0IFVub0NTUyBmcm9tICd1bm9jc3Mvdml0ZSdcblxuLy8gU1ZHIFx1NjNEMlx1NEVGNlx1RkYwOFx1NjcyQ1x1NTczMFx1OTZFQVx1NzhBN1x1NTZGRVx1NjVCOVx1Njg0OFx1RkYwOVxuaW1wb3J0IHN2Z0xvYWRlciBmcm9tICd2aXRlLXN2Zy1sb2FkZXInXG5pbXBvcnQgeyBjcmVhdGVTdmdJY29uc1BsdWdpbiB9IGZyb20gJ3ZpdGUtcGx1Z2luLXN2Zy1pY29ucydcblxuLy8gaHR0cHM6Ly92aXRlLmRldi9jb25maWcvXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xuICBiYXNlOiAnLycsXG4gIHBsdWdpbnM6IFtcbiAgICB2dWUoKSxcbiAgICBVbm9DU1MoKSxcbiAgICAvLyBcdTgxRUFcdTUyQThcdTYzMDlcdTk3MDBcdTVCRkNcdTUxNjUgVnVlIFx1NjgzOFx1NUZDMyBBUEkgLyBFbGVtZW50UGx1cyBcdTUxRkRcdTY1NzBcbiAgICBBdXRvSW1wb3J0KHtcbiAgICAgIHJlc29sdmVyczogW0VsZW1lbnRQbHVzUmVzb2x2ZXIoeyBpbXBvcnRTdHlsZTogJ3Nhc3MnIH0pXVxuICAgIH0pLFxuICAgIC8vIFx1ODFFQVx1NTJBOFx1NjMwOVx1OTcwMFx1NkNFOFx1NTE4QyBFbGVtZW50UGx1cyBcdTdFQzRcdTRFRjZcbiAgICBDb21wb25lbnRzKHtcbiAgICAgIHJlc29sdmVyczogW1xuICAgICAgICBFbGVtZW50UGx1c1Jlc29sdmVyKHsgaW1wb3J0U3R5bGU6ICdzYXNzJyB9KVxuICAgICAgICAvLyBcdTZDRThcdTYxMEZcdUZGMUFcdThGRDlcdTkxQ0NcdTUyMjBcdTk2NjRcdTRFODYgSWNvbnNSZXNvbHZlclx1RkYwQ1x1OTYzMlx1NkI2Mlx1NUI4M1x1NTNCQlx1NjJFNlx1NjIyQVx1NjNBNVx1N0JBMVx1NEY2MFx1NzY4NFx1ODFFQVx1NUI5QVx1NEU0OSA8U3ZnSWNvbj4gXHU2ODA3XHU3QjdFXG4gICAgICBdXG4gICAgfSksXG4gICAgRWxlbWVudFBsdXMoe1xuICAgICAgdXNlU291cmNlOiB0cnVlXG4gICAgfSksXG4gICAgLy8gXHU2Q0U4XHU2MTBGXHVGRjFBXHU1MjIwXHU5NjY0XHU0RTg2IEljb25zKHsgYXV0b0luc3RhbGw6IHRydWUgfSlcdUZGMENcdTkwN0ZcdTUxNEQgSWNvbmlmeSBcdTY1QjlcdTY4NDhcdTYyQTJcdTUzNjBcdTY3MkNcdTU3MzAgU1ZHIFx1NTQ3RFx1NTQwRFx1N0E3QVx1OTVGNFxuXG4gICAgLy8gXHU4MDAxXHU1RTA4XHU3NTI4XHU3Njg0XHU2NzJDXHU1NzMwIFNWRyBcdTg5RTNcdTUxQjNcdTY1QjlcdTY4NDhcbiAgICBzdmdMb2FkZXIoKSxcbiAgICBjcmVhdGVTdmdJY29uc1BsdWdpbih7XG4gICAgICBpY29uRGlyczogW3BhdGgucmVzb2x2ZShwcm9jZXNzLmN3ZCgpLCAnc3JjL2ljb25zL3N2ZycpXSxcbiAgICAgIHN5bWJvbElkOiAnaWNvbi1bZGlyXS1bbmFtZV0nXG4gICAgfSlcbiAgXSxcblxuICBkZWZpbmU6IHtcbiAgICAvLyBcdTY2M0VcdTVGMEZcdTVCOUFcdTRFNDkgVnVlIFx1NzY4NFx1N0YxNlx1OEJEMVx1NjgwN1x1NUZEN1xuICAgIF9fVlVFX1BST0RfSFlEUkFUSU9OX01JU01BVENIX0RFVEFJTFNfXzogJ2ZhbHNlJ1xuICB9LFxuXG4gIHJlc29sdmU6IHtcbiAgICBhbGlhczoge1xuICAgICAgJ0AnOiBmaWxlVVJMVG9QYXRoKG5ldyBVUkwoJy4vc3JjJywgaW1wb3J0Lm1ldGEudXJsKSlcbiAgICB9XG4gIH0sXG5cbiAgY3NzOiB7XG4gICAgcHJlcHJvY2Vzc29yT3B0aW9uczoge1xuICAgICAgc2Nzczoge1xuICAgICAgICAvLyBcdTgxRUFcdTUyQThcdTVCRkNcdTUxNjVcdTUxNjhcdTVDNDAgU2FzcyBcdTUzRDhcdTkxQ0ZcbiAgICAgICAgYWRkaXRpb25hbERhdGE6IGBcbiAgICAgICAgQHVzZSBcIkAvc3R5bGVzL2NvbnN0YW50LnNhc3NcIiBhcyAqO1xuICAgICAgICBgXG4gICAgICB9XG4gICAgfVxuICB9LFxuXG4gIHNlcnZlcjoge1xuICAgIHBvcnQ6IDQxMzIsXG4gICAgb3BlbjogdHJ1ZSxcbiAgICBjb3JzOiB0cnVlLFxuICAgIHN0cmljdFBvcnQ6IGZhbHNlLFxuICAgIHByb3h5OiB7XG4gICAgICAnL2FwaSc6IHtcbiAgICAgICAgLy8gXHU1OTgyXHU2NzlDXHU1NDBFXHU3QUVGIEFQSSBcdTdBRUZcdTUzRTNcdTY2MkYgMzAwMVx1RkYwOFx1NkJENFx1NTk4Mlx1ODAwMVx1NUUwOFx1OTE0RFx1N0Y2RVx1NzY4NFx1N0FFRlx1NTNFM1x1RkYwOVx1RkYwQ1x1OEJCMFx1NUY5N1x1NjI4QVx1NEUwQlx1OTc2Mlx1NjUzOVx1NjIxMCBodHRwOi8vbG9jYWxob3N0OjMwMDFcbiAgICAgICAgLy8kZW52OlBPUlQ9MzAwMjsgcG5wbSBkbHggTmV0ZWFzZUNsb3VkTXVzaWNBcGlcbiAgICAgICAgdGFyZ2V0OiAnaHR0cDovL2xvY2FsaG9zdDozMDAyJyxcbiAgICAgICAgd3M6IHRydWUsXG4gICAgICAgIGNoYW5nZU9yaWdpbjogdHJ1ZSxcbiAgICAgICAgcmV3cml0ZTogKHBhdGgpID0+IHBhdGgucmVwbGFjZSgvXlxcL2FwaS8sICcnKVxuICAgICAgfVxuICAgIH1cbiAgfVxufSlcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBc1QsU0FBUyxlQUFlLFdBQVc7QUFDelYsT0FBTyxVQUFVO0FBQ2pCLFNBQVMsb0JBQW9CO0FBQzdCLE9BQU8sU0FBUztBQUNoQixPQUFPLGdCQUFnQjtBQUN2QixPQUFPLGdCQUFnQjtBQUN2QixTQUFTLDJCQUEyQjtBQUNwQyxPQUFPLGlCQUFpQjtBQUN4QixPQUFPLFlBQVk7QUFHbkIsT0FBTyxlQUFlO0FBQ3RCLFNBQVMsNEJBQTRCO0FBWjhKLElBQU0sMkNBQTJDO0FBZXBQLElBQU8sc0JBQVEsYUFBYTtBQUFBLEVBQzFCLE1BQU07QUFBQSxFQUNOLFNBQVM7QUFBQSxJQUNQLElBQUk7QUFBQSxJQUNKLE9BQU87QUFBQTtBQUFBLElBRVAsV0FBVztBQUFBLE1BQ1QsV0FBVyxDQUFDLG9CQUFvQixFQUFFLGFBQWEsT0FBTyxDQUFDLENBQUM7QUFBQSxJQUMxRCxDQUFDO0FBQUE7QUFBQSxJQUVELFdBQVc7QUFBQSxNQUNULFdBQVc7QUFBQSxRQUNULG9CQUFvQixFQUFFLGFBQWEsT0FBTyxDQUFDO0FBQUE7QUFBQSxNQUU3QztBQUFBLElBQ0YsQ0FBQztBQUFBLElBQ0QsWUFBWTtBQUFBLE1BQ1YsV0FBVztBQUFBLElBQ2IsQ0FBQztBQUFBO0FBQUE7QUFBQSxJQUlELFVBQVU7QUFBQSxJQUNWLHFCQUFxQjtBQUFBLE1BQ25CLFVBQVUsQ0FBQyxLQUFLLFFBQVEsUUFBUSxJQUFJLEdBQUcsZUFBZSxDQUFDO0FBQUEsTUFDdkQsVUFBVTtBQUFBLElBQ1osQ0FBQztBQUFBLEVBQ0g7QUFBQSxFQUVBLFFBQVE7QUFBQTtBQUFBLElBRU4seUNBQXlDO0FBQUEsRUFDM0M7QUFBQSxFQUVBLFNBQVM7QUFBQSxJQUNQLE9BQU87QUFBQSxNQUNMLEtBQUssY0FBYyxJQUFJLElBQUksU0FBUyx3Q0FBZSxDQUFDO0FBQUEsSUFDdEQ7QUFBQSxFQUNGO0FBQUEsRUFFQSxLQUFLO0FBQUEsSUFDSCxxQkFBcUI7QUFBQSxNQUNuQixNQUFNO0FBQUE7QUFBQSxRQUVKLGdCQUFnQjtBQUFBO0FBQUE7QUFBQSxNQUdsQjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBQUEsRUFFQSxRQUFRO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixNQUFNO0FBQUEsSUFDTixZQUFZO0FBQUEsSUFDWixPQUFPO0FBQUEsTUFDTCxRQUFRO0FBQUE7QUFBQTtBQUFBLFFBR04sUUFBUTtBQUFBLFFBQ1IsSUFBSTtBQUFBLFFBQ0osY0FBYztBQUFBLFFBQ2QsU0FBUyxDQUFDQSxVQUFTQSxNQUFLLFFBQVEsVUFBVSxFQUFFO0FBQUEsTUFDOUM7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUNGLENBQUM7IiwKICAibmFtZXMiOiBbInBhdGgiXQp9Cg==
