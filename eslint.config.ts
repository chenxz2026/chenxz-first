import { globalIgnores } from 'eslint/config'
import {
  defineConfigWithVueTs,
  vueTsConfigs
} from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'
import pluginVitest from '@vitest/eslint-plugin'
import pluginOxlint from 'eslint-plugin-oxlint'
import skipFormatting from 'eslint-config-prettier/flat'
import globals from 'globals'

export default defineConfigWithVueTs(
  // 1. 指定需要代码检查的文件范围
  {
    name: 'app/files-to-lint',
    files: ['**/*.{vue,ts,mts,tsx,js,jsx}']
  },

  // 2. 全局忽略的文件和文件夹
  globalIgnores([
    '**/dist/**',
    '**/dist-ssr/**',
    '**/coverage/**',
    '**/node_modules/**'
  ]),

  // 3. 基础的环境变量 & 全局变量注册 (解决自动导入和 ElMessage 报错)
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        // Element Plus 常见全局 API 声明
        ElMessage: 'readonly',
        ElMessageBox: 'readonly',
        ElNotification: 'readonly',
        ElLoading: 'readonly'
      }
    }
  },

  // 4. Vue 官方基础规则集
  ...pluginVue.configs['flat/essential'],

  // 5. TypeScript 官方推荐规则
  vueTsConfigs.recommended,

  // 6. Vitest 单元测试校验 (可选)
  {
    ...pluginVitest.configs.recommended,
    files: ['src/**/__tests__/*']
  },

  // 7. Oxlint 高性能校验结合 (可选)
  ...pluginOxlint.buildFromOxlintConfigFile('.oxlintrc.json'),

  // 8. 💡 自定义规则：调整为【不那么严格】的开发模式
  {
    rules: {
      // --- Vue 规则宽松化 ---
      // 放宽组件命名限制：允许 index.vue，甚至允许单字组件名（如 Home.vue, Login.vue）
      'vue/multi-word-component-names': 'off',

      // --- TypeScript 规则宽松化 ---
      // 允许使用 any 类型，不强制约束类型声明
      '@typescript-eslint/no-explicit-any': 'off',
      // 允许声明了变量但暂时没使用 (只在 VS Code 里给警告，不阻碍编译)
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }
      ],
      // 允许使用 require()/ts-ignore 等注释
      '@typescript-eslint/ban-ts-comment': 'off',
      // 放宽针对非空断言 (!) 的检查
      '@typescript-eslint/no-non-null-assertion': 'off',

      // --- 通用 JS 规则宽松化 ---
      // 关闭原生的 no-undef（TS 项目中由 TypeScript 本身负责类型检查，关闭此项可规避很多自动导入 API 的误报）
      'no-undef': 'off',
      // 允许使用 console.log (仅在生产环境构建或提示 warning)
      'no-console': 'off',
      'no-debugger': 'off',

      // 关掉必须强制写 lang 属性的校验规则
      'vue/block-lang': 'off'
    }
  },

  // 9. 格式化冲突跳过（与 Prettier 配合）
  skipFormatting
)
