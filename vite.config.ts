import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// 引入vueSetupExtend插件 用於組件名稱的設置
//npm install vite-plugin-vue-setup-extend -D
import vueSetupExtend from 'vite-plugin-vue-setup-extend'

// https://vite.dev/config/
export default defineConfig({
  base: '', // 根據你的實際路徑調整這個會影響npm run build 打包後的文件路徑
  plugins: [
    vue(),
    vueDevTools(),
    vueSetupExtend()// 使用vueSetupExtend插件
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})
