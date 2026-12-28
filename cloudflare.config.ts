import { defineConfig, defineWorker } from '@cloudflare/config'

export default defineConfig({
  worker: defineWorker({
    name: 'amrutha-nature-foods',
    compatibilityDate: '2026-02-24',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: '@tanstack/react-start/server-entry',
  }),
})
