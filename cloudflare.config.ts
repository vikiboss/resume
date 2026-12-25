import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'resume',
    compatibilityDate: '2026-12-25',
    assets: {
      notFoundHandling: 'single-page-application',
    },
  },
})
