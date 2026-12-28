import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/Fur_Essentials_Vet_Care/',
  plugins: [react()],
})