import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // 相对路径打包：dist/index.html 双击即可打开（file:// 也能用）
  base: './',
  plugins: [react()],
  server: {
    port: 5273,
    host: '127.0.0.1',
  },
  preview: {
    port: 4173,
    host: '127.0.0.1',
  },
})
