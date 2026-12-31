import { defineConfig, devices } from '@playwright/test'

// Backend 8000'de calisiyor olmali (RapidQuizBackend: docker compose up -d).
// Indirme gerektirmemesi icin yerelde kurulu Edge kullanilir.
export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 90_000,
  workers: 1,
  use: { baseURL: 'http://localhost:5173' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: 'msedge' } },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel: 'msedge' } },
  ],
  webServer: { command: 'npm run dev', url: 'http://localhost:5173', reuseExistingServer: true },
})
