import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  use: {
    baseURL: 'http://localhost:5173',
    channel: 'chrome',
  },
  // The app must already be running (started by npm run dev externally)
  // For npm test, we use a webServer to start it
  webServer: [
    {
      command: 'uv run uvicorn backend.app.main:app --port 8000',
      port: 8000,
      reuseExistingServer: true,
      timeout: 30_000,
    },
    {
      command: 'npm run dev --workspace=frontend',
      port: 5173,
      reuseExistingServer: true,
      timeout: 30_000,
    },
  ],
})
