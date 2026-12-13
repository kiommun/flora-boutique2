import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// base: './' — работает на GitHub Pages в подпапке
export default defineConfig({ plugins: [react()], base: './' })
