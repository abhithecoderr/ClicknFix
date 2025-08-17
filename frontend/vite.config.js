// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],

  server: {
    host: '0.0.0.0', // Accept all network connections
    port: 5173,
    strictPort: true,

    // 👇 Critical: HMR must use the same host as ngrok
    hmr: {
      clientPort: 443,
      protocol: 'wss', // Use secure WebSocket over HTTPS
      host: 'c4eea19bc3e3.ngrok-free.app', // ← Replace with YOUR ngrok subdomain
    },
  },
});