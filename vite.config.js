import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 生产环境（构建后）使用 /hwdb/ 路径，开发环境使用根路径
const base = process.env.VERCEL ? '/' : (process.env.NODE_ENV === 'production' ? '/hwdb/' : '/')
const outDir = process.env.VERCEL ? 'dist' : '../public/hwdb'

export default defineConfig({
  plugins: [vue()],
  base,
  build: {
    outDir,
    emptyOutDir: true,
  },
  publicDir: 'public', // 确保 public 目录下的所有文件被复制到 dist
  server: {
    proxy: {
      '/api': {
        target: 'https://sisn113.cc',
        changeOrigin: true,
        secure: false
      },
      '/custom-payment': {
        target: 'https://sisn113.cc',
        changeOrigin: true,
        secure: false
      }
    }
  }
})
