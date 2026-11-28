// CVX-TEST-001
import { defineConfig } from 'vitest/config';
export default defineConfig({
  test: {
    environment: 'node',                // use 'jsdom' for DOM tests
    include: ['**/*.test.ts'],
    coverage: { provider: 'v8', reporter: ['text', 'html'], thresholds: { lines: 80, functions: 80, branches: 70 } },
  },
});
