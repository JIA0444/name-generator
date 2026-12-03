import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// AI 接口代理：第一阶段纯前端可直连本地引擎；
// 第二阶段启动 Node.js 后端后，将 /api 代理到后端服务。
export default defineConfig({
  plugins: [vue()],
  base: '/name-generator/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true
      }
    }
  }
})
