// vite.config.ts 또는 vite.config.js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import fs from 'fs'
import path from 'path'

export default defineConfig({
  // 사용자/프로젝트 페이지일 경우 반드시 repo 이름을 넣으세요.
  // 사용자/조직 페이지(예: username.github.io)거나 커스텀 도메인이면 '/' 로 두세요.
  base: '/ipo_find/',
  plugins: [
    vue(),
    // 빌드 후 dist/index.html을 dist/404.html로 복사 → GH Pages SPA 폴백
    {
      name: 'gh-pages-spa-fallback',
      closeBundle() {
        const dist = path.resolve(__dirname, 'dist')
        const from = path.join(dist, 'index.html')
        const to = path.join(dist, '404.html')
        if (fs.existsSync(from)) fs.copyFileSync(from, to)
      }
    }
  ],
  build: {
    outDir: 'dist'
  }
})
