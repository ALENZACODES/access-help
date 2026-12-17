import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

async function expectNoSeriousAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
}

test("home shows the App, the prototype notice, and the build identifier", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("the App").first()).toBeVisible();
  await expect(page.getByText(/Prototype/)).toBeVisible();
  await expect(page.getByText("access-help-0.1.0")).toBeVisible();
  await expectNoSeriousAxeViolations(page);
});

test("the skip link is the first tab stop and About opens from the keyboard", async ({ page }) => {
  await page.goto("/");
  // Wait until the page has rendered and settled, so a late render or reload cannot swallow the Tab.
  await expect(page.getByText("access-help-0.1.0")).toBeVisible();
  await page.waitForLoadState("networkidle");
  await page.locator("body").evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  await page.getByRole("link", { name: "About", exact: true }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "About" })).toBeVisible();
  await expect(page.getByText("The App does not give medical advice, legal advice, or a benefits decision.")).toBeVisible();
  await expect(page.getByText(/not affiliated/i).first()).toBeVisible();
  await expectNoSeriousAxeViolations(page);
});

test("help search, article, and back work by keyboard", async ({ page }) => {
  await page.goto("/");
  const search = page.getByRole("searchbox", { name: "Search help" });
  await search.focus();
  await search.fill("toilette");
  const hit = page.getByRole("button", { name: "Labels and unknowns" });
  await expect(hit).toBeVisible();
  await hit.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Labels and unknowns" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "What the App does", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "What the App does not do" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "What data it uses" })).toBeVisible();
  await page.getByRole("button", { name: "Back to help" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Help" })).toBeVisible();
  await expectNoSeriousAxeViolations(page);
});

test("unreviewed safety articles stay hidden and emergency contacts stay on screen", async ({ page }) => {
  await page.goto("/");
  const contacts = page.getByRole("region", { name: "Emergency contacts" });
  await expect(contacts).toBeVisible();
  await expect(contacts).toContainText("911");
  await expect(contacts).toContainText("9-8-8");
  await expect(contacts).toContainText("811");
  await expect(contacts).toContainText("211");
  await expect(contacts).toContainText("1-866-531-2600");
  await expect(contacts).toContainText("1-800-268-9017");
  await expect(page.getByRole("link", { name: "Crisis support" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Get help now" })).toHaveCount(0);
  await page.goto("/help/crisis-support");
  await expect(page.getByRole("heading", { name: "This article is not published" })).toBeVisible();
  await expect(page.getByText("Ask you to type suicidal thoughts into the App.")).toHaveCount(0);
  await page.getByRole("button", { name: "Français" }).click();
  await expect(page.getByRole("region", { name: "Contacts d’urgence" })).toContainText("9-8-8");
  await expect(page.getByRole("heading", { name: "Cet article n’est pas publié" })).toBeVisible();
  await expect(page.getByText("Vous demander d’écrire des idées suicidaires dans l’application.")).toHaveCount(0);
  await page.goto("/");
  await page.getByRole("link", { name: "Étiquettes et inconnus" }).click();
  const doesNotHeading = page.getByRole("heading", {
    name: "Ce que l\u2019application ne fait pas",
    exact: true,
  });
  await expect(doesNotHeading).toBeVisible();
  const headingText = await doesNotHeading.innerText();
  expect(headingText).toBe("Ce que l\u2019application ne fait pas");
  expect(headingText).toContain("\u2019");
  expect(headingText).not.toContain("'");
  await expectNoSeriousAxeViolations(page);
});

test("French persists and still switches while offline", async ({ page, context }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Français" }).click();
  await expect(page.getByRole("heading", { name: "Aide" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Communauté" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Aide" })).toBeVisible();
  await context.setOffline(true);
  await page.getByRole("button", { name: "English" }).click();
  await expect(page.getByRole("heading", { name: "Help" })).toBeVisible();
  await expect(page.getByRole("status").filter({ hasText: "offline" })).toBeVisible();
  await context.setOffline(false);
});

test("directory, events, and safety have no registration or tip form", async ({ page }) => {
  await page.goto("/community");
  await expect(page.getByText("does not replace any organisation's services")).toBeVisible();
  await expect(page.getByText("Not listed as a current programme")).toBeVisible();
  await expect(page.getByText("No organisation contact page is included.")).toBeVisible();
  const forbiddenDomain = `${String.fromCharCode(115, 99, 105, 111, 110, 116, 97, 114, 105, 111)}.org`;
  await expect(page.getByText(`referrals@${forbiddenDomain}`)).toHaveCount(0);
  await expect(page.locator('#main a[href^="tel:"], #main a[href^="mailto:"]')).toHaveCount(0);
  await expect(page.getByText("is not affiliated with")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Membership and community" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: /peer support page/i })).toHaveCount(0);
  await page.getByRole("button", { name: "Français" }).click();
  await expect(page.getByText("ne remplace les services d'aucune organisation")).toBeVisible();
  await page.getByRole("button", { name: "English" }).click();
  await expect(page.locator("textarea")).toHaveCount(0);
  await expectNoSeriousAxeViolations(page);

  await page.goto("/community/events");
  await expect(page.getByRole("heading", { name: /Demonstration event/ }).first()).toBeVisible();
  await page.getByRole("button", { name: "Open the listing" }).first().click();
  await expect(page.getByRole("link", { name: /Registration on the organisation/ })).toHaveAttribute("href", "https://example.invalid/peer-programme");
  await expect(page.locator("form")).toHaveCount(0);
  await expect(page.getByText("Per-event data is not confirmed for this date.").first()).toBeVisible();
  await expectNoSeriousAxeViolations(page);

  await page.goto("/community/safety");
  await expect(page.getByText("This is not running in the prototype.")).toHaveCount(6);
  await expect(page.locator("textarea")).toHaveCount(0);
  await expectNoSeriousAxeViolations(page);
});

test("the unreviewed clinical boundaries article is not shown", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Clinical boundaries" })).toHaveCount(0);
  await page.goto("/help/clinical-boundaries");
  await expect(page.getByRole("heading", { name: "This article is not published" })).toBeVisible();
  await expect(page.getByRole("table", { name: /Clinical boundaries/ })).toHaveCount(0);
  await expect(page.getByText("The default is no change.")).toHaveCount(0);
  await expectNoSeriousAxeViolations(page);
  await page.getByRole("button", { name: "Français" }).click();
  await expect(page.getByRole("heading", { name: "Cet article n’est pas publié" })).toBeVisible();
  await expect(page.getByRole("table", { name: /Limites cliniques/ })).toHaveCount(0);
  await expectNoSeriousAxeViolations(page);
});

test("emergency contacts stay on screen and can be reached at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/");
  const region = page.getByRole("region", { name: "Emergency contacts" });
  await expect(region).toBeVisible();
  await expect(region).toContainText("911");
  const call = region.getByRole("link", { name: "911" });
  await call.focus();
  await expect(call).toBeFocused();
  await expectNoSeriousAxeViolations(page);
  await page.getByRole("button", { name: "Français" }).click();
  const french = page.getByRole("region", { name: "Contacts d’urgence" });
  await expect(french).toContainText("9-8-8");
  const frenchCall = french.getByRole("link", { name: "911" });
  await frenchCall.focus();
  await expect(frenchCall).toBeFocused();
  await expectNoSeriousAxeViolations(page);
});

test("the phone width does not scroll sideways", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const wider = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(wider).toBe(false);
  await page.goto("/help/labels");
  const articleWider = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(articleWider).toBe(false);
  await expect(page.getByRole("heading", { name: "Labels and unknowns" })).toBeVisible();
});

test("practice review does not publish health advice or store a crisis", async ({ page }) => {
  await page.goto("/practice");
  await expectNoSeriousAxeViolations(page);
  await page.getByLabel("Display name").fill("Side door");
  await page.getByLabel("Practical tip").fill("I want to die");
  await page.getByRole("checkbox", { name: "I am 16 or older." }).check();
  await page.getByRole("button", { name: "Submit for review on this device" }).click();
  await expect(page.getByRole("status").filter({ hasText: "does not save this text" })).toBeVisible();
  await expect(page.getByRole("listitem").filter({ hasText: "I want to die" })).toHaveCount(0);

  await page.getByLabel("Practical tip").fill("Catheterize every 4 hours.");
  await page.getByRole("button", { name: "Submit for review on this device" }).click();
  await page.getByRole("button", { name: "Publish after human review" }).click();
  await expect(page.getByRole("status").filter({ hasText: /health advice/i })).toBeVisible();
  await expect(page.getByText("Community tips are not yet available.")).toBeVisible();
});

test("glossary page lists terms, pluralizes the count, and has no axe violations", async ({ page }) => {
  await page.goto("/glossary");
  await expect(page.getByRole("heading", { name: "Accessibility terms" })).toBeVisible();
  const allCount = page.getByRole("status").filter({ hasText: /terms$/ });
  await expect(allCount).toBeVisible();
  const allText = await allCount.innerText();
  expect(allText).toMatch(/^\d+ terms$/);
  expect(allText).not.toBe("1 terms");

  await page.getByLabel("Search terms").fill("elevator");
  await expect(page.getByRole("status").filter({ hasText: /^1 term$/ })).toHaveText("1 term");
  await expect(page.locator("dt", { hasText: "Elevator" })).toBeVisible();
  await expectNoSeriousAxeViolations(page);

  const parking = page.locator("dt", { hasText: "Accessible parking" });
  // After clearing the search, the parking term is on the page.
  await page.getByLabel("Search terms").fill("");
  await expect(parking).toBeVisible();
  const parkingDef = page.locator("dt", { hasText: "Accessible parking" }).locator("xpath=following-sibling::dd[1]");
  await expect(parkingDef).toHaveText("A parking space the place marks as accessible.");
  await expect(parkingDef).not.toHaveText(/permit|eligib/i);

  await expectNoSeriousAxeViolations(page);

  await page.getByRole("button", { name: "Français" }).click();
  await expect(page.getByRole("heading", { name: "Termes d\u2019accessibilité" })).toBeVisible();
  await expect(page.getByRole("status").filter({ hasText: /termes$/ })).toBeVisible();
  await page.getByLabel("Rechercher des termes").fill("Ascenseur");
  await expect(page.getByRole("status").filter({ hasText: /^1 terme$/ })).toHaveText("1 terme");
  await expect(page.locator("dt", { hasText: "Ascenseur" })).toBeVisible();
  await expectNoSeriousAxeViolations(page);
  const parkingFr = page.locator("dt", { hasText: "Stationnement accessible" });
  await page.getByLabel("Rechercher des termes").fill("");
  await expect(parkingFr).toBeVisible();
  const parkingDefFr = parkingFr.locator("xpath=following-sibling::dd[1]");
  await expect(parkingDefFr).toHaveText("Une place de stationnement que le lieu indique comme accessible.");
  await expect(parkingDefFr).not.toHaveText(/permis|admissib/i);
  await expectNoSeriousAxeViolations(page);
});
