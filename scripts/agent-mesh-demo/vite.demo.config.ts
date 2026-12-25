// Builds demo.html: the real web app, with the host answered in the page (src/demo-host.ts).
import path from 'node:path'
import { defineConfig } from 'vite'
import { common } from './vite.config'

export default defineConfig({
  ...common,
  base: './',
  publicDir: false,
  resolve: { alias: [{ find: /^(@\/highlight|(@\/components|\.)\/terminal-view)$/, replacement: path.resolve(import.meta.dirname, 'src/demo-stubs.tsx') }, { find: /^\.\/transport$/, replacement: path.resolve(import.meta.dirname, 'src/demo-host.ts') }, { find: '@', replacement: path.resolve(import.meta.dirname, 'src') }] },
  build: { outDir: 'dist-demo', emptyOutDir: true, target: ['es2022', 'safari16'], rollupOptions: { input: path.resolve(import.meta.dirname, 'demo.html') } },
})
