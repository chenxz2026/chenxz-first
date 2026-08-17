/// <reference types="vite/client" />

// 1. 给 Vite 虚拟模块补全类型（防止你在代码里 import 'virtual:xxx' 报红）
declare module 'virtual:svg-icons-register' {
  const component: any
  export default component
}

// 2. 声明 Vue 单文件组件类型（让 TS 认识 .vue 文件）
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  // 直接使用简化的 DefineComponent 类型定义
  const component: DefineComponent
  export default component
}

// 3. 增强环境变量类型（当你输入 import.meta.env. 时，提供精准的代码自动补全）
interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string
  readonly VITE_BASE_API: string
  // 更多自定义环境变量...
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
