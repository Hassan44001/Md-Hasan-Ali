import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    // Relative base ensures built assets resolve on root domains,
    // GitHub Pages subpaths (https://user.github.io/repo/), and local paths.
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Strips the raw-browser / raw-GitHub standalone fallback loader when Vite
      // is serving or building the app so dev and dist stay pure Vite outputs.
      {
        name: 'strip-standalone-fallback',
        transformIndexHtml(html: string): string {
          return html
            .replace(
              /\s*<script[^>]*data-standalone-fallback[^>]*>[\s\S]*?<\/script>/g,
              '',
            )
            .replace(
              /\s*<link[^>]*data-standalone-fallback[^>]*\/?>/g,
              '',
            );
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
