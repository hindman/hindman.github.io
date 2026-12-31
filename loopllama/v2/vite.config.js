import { defineConfig } from 'vite'

export default defineConfig(({ command }) => ({
  root: 'src',
  base: '/loopllama/v2/',
  envDir: '..',
  publicDir: '../public',
  build: {
    outDir: command === 'build' ? '..' : 'dist',
    emptyOutDir: false,
    chunkSizeWarningLimit: 700,  // kB; bundle is ~575 kB, splitting not worth it
  },
}))
