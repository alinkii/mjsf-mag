import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Налаштування Vite для Vue 3
// server.port — порт для режиму розробки (npm run dev)
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 8080,
    host: true
  }
})
