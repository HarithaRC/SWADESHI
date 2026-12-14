# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: production.spec.js >> 01 - SWADESHI website loads
- Location: tests\production.spec.js:5:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://swadeshi-theta.vercel.app/", waiting until "load"

```

# Test source

```ts
  1   | import { test, expect } from "@playwright/test";
  2   | 
  3   | const BACKEND = "https://swadeshi-backend-j0v1.onrender.com";
  4   | 
  5   | test("01 - SWADESHI website loads", async ({ page }) => {
> 6   |   const response = await page.goto("/");
      |                               ^ Error: page.goto: Test timeout of 30000ms exceeded.
  7   | 
  8   |   expect(response.status()).toBe(200);
  9   |   await expect(page).toHaveURL(/swadeshi-theta\.vercel\.app/);
  10  | });
  11  | 
  12  | test("02 - Backend health check", async ({ request }) => {
  13  |   const response = await request.get(`${BACKEND}/api/health`);
  14  | 
  15  |   expect(response.status()).toBe(200);
  16  | 
  17  |   const data = await response.json();
  18  |   expect(data.success).toBe(true);
  19  |   expect(data.data.status).toBe("ok");
  20  | });
  21  | 
  22  | test("03 - Homepage API responds", async ({ request }) => {
  23  |   const response = await request.get(
  24  |     `${BACKEND}/api/v1/public/homepage`
  25  |   );
  26  | 
  27  |   expect(response.status()).toBe(200);
  28  | });
  29  | 
  30  | 
  31  | 
  32  | test("04 - Debug registration page", async ({ page }) => {
  33  |   const response = await page.goto("/signup");
  34  | 
  35  |   console.log("URL:", page.url());
  36  |   console.log("STATUS:", response?.status());
  37  |   console.log("TITLE:", await page.title());
  38  |   console.log(
  39  |     "PAGE CONTENT:",
  40  |     (await page.locator("body").innerText()).slice(0, 1500)
  41  |   );
  42  | });
  43  | 
  44  | test("05 - Empty registration shows validation error", async ({ page }) => {
  45  |   await page.goto("/signup");
  46  | 
  47  |   await page.getByRole("button", { name: /create account/i }).click();
  48  | 
  49  |   await expect(page.getByRole("alert")).toHaveText(
  50  |     "Please enter your full name."
  51  |   );
  52  | });
  53  | 
  54  | test("06 - Invalid phone number is rejected", async ({ page }) => {
  55  |   await page.goto("/signup");
  56  | 
  57  |   await page.getByLabel("Full Name").fill("Test User");
  58  |   await page.getByLabel("Email Address").fill("test@example.com");
  59  |   await page.getByLabel("Phone Number").fill("12345");
  60  | 
  61  |   await page.getByRole("button", { name: /create account/i }).click();
  62  | 
  63  |   await expect(page.getByRole("alert")).toHaveText(
  64  |     "Please enter a valid 10-digit phone number."
  65  |   );
  66  | });
  67  | 
  68  | test("07 - Password mismatch is rejected", async ({ page }) => {
  69  |   await page.goto("/signup");
  70  | 
  71  |   await page.getByLabel("Full Name").fill("Test User");
  72  |   await page.getByLabel("Email Address").fill("test@example.com");
  73  |   await page.getByLabel("Phone Number").fill("9876543210");
  74  |   await page.getByLabel("Password", { exact: true }).fill("Test@1234");
  75  |   await page.getByLabel("Confirm Password").fill("Wrong@1234");
  76  | 
  77  |   await page.getByRole("button", { name: /create account/i }).click();
  78  | 
  79  |   await expect(page.getByRole("alert")).toHaveText(
  80  |     "Passwords do not match."
  81  |   );
  82  | });
  83  | 
  84  | 
  85  | test("08 - Login page loads correctly", async ({ page }) => {
  86  |   await page.goto("/login");
  87  | 
  88  |   await expect(
  89  |     page.getByRole("heading", { name: "Sign in to your account" })
  90  |   ).toBeVisible();
  91  | 
  92  |   await expect(page.locator("#email")).toBeVisible();
  93  |   await expect(page.locator("#password")).toBeVisible();
  94  |   await expect(
  95  |     page.getByRole("button", { name: /sign in/i })
  96  |   ).toBeVisible();
  97  | });
  98  | 
  99  | test("09 - Login fields are required", async ({ page }) => {
  100 |   await page.goto("/login");
  101 | 
  102 |   await expect(page.locator("#email")).toHaveAttribute("required", "");
  103 |   await expect(page.locator("#password")).toHaveAttribute("required", "");
  104 | });
  105 | 
  106 | test("10 - Invalid email format is rejected", async ({ page }) => {
```