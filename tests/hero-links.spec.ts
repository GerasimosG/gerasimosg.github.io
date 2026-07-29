import { expect, test } from "@playwright/test";

const githubProfile = "https://github.com/GerasimosG";
const resumePdf = "/cv/gerasimos-giachos-cv.pdf";

test.describe("header, hero, and résumé", () => {
  test("exposes the approved GitHub profile and local résumé from the header", async ({
    page,
  }) => {
    await page.goto("/");

    const header = page.getByRole("banner");
    const github = header.getByRole("link", { name: "GitHub", exact: true });
    const resume = header.getByRole("link", { name: "Résumé", exact: true });

    await expect(github).toHaveAttribute("href", githubProfile);
    await expect(github).toHaveAttribute("target", "_blank");
    await expect(github).toHaveAttribute("rel", "noopener noreferrer");
    await expect(resume).toHaveAttribute("href", "/resume/");
  });

  test("communicates the role and industrial physical-system focus without discarded UI", async ({
    page,
  }) => {
    await page.goto("/");

    const hero = page.getByRole("region", { name: "Introduction" });
    await expect(hero.getByText("Data Scientist & ML Engineer", { exact: true })).toBeVisible();
    await expect(
      hero.getByRole("heading", {
        level: 1,
        name: "Machine-learning systems grounded in physics, validated against measurement.",
      }),
    ).toBeVisible();
    await expect(hero).toContainText("energy-market optimisation, digital twins");
    await expect(hero.getByRole("link", { name: "View work" })).toHaveAttribute(
      "href",
      "#projects",
    );
    await expect(hero.getByRole("link", { name: "Résumé", exact: true })).toHaveAttribute(
      "href",
      "/resume/",
    );
    await expect(hero.getByRole("link", { name: "GitHub", exact: true })).toHaveAttribute(
      "href",
      githubProfile,
    );

    // Hero summary and visual elements must stay clean; the capabilities panel
    // (part of the hero region in the DOM) may use technical terms
    await expect(hero.locator(".hero-summary")).not.toContainText(/0\.6%|60%|test count|coverage/iu);
    await expect(hero.locator(".status-line")).not.toContainText(/0\.6%|60%|test count|coverage/iu);
    await expect(page.locator("body")).not.toContainText(/theme selector|choose (?:a )?theme|design variant/iu);
    await expect(page.locator('[data-proof-strip], [data-theme-selector]')).toHaveCount(0);
  });

  test("renders the actual résumé route with an embedded PDF and download fallback", async ({
    page,
  }) => {
    await page.goto("/");
    await page
      .getByRole("main")
      .getByRole("link", { name: "Résumé", exact: true })
      .first()
      .click();

    await expect(page).toHaveURL(/\/resume\/$/u);
    await expect(page.getByRole("heading", { level: 1, name: "Résumé" })).toBeVisible();
    await expect(page.locator('object[type="application/pdf"]')).toHaveAttribute(
      "data",
      resumePdf,
    );
    await expect(
      page.getByRole("link", { name: "Download the résumé PDF" }).first(),
    ).toHaveAttribute("href", resumePdf);
    await expect(
      page.getByRole("link", { name: "Download the résumé PDF" }).first(),
    ).toHaveAttribute("download", "gerasimos-giachos-cv.pdf");
  });

  test("protects every link that opens a new tab", async ({ page }) => {
    await page.goto("/");

    const links = page.locator('a[target="_blank"]');
    await expect(links).not.toHaveCount(0);
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});
