import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig(({ mode }) => {
  const pages = mode === 'pages'
  return {
    // The repository root is served verbatim by Pages. Keep Vite's input
    // separate from the compiled index.html and assets it publishes there.
    root: 'src',
    base: './',
    publicDir: false,
    plugins: pages ? [] : [viteSingleFile()],
    build: {
      target: 'es2022',
      outDir: pages ? '../dist/site' : '../dist',
      emptyOutDir: true,
      chunkSizeWarningLimit: pages ? 1100 : 7000,
      ...(pages ? { assetsInlineLimit: 1024 } : {}),
    },
  }
})
