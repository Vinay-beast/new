import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => ({
    plugins: [react()],
    base: loadEnv(mode, process.cwd(), 'VITE_').VITE_BASE_PATH || '/new/',
    server: {
        port: 3000,
        proxy: {
            '/api': {
                target: 'https://project-backend-zt54.onrender.com',
                changeOrigin: true,
                secure: true,
            }
        }
    }
}))
