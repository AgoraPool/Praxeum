import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig(({ mode }) => {
  const pages = mode === 'pages'
  return {
    // All imports resolve from the current document, including /AncapBrain/.
    base: './',
    publicDir: false,
    plugins: pages ? [] : [viteSingleFile()],
    build: {
      target: 'es2022',
      outDir: pages ? 'dist/site' : 'dist',
      chunkSizeWarningLimit: pages ? 1100 : 7000,
      ...(pages ? { assetsInlineLimit: 1024 } : {}),
    },
  }
})
