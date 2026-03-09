import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(), //habilita el JSX sin importar React de forma individual
    tailwindcss(), // habilita T- V 4
  ],
})