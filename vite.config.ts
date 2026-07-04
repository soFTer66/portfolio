import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: '/portfolio/' нужен для GitHub Pages, если репозиторий называется "portfolio"
// если будете деплоить на корневой домен — поставьте '/'
export default defineConfig({
  plugins: [react()],
  base: '/portfolio/',
})
