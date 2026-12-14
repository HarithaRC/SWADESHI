# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: production.spec.js >> 05 - Empty registration shows validation error
- Location: tests\production.spec.js:44:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: /create account/i })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - main [ref=e2]:
    - region "This page doesn’t exist" [ref=e3]:
      - heading "This page doesn’t exist" [level=1] [ref=e4]
      - paragraph [ref=e5]: It may have been moved, removed, or never existed.
      - generic "HTTP status, error code, and request ID" [ref=e6]:
        - paragraph [ref=e7]: 404 NOT_FOUND
        - paragraph [ref=e8]: bom1::b8th8-1797256781338-d39ad2da7597
  - generic "Documentation, logs, and debugging actions" [ref=e9]:
    - link "View NOT_FOUND documentation" [ref=e10] [cursor=pointer]:
      - /url: https://vercel.com/docs/errors/not_found
      - generic [ref=e11]: View Documentation
    - button "Copy NOT_FOUND debugging instructions to clipboard" [ref=e14] [cursor=pointer]:
      - generic [ref=e15]: Copy Debug Prompt
    - status [ref=e16]
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | const BACKEND = "https://swadeshi-backend-j0v1.onrender.com";
  4  | 
  5  | test("01 - SWADESHI website loads", async ({ page }) => {
  6  |   const response = await page.goto("/");
  7  | 
  8  |   expect(response.status()).toBe(200);
  9  |   await expect(page).toHaveURL(/swadeshi-theta\.vercel\.app/);
  10 | });
  11 | 
  12 | test("02 - Backend health check", async ({ request }) => {
  13 |   const response = await request.get(`${BACKEND}/api/health`);
  14 | 
  15 |   expect(response.status()).toBe(200);
  16 | 
  17 |   const data = await response.json();
  18 |   expect(data.success).toBe(true);
  19 |   expect(data.data.status).toBe("ok");
  20 | });
  21 | 
  22 | test("03 - Homepage API responds", async ({ request }) => {
  23 |   const response = await request.get(
  24 |     `${BACKEND}/api/v1/public/homepage`
  25 |   );
  26 | 
  27 |   expect(response.status()).toBe(200);
  28 | });
  29 | 
  30 | 
  31 | 
  32 | test("04 - Debug registration page", async ({ page }) => {
  33 |   const response = await page.goto("/signup");
  34 | 
  35 |   console.log("URL:", page.url());
  36 |   console.log("STATUS:", response?.status());
  37 |   console.log("TITLE:", await page.title());
  38 |   console.log(
  39 |     "PAGE CONTENT:",
  40 |     (await page.locator("body").innerText()).slice(0, 1500)
  41 |   );
  42 | });
  43 | 
  44 | test("05 - Empty registration shows validation error", async ({ page }) => {
  45 |   await page.goto("/signup");
  46 | 
> 47 |   await page.getByRole("button", { name: /create account/i }).click();
     |                                                               ^ Error: locator.click: Test timeout of 30000ms exceeded.
  48 | 
  49 |   await expect(page.getByRole("alert")).toHaveText(
  50 |     "Please enter your full name."
  51 |   );
  52 | });
  53 | 
  54 | test("06 - Invalid phone number is rejected", async ({ page }) => {
  55 |   await page.goto("/signup");
  56 | 
  57 |   await page.getByLabel("Full Name").fill("Test User");
  58 |   await page.getByLabel("Email Address").fill("test@example.com");
  59 |   await page.getByLabel("Phone Number").fill("12345");
  60 | 
  61 |   await page.getByRole("button", { name: /create account/i }).click();
  62 | 
  63 |   await expect(page.getByRole("alert")).toHaveText(
  64 |     "Please enter a valid 10-digit phone number."
  65 |   );
  66 | });
  67 | 
  68 | test("07 - Password mismatch is rejected", async ({ page }) => {
  69 |   await page.goto("/signup");
  70 | 
  71 |   await page.getByLabel("Full Name").fill("Test User");
  72 |   await page.getByLabel("Email Address").fill("test@example.com");
  73 |   await page.getByLabel("Phone Number").fill("9876543210");
  74 |   await page.getByLabel("Password", { exact: true }).fill("Test@1234");
  75 |   await page.getByLabel("Confirm Password").fill("Wrong@1234");
  76 | 
  77 |   await page.getByRole("button", { name: /create account/i }).click();
  78 | 
  79 |   await expect(page.getByRole("alert")).toHaveText(
  80 |     "Passwords do not match."
  81 |   );
  82 | });
  83 | 
```