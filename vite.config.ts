import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  build: {
    modulePreload: false,
    cssCodeSplit: false,
    rolldownOptions: { output: { format: 'iife' } },
  },
  plugins: [{
    // La carpeta dist también se puede abrir directamente con file://.
    name: 'local-preview',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return html
          .replace('<script type="module" crossorigin src=', '<script defer src=')
          .replace('<link rel="stylesheet" crossorigin href=', '<link rel="stylesheet" href=')
      },
    },
  }],
})
