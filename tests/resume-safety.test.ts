import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, test } from "vitest";

const repositoryRoot = fileURLToPath(new URL("../", import.meta.url));
const htmlPath = `${repositoryRoot}/resume/gerasimos-giachos-public.html`;
const pdfPath = `${repositoryRoot}/public/cv/gerasimos-giachos-cv.pdf`;
const metadataAllowlistPath = `${repositoryRoot}/config/pdf-metadata-allowlist.json`;
const resumeRoutePath = `${repositoryRoot}/src/pages/resume.astro`;

const approvedContactLines = [
  "Gerasimos Giachos",
  "Email: ggiachos@outlook.com",
  "LinkedIn: linkedin.com/in/gerasimos-giachos",
  "GitHub: github.com/GerasimosG",
] as const;

const requiredPdfText = [
  "Gerasimos Giachos",
  "Research Engineer | Modelling, Simulation, Scientific Computing & AI",
  "Cenaero",
  "National Technical University of Athens",
  "Cranfield University",
  "Intermediate and actively improving",
] as const;

const internationalPhonePattern = /(?:\+|00)\s*\d(?:[\s().-]*\d){7,}/u;
const localPhonePattern = /\b0\d(?:[\s().-]*\d){8,}\b/u;
const telephoneLikePattern = /\d(?:[\s().-]*\d){6,}/u;
const streetAddressPattern =
  /\b(?:street|st\.|road|rd\.|avenue|ave\.|boulevard|blvd\.?|lane|ln\.|drive|dr\.|postcode|postal\s+code|zip\s+code|house\s+number)\b/iu;
const privateReferencePattern =
  /(?:\/home\/|\/mnt\/|file:\/\/|CLAIMS_LEDGER|Energy_Algorithms|\b(?:run|asset)(?:_id)?_[a-z0-9]{6,}\b|\b(?:run|asset)-[a-f0-9]{8,}\b)/iu;

type MetadataAllowlist = {
  readonly allowed: Readonly<Record<string, string>>;
  readonly required: readonly string[];
};

function readOptional(path: string): string {
  return existsSync(path) ? readFileSync(path, "utf8") : "";
}

function readPdfText(): string {
  if (!existsSync(pdfPath)) return "";
  return execFileSync("pdftotext", ["-layout", pdfPath, "-"], {
    encoding: "utf8",
  });
}

function readPdfInfo(): string {
  if (!existsSync(pdfPath)) return "";
  return execFileSync("pdfinfo", [pdfPath], { encoding: "utf8" });
}

function decodeHtml(value: string): string {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'");
}

function extractHtmlContactLines(html: string): string[] {
  const contactBlock = html.match(
    /<address\s+data-resume-contact(?:="")?>([\s\S]*?)<\/address>/iu,
  )?.[1];
  if (!contactBlock) return [];

  return [...contactBlock.matchAll(/<p\s+data-contact-line(?:="")?>([\s\S]*?)<\/p>/giu)]
    .map((match) => decodeHtml((match[1] ?? "").replace(/<[^>]+>/gu, "")))
    .map((line) => line.replace(/\s+/gu, " ").trim());
}

function extractPdfContactLines(text: string): string[] {
  const contactBlock = text.match(/PUBLIC CONTACT\s*([\s\S]*?)\s*PROFILE/u)?.[1];
  if (!contactBlock) return [];

  return contactBlock
    .split(/\r?\n/u)
    .map((line) => line.replace(/\s+/gu, " ").trim())
    .filter(Boolean);
}

function parsePdfInfo(info: string): Map<string, string> {
  const entries = info
    .split(/\r?\n/u)
    .map((line) => line.match(/^([^:]+):\s*(.*)$/u))
    .filter((match): match is RegExpMatchArray => match !== null)
    .map((match) => [match[1]?.trim() ?? "", match[2]?.trim() ?? ""] as const);

  return new Map(entries);
}

