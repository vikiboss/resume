import { readFileSync } from 'node:fs'
import babel from '@rolldown/plugin-babel'
import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import ViteRestart from 'vite-plugin-restart'
import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import pkg from './package.json' with { type: 'json' }

const filename = `resume.${process.env.DATA_ENV || 'online'}.json`
const rawJsonResume = readFileSync(filename, 'utf-8')
const version = pkg.version || '1.0.0'
const buildTime = Date.now()

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    ViteRestart({ restart: ['./**/resume.*.json'] }),
    cloudflare(),
  ],
  define: {
    __RESUME_DATA__: JSON.stringify(rawJsonResume),
    __RESUME_VERSION__: JSON.stringify(version),
    __BUILD_TIMESTAMP__: JSON.stringify(buildTime),
  },
  resolve: {
    tsconfigPaths: true,
  },
  css: {
    transformer: 'lightningcss',
  },
  devtools: process.env.NODE_ENV !== 'production',
})
