// @ts-ignore
import { defineConfig } from '@playwright/test';

// @ts-ignore
export default defineConfig({
    testDir: './src/tests',
    use: {
        headless: false,
        viewport: { width: 1280, height: 720 },
        baseURL: 'https://portaal.fiu.dev/',
        screenshot: 'on',
        video: 'retain-on-failure',
    },
});
