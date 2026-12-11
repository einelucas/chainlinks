import { expect, test } from "@playwright/test";

for (const route of ["/", "/login", "/register"]) {
  test(`renders ${route} without horizontal overflow and loads Manrope`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(route);
    await expect(page.locator("h1")).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => getComputedStyle(document.body).fontFamily)).toContain("Manrope");
    expect(await page.evaluate(() => document.fonts.check('16px "Manrope Variable"'))).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 2)).toBe(true);
    expect(errors).toEqual([]);
  });
}
test("login form and signup navigation", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("textbox", { name: "Email" }).fill("test@example.com");
  const password = page.getByLabel(/^Senha/);
  await expect(password).toHaveAttribute("type", "password");
  await password.fill("example-password");
  await expect(password).toHaveValue("example-password");
  await expect(page.getByRole("button", { name: "Entrar", exact: true })).toBeEnabled();
  await page.getByRole("link", { name: "Criar conta" }).click();
  await expect(page).toHaveURL(/\/register$/);
  await page.getByLabel("Nome de usuário").fill("TEST User");
  await expect(page.getByLabel("Nome de usuário")).toHaveValue("testuser");
});
test("landing FAQ is interactive", async ({ page }) => {
  await page.goto("/");
  const buttons = page.locator(".faq-list .MuiAccordionSummary-root");
  await expect(buttons.first()).toHaveAttribute("aria-expanded", "true");
  await buttons.first().click();
  await expect(buttons.first()).toHaveAttribute("aria-expanded", "false");
});
