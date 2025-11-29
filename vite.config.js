import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
   test: {
    environment: 'jsdom',
    globals: true    // <--- Enables test/expect/etc. as globals!
  },
  setupFiles: ['./src/tests/setup.js'], // or your preferred path
})
