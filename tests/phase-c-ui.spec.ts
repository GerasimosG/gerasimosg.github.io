import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const minimumTargetSize = 44;

test.describe("Phase C responsive and accessible interface", () => {
  test("renders profile, experience, education, working principles, contact, and exact footer source", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 2, name: "Experience" })).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 2, name: "Research & Education" }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "How I work" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "About & contact" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "PhD Studies in Engineering" }),
    ).toBeVisible();
    await expect(
      page.getByText("PhD degree", { exact: false }),
    ).toHaveCount(1); // appears in boundary text, not as a degree claim

    const source = page.getByRole("contentinfo").getByRole("link", {
      name: "Source",
    });
    await expect(source).toHaveAttribute(
      "href",
      "https://github.com/GerasimosG/gerasimosg.github.io",
    );
    await expect(page.getByRole("contentinfo")).toContainText(
      new RegExp(`© ${new Date().getFullYear()} Gerasimos Giachos`, "u"),
    );
  });

  test("renders substantive detail in every non-project section", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator(".capability-list > div")).toHaveCount(4);
    await expect(page.locator(".adaptability-list > div")).toHaveCount(4);
    await expect(page.locator(".career-path > li")).toHaveCount(5);
    await expect(page.locator(".timeline-entry .entry-contribution")).toHaveCount(3);
    await expect(page.locator(".timeline-entry .focus-list li")).toHaveCount(14);
    await expect(page.locator(".education-entry .education-focus-list li")).toHaveCount(15);
    await expect(page.locator(".education-entry .selected-work")).toHaveCount(3);
    await expect(page.locator(".principles-grid .principle-practices li")).toHaveCount(12);
    await expect(page.locator(".collaboration-list > article")).toHaveCount(4);
    await expect(page.locator(".personal-note")).toContainText("arthouse films and series");
    await expect(page.locator(".personal-note")).toContainText("Olympiacos");
    await expect(page.locator(".personal-note")).toContainText("amateur footballer");
    await expect(page.locator(".contact-note")).toBeVisible();
  });

  test("keeps engineering-decision grids free of empty background tiles", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/");

    const firstProject = page.locator("details.project-disclosure").first();
    await firstProject.locator(":scope > summary").click();
    await expect(firstProject).toHaveAttribute("open", "");
    await expect(firstProject.locator(".decision-list")).toHaveCSS(
      "background-color",
      "rgba(0, 0, 0, 0)",
    );
    await expect(firstProject.locator(".decision-block").first()).toHaveCSS(
      "border-top-style",
      "solid",
    );
  });

  test("keeps the desktop Experience heading on one line", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1200 });
    await page.goto("/");

    const dimensions = await page
      .getByRole("heading", { level: 2, name: "Experience" })
      .evaluate((element) => {
        const style = getComputedStyle(element);
        return {
          height: element.getBoundingClientRect().height,
          lineHeight: Number.parseFloat(style.lineHeight),
        };
      });
    expect(dimensions.height).toBeLessThanOrEqual(dimensions.lineHeight * 1.2);
  });

  test("gives experience entries a readable full-width vertical layout", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1200 });
    await page.goto("/");

    const entries = page.locator(".timeline-entry");
    const first = await entries.nth(0).boundingBox();
    const second = await entries.nth(1).boundingBox();
    expect(first?.width).toBeGreaterThan(800);
    expect(second?.x).toBe(first?.x);
    expect(second?.y).toBeGreaterThan((first?.y ?? 0) + (first?.height ?? 0));

    const summary = entries.first().locator(".entry-summary");
    const lineHeight = await summary.evaluate((element) =>
      Number.parseFloat(getComputedStyle(element).lineHeight),
    );
    const fontSize = await summary.evaluate((element) =>
      Number.parseFloat(getComputedStyle(element).fontSize),
    );
    expect(lineHeight).toBeGreaterThanOrEqual(fontSize * 1.6);
  });

  test("uses the compact navigation before tablet labels can wrap", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/");

    await expect(page.locator("header .desktop-navigation")).toBeHidden();
    await expect(page.locator("header details.mobile-navigation > summary")).toBeVisible();
  });

  test("offers a named, keyboard-operable native mobile navigation", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const menu = page.locator("header details.mobile-navigation");
    const toggle = menu.locator(":scope > summary");
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAccessibleName("Navigation");
    await expect(menu).not.toHaveAttribute("open", "");

    await toggle.focus();
    await expect(toggle).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(menu).toHaveAttribute("open", "");
    await expect(menu.getByRole("link", { name: "Projects" })).toBeVisible();
    await page.keyboard.press("Space");
    await expect(menu).not.toHaveAttribute("open", "");
  });

  test("has no horizontal overflow at 320 pixels", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto("/");

    const dimensions = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("#projects details").last()).toBeVisible();
  });

  test("remains readable and operable at simulated 200 percent zoom", async ({ page }) => {
    await page.setViewportSize({ width: 720, height: 900 });
    await page.goto("/");
    await page.evaluate(() => {
      document.documentElement.style.zoom = "2";
    });

    const dimensions = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
    }));
    expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const disclosure = page.locator("#projects details.project-disclosure").nth(1);
    await disclosure.locator(":scope > summary").click();
    await expect(disclosure).toHaveAttribute("open", "");
  });

  test("gives visible mobile controls at least 44 by 44 CSS pixels", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const menu = page.locator("header details.mobile-navigation");
    await menu.locator(":scope > summary").click();
    const controls = page.locator('a:visible, summary:visible');
    const count = await controls.count();
    expect(count).toBeGreaterThan(0);

    for (let index = 0; index < count; index += 1) {
      const control = controls.nth(index);
      const box = await control.boundingBox();
      expect(box, `visible control ${index} has no bounding box`).not.toBeNull();
      expect(box?.width, `visible control ${index} width`).toBeGreaterThanOrEqual(
        minimumTargetSize,
      );
      expect(box?.height, `visible control ${index} height`).toBeGreaterThanOrEqual(
        minimumTargetSize,
      );
    }
  });

  test("shows keyboard focus and removes non-essential motion when requested", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/");

    const firstLink = page.getByRole("banner").getByRole("link").first();
    await firstLink.focus();
    const focusStyle = await firstLink.evaluate((element) => {
      const style = getComputedStyle(element);
      return { outlineStyle: style.outlineStyle, outlineWidth: style.outlineWidth };
    });
    expect(focusStyle.outlineStyle).not.toBe("none");
    expect(Number.parseFloat(focusStyle.outlineWidth)).toBeGreaterThan(0);

    const motion = await page.locator("#projects summary").first().evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        animationDuration: style.animationDuration,
        transitionDuration: style.transitionDuration,
      };
    });
    expect(motion.animationDuration).toMatch(/^(?:0s|0\.00?1ms)$/u);
    expect(motion.transitionDuration).toMatch(/^(?:0s|0\.00?1ms)$/u);

    await context.close();
  });

  test("has no serious or critical axe violations", async ({ page }) => {
    await page.goto("/");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    const seriousOrCritical = results.violations.filter(
      (violation) => violation.impact === "serious" || violation.impact === "critical",
    );
    expect(seriousOrCritical).toEqual([]);
  });
});
