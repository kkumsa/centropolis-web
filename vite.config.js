import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
// import path from 'path'
import process from 'process' // Add this line

const vueSrc = './src'

export default ({ mode }) => {
  console.log('mode====>>>>', mode)
  process.env = { ...process.env, ...loadEnv(mode, process.cwd()) }
  // import.meta.env.VITE_NAME available here with: process.env.VITE_NAME
  // import.meta.env.VITE_PORT available here with: process.env.VITE_PORT
  return defineConfig({
    plugins: [vue()],
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            // @use "./src/styles/style.scss";
          `
        }
      }
    },
    resolve: {
      alias: {
        '@': new URL(vueSrc, import.meta.url).pathname,
        '~@': new URL(vueSrc, import.meta.url).pathname
      }
    },
    server: {
      port: process.env.VITE_PORT,
      proxy: {
        '/api/v1/': {
          target: process.env.VITE_IMAGE_BASE_URL,
          changeOrigin: true,
          secure: false
          // rewrite: (path) => path.replace(/^\/api/, ""),
        }
      }
    },
    build: {
      chunkSizeWarningLimit: 3000
    }
  })
}
