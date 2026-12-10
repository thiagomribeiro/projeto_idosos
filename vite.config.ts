import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Relative base: the build works at a domain root or in any subfolder
  // (the cPanel deploy goes to public_html/info042026/projeto_idosos/).
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        demandante: 'demandante.html',
      },
    },
  },
});
