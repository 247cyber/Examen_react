/* configuracion de vite con la ruta base del repositorio para github pages */
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/Examen_react/',
  plugins: [react()],
})
