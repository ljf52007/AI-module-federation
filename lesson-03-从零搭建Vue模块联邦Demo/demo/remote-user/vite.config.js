import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    vue(),
    federation({
      name: 'remoteUser',
      filename: 'remoteEntry.js',
      exposes: {
        './UserCard': './src/components/UserCard.vue'
      },
      shared: ['vue']
    })
  ],
  server: {
    port: 5001
  },
  preview: {
    port: 5001
  },
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false
  }
})
