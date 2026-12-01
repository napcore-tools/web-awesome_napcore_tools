import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawnSync } from 'child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Workaround for https://github.com/vitest-dev/vitest/issues/11872: on Windows, a Vitest
// CLI started from a lowercase drive letter (`c:\…`, as VS Code terminals open the
// project) loads two copies of its runtime and every suite fails with "Vitest failed to
// find the runner". Run the same command again with the drive letter in upper case.
const upperDrive = (p: string) => p.replace(/^[a-z]:/, (d) => d.toUpperCase());
const cli = process.argv[1] ?? '';
if (process.platform === 'win32' && /^[a-z]:/.test(cli) && path.basename(cli) === 'vitest.mjs') {
  const result = spawnSync(process.execPath, [...process.execArgv, upperDrive(cli), ...process.argv.slice(2)], {
    cwd: upperDrive(process.cwd()),
    stdio: 'inherit',
  });
  process.exit(result.status ?? 1);
}

export default defineConfig({
  plugins: [vue({ template: { transformAssetUrls: false } })],
  test: {
    // Use jsdom for DOM testing
    environment: 'jsdom',

    // Setup files for test utilities
    setupFiles: ['./tests/setup.ts'],

    // Include pattern for test files (only unit tests)
    include: ['tests/unit/**/*.{test,spec}.{ts,tsx}'],

    // Exclude directories and E2E tests
    exclude: ['node_modules', 'dist', '.idea', '.git', '.cache', '.vitepress', 'tests/*.spec.ts'],

    // Coverage configuration
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'json', 'lcov'],
      exclude: [
        'node_modules/',
        'tests/',
        'tests/setup.ts',
        '**/*.config.ts',
        '**/types/**',
        'docs/.vitepress/plugins/**',
      ],
      // lines: 70,
      // functions: 70,
      // branches: 70,
      // statements: 70,
    },

    // Global test timeout
    testTimeout: 10000,

    // Globals to avoid importing describe, it, etc.
    globals: true,

    // Disable isolation for data loaders
    isolate: false,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './docs/.vitepress'),
    },
  },
});
