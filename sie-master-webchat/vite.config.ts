import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'SieMasterWebChat',
      formats: ['es', 'umd'],
      fileName: (format) => `sie-master-webchat.${format}.js`,
    },
    rollupOptions: {
      output: {
        assetFileNames: 'sie-master-webchat.[ext]',
      },
    },
    cssCodeSplit: false,
    minify: 'esbuild',
  },
})
