import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Runs like create-react-app: `npm start` -> http://localhost:3000, JSX allowed in .js files
export default defineConfig({
  plugins: [react({ include: /\.(js|jsx)$/ })],
  esbuild: { loader: 'jsx', include: /src\/.*\.js$/, exclude: [] },
  optimizeDeps: { esbuildOptions: { loader: { '.js': 'jsx' } } },
  server: { port: 3000, strictPort: true, open: true },
});
