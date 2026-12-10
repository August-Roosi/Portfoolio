import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), {
    name: 'site-analytics',
    apply: 'build',
    transformIndexHtml: () => [{
      tag: 'script',
      attrs: {
        defer: true,
        src: 'https://pisuhand.ee/site-metrics/script.js',
        'data-host-url': 'https://pisuhand.ee/site-metrics',
        'data-website-id': mode === 'prelive' ? 'c60d90a3-7072-4c09-8a84-f55a2e31c299' : '85dae7b8-4b22-474a-b872-7961d543ab0b',
        'data-domains': mode === 'prelive' ? 'pisuhand.tail92e670.ts.net' : 'portfoolio.augustroosi.ee',
        'data-exclude-search': 'true',
        'data-exclude-hash': 'true',
        'data-do-not-track': 'true',
      },
      injectTo: 'head' as const,
    }],
  }],
  server: {
    watch: { ignored: ['**/.claude/**', '**/.agents/**', '**/.codex/**'] },
  },
}))
