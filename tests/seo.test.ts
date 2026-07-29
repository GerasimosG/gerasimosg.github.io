import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, test } from "vitest";

const repositoryRoot = fileURLToPath(new URL("../", import.meta.url));

function read(relativePath: string): string {
  return readFileSync(`${repositoryRoot}/${relativePath}`, "utf8");
}

function readPngDimensions(relativePath: string): { height: number; width: number } {
  const png = readFileSync(`${repositoryRoot}/${relativePath}`);
  expect(png.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
  return { height: png.readUInt32BE(20), width: png.readUInt32BE(16) };
}

describe("SEO and local sharing assets", () => {
  test("renders canonical, Open Graph, Twitter, and approved Person JSON-LD metadata", () => {
    const layout = read("src/layouts/BaseLayout.astro");

    expect(layout).toContain('rel="canonical"');
    expect(layout).toContain('property="og:title"');
    expect(layout).toContain('property="og:description"');
    expect(layout).toContain('property="og:url"');
    expect(layout).toContain('property="og:image"');
    expect(layout).toContain('name="twitter:card"');
    expect(layout).toContain('name="twitter:title"');
    expect(layout).toContain('name="twitter:description"');
    expect(layout).toContain('name="twitter:image"');
    expect(layout).toContain('type="application/ld+json"');
    expect(layout).toContain('"@type": "Person"');
    expect(layout).toContain("https://gerasimosg.github.io/social-card.png");
  });

  test("publishes the exact two-route sitemap and a robots file that points to it", () => {
    const robots = read("public/robots.txt");
    const sitemap = read("public/sitemap.xml");

    expect(robots).toBe(
      [
        "User-agent: *",
        "Allow: /",
        "Sitemap: https://gerasimosg.github.io/sitemap.xml",
        "",
      ].join("\n"),
    );
    expect([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gu)].map((match) => match[1])).toEqual([
      "https://gerasimosg.github.io/",
      "https://gerasimosg.github.io/resume/",
    ]);
    expect(sitemap).toContain('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');
  });

  test("keeps the social card source local and generates an exact 1200 by 630 PNG", () => {
    const source = read("assets/social-card.html");
    expect(source).toContain("Gerasimos Giachos");
    expect(source).toContain("Data Scientist & ML Engineer");
    expect(source).not.toMatch(/<(?:script|img|iframe|link)\b[^>]*(?:src|href)=["']https?:/iu);
    expect(existsSync(`${repositoryRoot}/scripts/generate-social-card.sh`)).toBe(true);
    expect(readPngDimensions("public/social-card.png")).toEqual({ height: 630, width: 1200 });
  });

  test("configures three mobile Lighthouse runs against the static build and local Chrome", async () => {
    const originalChromePath = process.env.CHROME_PATH;
    process.env.CHROME_PATH = "/synthetic/chromium";
    const { default: lighthouseConfig } = (await import("../lighthouserc.mjs")) as {
      default: {
        ci: {
          collect: {
            chromePath?: string;
            numberOfRuns: number;
            settings: {
              formFactor: string;
              screenEmulation: { height: number; mobile: boolean; width: number };
            };
            staticDistDir: string;
            url: string[];
          };
          upload: { target: string };
        };
      };
    };
    process.env.CHROME_PATH = originalChromePath;

    expect(lighthouseConfig.ci.collect).toMatchObject({
      chromePath: "/synthetic/chromium",
      numberOfRuns: 3,
      staticDistDir: "./dist",
      url: ["http://localhost/"],
    });
    expect(lighthouseConfig.ci.collect.settings).toMatchObject({
      formFactor: "mobile",
      screenEmulation: { height: 823, mobile: true, width: 412 },
    });
    expect(lighthouseConfig.ci.upload.target).toBe("filesystem");
  });

  test("allows only localhost.run preview subdomains for ephemeral review", async () => {
    const { default: astroConfig } = (await import("../astro.config.mjs")) as {
      default: { vite?: { preview?: { allowedHosts?: string[] } } };
    };

    expect(astroConfig.vite?.preview?.allowedHosts).toEqual([".lhr.life"]);
  });
});
