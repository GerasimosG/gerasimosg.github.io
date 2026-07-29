import { expect, test } from "@playwright/test";

const projectTitles = [
  "Energy Algorithms",
  "AGTF Low-Order Flow Models: CFD1D + CFD0D",
  "Hybrid PV Digital Twin",
  "University Engineering Projects",
  "PhD Research: ML for Turbulent Reacting Flows",
] as const;

const requiredFields = [
  "Problem",
  "My contribution",
  "System flow",
  "Methodology",
  "Engineering decisions",
  "Validation",
  "Result",
  "Boundary",
  "Evidence",
] as const;

test.describe("selected systems", () => {
  test("renders the five native disclosures in the audited order", async ({ page }) => {
    await page.goto("/");

    const projects = page.locator("#projects details.project-disclosure");
    await expect(projects).toHaveCount(5);
    await expect(projects.locator(":scope > summary h3")).toHaveText(projectTitles);
    await expect(projects.first()).not.toHaveAttribute("open", "");
    await expect(projects.locator(":scope > summary")).toHaveCount(5);
  });

  test("expands every project by pointer and exposes the complete case-study structure", async ({
    page,
  }) => {
    await page.goto("/");

    const projects = page.locator("#projects details.project-disclosure");
    for (let index = 0; index < projectTitles.length; index += 1) {
      const project = projects.nth(index);
      if (!(await project.evaluate((element) => (element as HTMLDetailsElement).open))) {
        await project.locator(":scope > summary").click();
      }
      await expect(project).toHaveAttribute("open", "");
      for (const field of requiredFields) {
        await expect(project.getByRole("heading", { level: 4, name: field })).toBeVisible();
      }
    }
  });

  test("supports keyboard disclosure operation through native details", async ({ page }) => {
    await page.goto("/");

    const project = page.locator("#projects details.project-disclosure").nth(1);
    const summary = project.locator(":scope > summary");
    await summary.focus();
    await expect(summary).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(project).toHaveAttribute("open", "");
    await page.keyboard.press("Space");
    await expect(project).not.toHaveAttribute("open", "");
  });

  test("keeps university methods compact and links only approved Energy evidence", async ({ page }) => {
    await page.goto("/");

    const universityProject = page.locator(
      "#projects details.project-disclosure:nth-of-type(4)",
    );
    await universityProject.locator(":scope > summary").click();
    await expect(universityProject.locator(".method-row")).toHaveCount(5);
    await expect(universityProject.locator(".method-row h5")).toHaveText([
      "Design of experiments & feature extraction",
      "Gaussian Process & neural-network surrogates",
      "Bayesian optimisation for turbofan design",
      "TurbomatchOpti workflow acceleration",
      "UltraFan mission analysis & propulsion-system optimisation",
    ]);

    const energyProject = page.locator("#projects details.project-disclosure").first();
    await energyProject.locator(":scope > summary").click();
    await expect(
      energyProject.getByRole("link", { name: "Open the Energy Algorithms public repository" }),
    ).toHaveAttribute(
      "href",
      "https://github.com/GerasimosG/energy-algorithms-portfolio",
    );
    await expect(page.getByRole("img", { name: /Energy Algorithms dashboard/iu })).toHaveAttribute(
      "src",
      "/images/energy-algorithms-dashboard.png",
    );
    await expect(page.locator("#projects img")).toHaveCount(1);
  });

  test("leaves native disclosures usable when JavaScript is disabled", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/");

    const project = page.locator("#projects details.project-disclosure").nth(2);
    await project.locator(":scope > summary").click();
    await expect(project).toHaveAttribute("open", "");
    await expect(project.getByRole("heading", { level: 4, name: "Methodology" })).toBeVisible();
    await expect(project).toContainText("Extended Kalman Filter");

    await context.close();
  });
});
