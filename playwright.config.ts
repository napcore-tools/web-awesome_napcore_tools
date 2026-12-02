import { defineConfig, devices } from '@playwright/test';
import { createServer, type AddressInfo } from 'node:net';

/**
 * Playwright Configuration for Awesome NAPCORE Tools
 *
 * Starts a development server of this checkout and checks that all pages render,
 * including the dynamic routes (tools, categories, standards) and the files served
 * by the dev plugins (OKF bundle, llms.txt).
 *
 * The server always runs on a free port of its own and is never shared with a
 * server that is already running, so a run in a worktree tests the worktree, and a
 * `npm run dev` on port 5173 is neither reused nor displaced.
 */

/** Asks the OS for a port that is free at the moment. */
function findFreePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.on('error', reject);
    server.listen(0, () => {
      const { port } = server.address() as AddressInfo;
      server.close(() => resolve(port));
    });
  });
}

// The config is loaded again in every worker. Workers inherit the environment of
// the main process, so they all read the port chosen there.
process.env.E2E_PORT ??= String(await findFreePort());
const baseURL = `http://localhost:${process.env.E2E_PORT}`;

export default defineConfig({
  testDir: './tests/e2e',

  // Run tests in parallel for faster execution
  fullyParallel: true,

  // Fail the build on CI if you accidentally left test.only in the source code
  forbidOnly: !!process.env.CI,

  // Retry on CI only
  retries: process.env.CI ? 2 : 0,

  // Opt out of parallel tests on CI
  workers: process.env.CI ? 1 : undefined,

  // Write the HTML report without serving it, so a failed run exits instead of
  // waiting for Ctrl+C. Open it with `npx playwright show-report`.
  reporter: [['html', { open: 'never' }]],

  use: {
    baseURL,

    // Collect trace when retrying the failed test
    trace: 'on-first-retry',

    // Screenshot on failure
    screenshot: 'only-on-failure',
  },

  // Configure projects for major browsers
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  // Start a dev server of this checkout. `--strictPort` makes it fail instead of
  // moving to another port, should the chosen one be taken in the meantime.
  webServer: {
    command: `npm run dev -- --port ${process.env.E2E_PORT} --strictPort`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120000, // 2 minutes to start server
  },
});
