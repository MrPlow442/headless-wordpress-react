import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const isProd = mode === 'production';

  return {
    plugins: [
      react()
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        '@components': path.resolve(__dirname, './src/components'),
        '@hooks': path.resolve(__dirname, './src/hooks'),
        '@services': path.resolve(__dirname, './src/services'),
        '@models': path.resolve(__dirname, './src/models'),
        '@utils': path.resolve(__dirname, './src/utils'),
      },
    },
    build: {
      outDir: 'build',
      emptyOutDir: true,
      manifest: true,
      target: 'ES2020',
      rollupOptions: {
        input: 'src/main.tsx',
        output: {
          entryFileNames: isProd
            ? 'assets/[name]-[hash].js'
            : 'assets/[name].js',

          chunkFileNames: isProd
            ? 'assets/[name]-[hash].js'
            : 'assets/[name].js',

          assetFileNames: (assetInfo) => {
            const info = assetInfo?.names?.[0].split('.');
            const ext = info[info.length - 1];

            if (/png|jpe?g|gif|svg|webp/.test(ext)) {
              return `images/[name]-[hash].[ext]`;
            } else if (/woff|woff2|eot|ttf|otf/.test(ext)) {
              return `fonts/[name]-[hash].[ext]`;
            } else if (ext === 'css') {
              return isProd
                ? `css/[name]-[hash].[ext]`
                : `css/[name].[ext]`;
            }
            return `assets/[name]-[hash].[ext]`;
          },
        },
      },
      minify: isProd ? 'esbuild' : false,
      sourcemap: !isProd ? 'inline' : false,
      esbuild: {
        minify: isProd,
        drop: isProd ? ['console', 'debugger'] : [],
        legalComments: isProd ? 'none' : 'inline'
      },
      server: {
        middlewareMode: true
      }
    }
  }
});
