import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  publicDir: false,
  plugins: [viteSingleFile()],
  build: { target: 'es2022', chunkSizeWarningLimit: 7000 },
})
