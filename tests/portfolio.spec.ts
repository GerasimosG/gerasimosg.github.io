import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const projectTitles = [
  "Energy Algorithms",
  "AGTF Low-Order Flow Models: CFD1D + CFD0D",
  "Hybrid PV Digital Twin",
  "University Engineering Projects",
  "PhD Research: ML for Turbulent Reacting Flows",
] as const;

const approvedExternalUrls = [
  "mailto:ggiachos@outlook.com",
  "https://github.com/GerasimosG",
  "https://github.com/GerasimosG/energy-algorithms-portfolio",
  "https://github.com/GerasimosG/gerasimosg.github.io",
  "https://linkedin.com/in/gerasimos-giachos",
] as const;

async function expectNoPageOverflow(page: Page): Promise<void> {
  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);
}

async function visibleInteractiveControls(page: Page) {
  return page.locator("a:visible, summary:visible");
}

test.describe("complete portfolio acceptance", () => {
  test("renders the exact content order, approved URLs, safe rel values, landmarks, and build year", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.getByRole("banner")).toHaveCount(1);
    await expect(page.getByRole("main")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Machine-learning systems grounded in physics, validated against measurement.",
    );
    await expect(page.locator("#projects summary h3")).toHaveText(projectTitles);
    const sectionIds = await page.locator("main > section").evaluateAll((sections) =>
      sections.map((section) => section.id),
    );
    expect(sectionIds.indexOf("experience")).toBeLessThan(
      sectionIds.indexOf("projects"),
    );

    const externalUrls = await page.locator("a").evaluateAll((links) =>
      links
        .map((link) => link.getAttribute("href") ?? "")
        .filter((href) => /^(?:https?:|mailto:)/u.test(href)),
    );
    expect([...new Set(externalUrls)].sort()).toEqual([...approvedExternalUrls].sort());

    const newTabLinks = page.locator('a[target="_blank"]');
    for (let index = 0; index < (await newTabLinks.count()); index += 1) {
      await expect(newTabLinks.nth(index)).toHaveAttribute("rel", "noopener noreferrer");
    }
    await expect(page.getByRole("contentinfo")).toContainText(
      `© ${new Date().getFullYear()} Gerasimos Giachos`,
    );
    await expect(
      page.getByRole("contentinfo").getByRole("link", { name: "Source" }),
    ).toHaveAttribute(
      "href",
      "https://github.com/GerasimosG/gerasimosg.github.io",
    );
  });

  test("keeps all native disclosures pointer and keyboard operable", async ({ page }) => {
    await page.goto("/");
    const disclosures = page.locator("#projects details.project-disclosure");

    for (let index = 0; index < projectTitles.length; index += 1) {
      const disclosure = disclosures.nth(index);
      const summary = disclosure.locator(":scope > summary");
      if ((await disclosure.getAttribute("open")) !== null) await summary.click();
      await expect(disclosure).not.toHaveAttribute("open", "");
      await summary.click();
      await expect(disclosure).toHaveAttribute("open", "");
      await summary.focus();
      await page.keyboard.press("Enter");
      await expect(disclosure).not.toHaveAttribute("open", "");
      await page.keyboard.press("Space");
      await expect(disclosure).toHaveAttribute("open", "");
    }
  });

  test("has no overflow at 320 pixels and remains readable and operable at 200 percent zoom", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto("/");
    await expectNoPageOverflow(page);
    await expect(page.locator("#projects details")).toHaveCount(5);

    await page.setViewportSize({ width: 720, height: 900 });
    await page.reload();
    await page.evaluate(() => {
      document.documentElement.style.zoom = "2";
    });
    await expectNoPageOverflow(page);
    const finalDisclosure = page.locator("#projects details").last();
    await finalDisclosure.locator(":scope > summary").click();
    await expect(finalDisclosure).toHaveAttribute("open", "");
    await expect(finalDisclosure.getByRole("heading", { name: "Evidence" })).toBeVisible();
  });

  test("provides a named, stateful keyboard mobile menu and 44 by 44 targets", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const menu = page.locator("header details.mobile-navigation");
    const toggle = menu.locator(":scope > summary");

    await expect(toggle).toHaveAccessibleName("Navigation");
    await expect(menu).not.toHaveAttribute("open", "");
    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(menu).toHaveAttribute("open", "");
    await page.keyboard.press("Space");
    await expect(menu).not.toHaveAttribute("open", "");
    await toggle.click();

    const controls = await visibleInteractiveControls(page);
    for (let index = 0; index < (await controls.count()); index += 1) {
      const box = await controls.nth(index).boundingBox();
      expect(box, `control ${index} has no box`).not.toBeNull();
      expect(box?.width, `control ${index} width`).toBeGreaterThanOrEqual(44);
      expect(box?.height, `control ${index} height`).toBeGreaterThanOrEqual(44);
    }
  });

  test("shows focus and removes non-essential motion for reduced-motion users", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/");

    const controls = await visibleInteractiveControls(page);
    for (let index = 0; index < (await controls.count()); index += 1) {
      const control = controls.nth(index);
      await control.focus();
      const focus = await control.evaluate((element) => {
        const style = getComputedStyle(element);
        return { style: style.outlineStyle, width: Number.parseFloat(style.outlineWidth) };
      });
      expect(focus.style, `control ${index} focus style`).not.toBe("none");
      expect(focus.width, `control ${index} focus width`).toBeGreaterThan(0);
    }

    const motion = await page.locator("#projects summary").first().evaluate((element) => {
      const style = getComputedStyle(element);
      return { animation: style.animationDuration, transition: style.transitionDuration };
    });
    expect(motion.animation).toBe("0s");
    expect(motion.transition).toBe("0s");
    await context.close();
  });

  test("keeps all core content usable without JavaScript", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/");

    await expect(page.locator("#projects summary h3")).toHaveText(projectTitles);
    const pv = page.locator("#projects details").nth(2);
    await pv.locator(":scope > summary").click();
    await expect(pv).toHaveAttribute("open", "");
    await expect(pv).toContainText("Extended Kalman Filter");
    await expect(page.getByRole("heading", { level: 2, name: "Experience" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "About & contact" })).toBeVisible();
    await context.close();
  });

  test("has zero serious or critical axe violations in expanded interactive states", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.locator("header details.mobile-navigation > summary").click();
    for (const disclosure of await page.locator("#projects details").all()) {
      if (!(await disclosure.getAttribute("open"))) {
        await disclosure.locator(":scope > summary").click();
      }
    }

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      results.violations.filter(
        (violation) => violation.impact === "serious" || violation.impact === "critical",
      ),
    ).toEqual([]);
  });

  test("makes no third-party runtime request before external-link activation", async ({ page }) => {
    const thirdPartyRequests: string[] = [];
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (/^https?:$/u.test(url.protocol) && url.origin !== "http://127.0.0.1:4321") {
        thirdPartyRequests.push(request.url());
      }
    });

    await page.goto("/");
    await page.goto("/resume/");
    await page.waitForLoadState("networkidle");
    expect(thirdPartyRequests).toEqual([]);
  });

  test("renders unique route metadata, approved JSON-LD, robots, and the two-route sitemap", async ({
    page,
    request,
  }) => {
    await page.goto("/");
    const homeTitle = await page.title();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://gerasimosg.github.io/",
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      "https://gerasimosg.github.io/social-card.png",
    );
    const jsonLd = JSON.parse(
      (await page.locator('script[type="application/ld+json"]').textContent()) ?? "{}",
    ) as { "@type"?: string; name?: string; sameAs?: string[] };
    expect(jsonLd).toMatchObject({
      "@type": "Person",
      name: "Gerasimos Giachos",
      sameAs: [
        "https://github.com/GerasimosG",
        "https://linkedin.com/in/gerasimos-giachos",
      ],
    });

    await page.goto("/resume/");
    expect(await page.title()).not.toBe(homeTitle);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://gerasimosg.github.io/resume/",
    );

    expect(await (await request.get("/robots.txt")).text()).toContain(
      "Sitemap: https://gerasimosg.github.io/sitemap.xml",
    );
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gu)].map((match) => match[1])).toEqual([
      "https://gerasimosg.github.io/",
      "https://gerasimosg.github.io/resume/",
    ]);
  });
});
