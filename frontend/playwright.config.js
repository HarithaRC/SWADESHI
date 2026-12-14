import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  reporter: "list",
  use: {
    baseURL: "https://swadeshi-theta.vercel.app",
    browserName: "chromium",
    headless: true,
    trace: "on-first-retry",
  },
});