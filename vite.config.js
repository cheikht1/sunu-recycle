import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Le base path doit correspondre au nom du repo GitHub pour GitHub Pages.
// URL finale : https://<username>.github.io/sunu-recycle/
export default defineConfig({
    plugins: [react()],
    base: '/sunu-recycle/',
});
