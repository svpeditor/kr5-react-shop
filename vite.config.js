import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages ничего не знает про маршруты React Router.
// Поэтому для каждого известного адреса кладём копию index.html в свою папку,
// тогда прямые ссылки вроде /catalog/3 открываются с кодом 200.
// Для неизвестных адресов GitHub Pages отдаёт 404.html, там React покажет страницу 404.
function spaPages() {
  return {
    name: 'spa-pages',
    apply: 'build',
    closeBundle() {
      const products = JSON.parse(readFileSync('public/products.json', 'utf-8'))
      const routes = [
        'catalog',
        'order',
        'cart',
        'favorites',
        ...products.map((product) => `catalog/${product.id}`),
      ]

      for (const route of routes) {
        mkdirSync(`dist/${route}`, { recursive: true })
        copyFileSync('dist/index.html', `dist/${route}/index.html`)
      }

      copyFileSync('dist/index.html', 'dist/404.html')
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  // сайт на GitHub Pages открывается по адресу /kr5-react-shop/,
  // при разработке (npm run dev) адреса остаются от корня
  base: command === 'build' || isPreview ? '/kr5-react-shop/' : '/',
  plugins: [react(), spaPages()],
}))
