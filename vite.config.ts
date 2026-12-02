import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL('./index.html', import.meta.url)),
        kohinoor: fileURLToPath(new URL('./kohinoor/index.html', import.meta.url)),
        akashganga: fileURLToPath(new URL('./akashganga/index.html', import.meta.url)),
      },
    },
  },
})
