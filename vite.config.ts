import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['packages/**/*.spec.{ts,tsx}'],
    alias: {
      'vitest/globals': 'vitest/globals',
      jest: 'vitest',
      '@jest/globals': 'vitest/globals',
    },
  },
})
