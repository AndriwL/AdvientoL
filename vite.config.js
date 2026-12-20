import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    base: '/AdvientoL/', // Cambia esto por el nombre exacto de tu repo
})
