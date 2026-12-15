import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('./frontend', import.meta.url));
export default defineConfig({
    root,
    server: { proxy: { '/stocks': 'http://localhost:3000' } },
    preview: { proxy: { '/stocks': 'http://localhost:3000' } },
    build: {
        outDir: resolve(root, '../public'), emptyOutDir: true, sourcemap: false,
        rollupOptions: { output: { inlineDynamicImports: true, entryFileNames: 'assets/bundle.js', assetFileNames: 'assets/[name]-[hash][extname]' } }
    }
});
