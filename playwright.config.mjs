import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    browserName: 'chromium',
    launchOptions: process.env.PLAYWRIGHT_CHROME_PATH
      ? { executablePath: process.env.PLAYWRIGHT_CHROME_PATH }
      : {}
  },
  webServer: {
    command: 'npm run build && npm start',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: false,
    env: {
      PORT: '4173',
      REACT_APP_GOOGLE_MAPS_API_KEY: 'browser-test-key',
      REACT_APP_OPEN_WEATHER_API_KEY: 'browser-test-key'
    }
  }
})
