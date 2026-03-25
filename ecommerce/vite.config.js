import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  servers:{
    proxy: {
      "/api": {
        target: "http://localhost:3080",
      },
      "/images": {
        target: "http://localhost:3080",
      } 
    } 
  }
})  
