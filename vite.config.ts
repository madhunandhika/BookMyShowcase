import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies static HTML/CSS/JS/images and BookMyShowcase.zip into dist/
      // so root-relative paths resolve identically in production builds.
      {
        name: 'copy-static-showcase-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const staticDirs = ['css', 'js', 'images', 'src/assets'];
          for (const dirName of staticDirs) {
            const srcPath = path.resolve(__dirname, dirName);
            const destPath = path.resolve(distDir, dirName);
            if (fs.existsSync(distDir) && fs.existsSync(srcPath)) {
              fs.cpSync(srcPath, destPath, {recursive: true, force: true});
            }
          }
          const zipSrc = path.resolve(__dirname, 'BookMyShowcase.zip');
          const zipDest = path.resolve(distDir, 'BookMyShowcase.zip');
          if (fs.existsSync(distDir) && fs.existsSync(zipSrc)) {
            fs.copyFileSync(zipSrc, zipDest);
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          booking: path.resolve(__dirname, 'booking.html'),
          confirmation: path.resolve(__dirname, 'confirmation.html'),
          login: path.resolve(__dirname, 'login.html'),
          register: path.resolve(__dirname, 'register.html'),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
