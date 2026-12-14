import { test, expect } from "@playwright/test";

const BACKEND = "https://swadeshi-backend-j0v1.onrender.com";

test("01 - SWADESHI website loads", async ({ page }) => {
  const response = await page.goto("/");

  expect(response.status()).toBe(200);
  await expect(page).toHaveURL(/swadeshi-theta\.vercel\.app/);
});

test("02 - Backend health check", async ({ request }) => {
  const response = await request.get(`${BACKEND}/api/health`);

  expect(response.status()).toBe(200);

  const data = await response.json();
  expect(data.success).toBe(true);
  expect(data.data.status).toBe("ok");
});

test("03 - Homepage API responds", async ({ request }) => {
  const response = await request.get(
    `${BACKEND}/api/v1/public/homepage`
  );

  expect(response.status()).toBe(200);
});



test("04 - Debug registration page", async ({ page }) => {
  const response = await page.goto("/signup");

  console.log("URL:", page.url());
  console.log("STATUS:", response?.status());
  console.log("TITLE:", await page.title());
  console.log(
    "PAGE CONTENT:",
    (await page.locator("body").innerText()).slice(0, 1500)
  );
});

test("05 - Empty registration shows validation error", async ({ page }) => {
  await page.goto("/signup");

  await page.getByRole("button", { name: /create account/i }).click();

  await expect(page.getByRole("alert")).toHaveText(
    "Please enter your full name."
  );
});

test("06 - Invalid phone number is rejected", async ({ page }) => {
  await page.goto("/signup");

  await page.getByLabel("Full Name").fill("Test User");
  await page.getByLabel("Email Address").fill("test@example.com");
  await page.getByLabel("Phone Number").fill("12345");

  await page.getByRole("button", { name: /create account/i }).click();

  await expect(page.getByRole("alert")).toHaveText(
    "Please enter a valid 10-digit phone number."
  );
});

test("07 - Password mismatch is rejected", async ({ page }) => {
  await page.goto("/signup");

  await page.getByLabel("Full Name").fill("Test User");
  await page.getByLabel("Email Address").fill("test@example.com");
  await page.getByLabel("Phone Number").fill("9876543210");
  await page.getByLabel("Password", { exact: true }).fill("Test@1234");
  await page.getByLabel("Confirm Password").fill("Wrong@1234");

  await page.getByRole("button", { name: /create account/i }).click();

  await expect(page.getByRole("alert")).toHaveText(
    "Passwords do not match."
  );
});
