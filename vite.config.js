import { copyFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages отдаёт 404.html на любой неизвестный адрес,
// поэтому копия index.html позволяет открывать /catalog/1 напрямую
function spaFallback() {
  return {
    name: 'spa-fallback',
    apply: 'build',
    closeBundle() {
      copyFileSync('dist/index.html', 'dist/404.html')
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  // сайт на GitHub Pages открывается по адресу /kr5-react-shop/,
  // при разработке (npm run dev) адреса остаются от корня
  base: command === 'build' || isPreview ? '/kr5-react-shop/' : '/',
  plugins: [react(), spaFallback()],
}))