function readMetadataAllowlist(): MetadataAllowlist | null {
  if (!existsSync(metadataAllowlistPath)) return null;
  return JSON.parse(readFileSync(metadataAllowlistPath, "utf8")) as MetadataAllowlist;
}

function expectNoSensitiveResumeText(text: string, label: string): void {
  expect(text, `${label}: international phone pattern`).not.toMatch(
    internationalPhonePattern,
  );
  expect(text, `${label}: local phone pattern`).not.toMatch(localPhonePattern);
  expect(text, `${label}: street-address vocabulary`).not.toMatch(
    streetAddressPattern,
  );
  expect(text, `${label}: private source or internal identifier`).not.toMatch(
    privateReferencePattern,
  );
}

describe("public resume safety", () => {
  test("requires the independent HTML source, generated PDF, metadata allowlist, and Astro route", () => {
    expect(existsSync(htmlPath), "public resume HTML is absent").toBe(true);
    expect(existsSync(pdfPath), "public resume PDF is absent").toBe(true);
    expect(existsSync(metadataAllowlistPath), "PDF metadata allowlist is absent").toBe(
      true,
    );
    expect(existsSync(resumeRoutePath), "Astro resume route is absent").toBe(true);
  });

  test("keeps the HTML contact block to the exact approved public set", () => {
    const html = readOptional(htmlPath);
    expect(extractHtmlContactLines(html)).toEqual(approvedContactLines);
    expectNoSensitiveResumeText(html, "resume HTML");
    expect(html, "resume must not load external runtime assets").not.toMatch(
      /<(?:script|img|iframe|link)\b[^>]*(?:src|href)\s*=\s*["']https?:/iu,
    );
  });

  test("keeps the extracted PDF contact block to the exact approved public set", () => {
    const text = readPdfText();
    expect(extractPdfContactLines(text)).toEqual(approvedContactLines);
    expect(extractPdfContactLines(text).join(" ")).not.toMatch(telephoneLikePattern);
    expectNoSensitiveResumeText(text, "resume PDF text");
  });

  test("contains the approved identity, core work history, and French wording", () => {
    const text = readPdfText();
    for (const requiredText of requiredPdfText) {
      expect(text, `missing extracted PDF text: ${requiredText}`).toContain(
        requiredText,
      );
    }
    expect(text).toContain("PhD Studies");
    expect(text).not.toMatch(/PhD(?:\s+degree|\s*,|\s*$)/imu);
  });

  test("allows only committed PDF metadata keys and safe values", () => {
    const allowlist = readMetadataAllowlist();
    expect(allowlist, "PDF metadata allowlist is absent").not.toBeNull();
    if (!allowlist) return;

    const metadata = parsePdfInfo(readPdfInfo());
    expect(metadata.size, "pdfinfo returned no metadata").toBeGreaterThan(0);

    for (const key of allowlist.required) {
      expect(metadata.has(key), `required PDF metadata key is absent: ${key}`).toBe(
        true,
      );
    }

    for (const [key, value] of metadata) {
      expect(
        Object.hasOwn(allowlist.allowed, key),
        `disallowed PDF metadata key: ${key}`,
      ).toBe(true);
      const allowedValuePattern = allowlist.allowed[key];
      expect(allowedValuePattern, `missing value rule for PDF metadata key: ${key}`).toBeTypeOf(
        "string",
      );
      if (!allowedValuePattern) continue;
      expect(value, `disallowed PDF metadata value for ${key}`).toMatch(
        new RegExp(`^(?:${allowedValuePattern})$`, "u"),
      );
    }

    expectNoSensitiveResumeText(readPdfInfo(), "PDF metadata");
  });

  test("serves the generated PDF through an embed with a direct-download fallback", () => {
    const route = readOptional(resumeRoutePath);
    expect(route).toContain('data="/cv/gerasimos-giachos-cv.pdf"');
    expect(route).toContain('href="/cv/gerasimos-giachos-cv.pdf"');
    expect(route).toMatch(/download(?:="[^"]*")?/u);
    expect(route).toContain("Download the résumé PDF");
  });
});
