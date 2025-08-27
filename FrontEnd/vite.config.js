import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
    server: {
    host: true,    // allows network access if needed
    port: 5173,    // your dev port
    strictPort: false,
    hmr: {
      protocol: "ws", // default WebSocket
      host: "localhost", // change if using LAN
    },
  },
})
