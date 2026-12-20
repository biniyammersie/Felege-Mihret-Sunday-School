import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const amharicBibleProxy = {
  '/api/amharic-bible': {
    target: 'https://openamharicbible.vercel.app',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api\/amharic-bible/, '/api/am'),
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: amharicBibleProxy,
  },
  preview: {
    proxy: amharicBibleProxy,
  },
});
