import { createHash } from "node:crypto";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, test } from "vitest";

import {
  auditContent,
  formatFinding,
  type AuditCommandRunner,
} from "../scripts/audit-content.mjs";

const temporaryRoots: string[] = [];
const syntheticForbiddenTerm = "SYNTHETIC_DENY_TERM";
const syntheticSecret = `ghp_${"A".repeat(36)}`;

function sha256(content: Buffer | string): string {
  return createHash("sha256").update(content).digest("hex");
}

function write(root: string, relativePath: string, content: Buffer | string): void {
  const path = join(root, relativePath);
  mkdirSync(join(path, ".."), { recursive: true });
  writeFileSync(path, content);
}

function safePdfInfo(): string {
  return [
    "Title: Synthetic public document",
    "Pages: 1",
    "Encrypted: no",
  ].join("\n");
}

function createFixture(): {
  root: string;
  runCommand: AuditCommandRunner;
  setPdfText: (value: string) => void;
  setPdfInfo: (value: string) => void;
} {
  const root = mkdtempSync(join(tmpdir(), "portfolio-content-audit-"));
  temporaryRoots.push(root);

  const pdf = Buffer.from("synthetic-pdf-fixture", "utf8");
  const publicText = "Approved URL: https://safe.example/\n";

  write(root, "src/pages/index.astro", "<main>Public portfolio payload</main>\n");
  write(root, "resume/public.html", "<!doctype html><title>Public résumé</title>\n");
  write(root, "assets/social-card.html", "<!doctype html><title>Social card</title>\n");
  write(root, "tests/synthetic.test.ts", `${syntheticForbiddenTerm}\n${syntheticSecret}\n`);
  write(root, "public/site.txt", publicText);
  write(root, "public/cv/resume.pdf", pdf);
  write(
    root,
    "config/allowed-urls.json",
    `${JSON.stringify(["https://safe.example/"], null, 2)}\n`,
  );
  write(root, "config/forbidden-terms.txt", `${syntheticForbiddenTerm}\n`);
  write(
    root,
    "config/local-assets.json",
    `${JSON.stringify(
      {
        version: 1,
        assets: [
          { path: "/cv/resume.pdf", kind: "pdf", sha256: sha256(pdf) },
          { path: "/site.txt", kind: "text", sha256: sha256(publicText) },
        ],
      },
      null,
      2,
    )}\n`,
  );
  write(
    root,
    "config/pdf-metadata-allowlist.json",
    `${JSON.stringify(
      {
        allowed: {
          Title: "Synthetic public document",
          Pages: "1",
          Encrypted: "no",
        },
        required: ["Title", "Pages", "Encrypted"],
      },
      null,
      2,
    )}\n`,
  );

  let pdfText = "Synthetic public document\n";
  let pdfInfo = safePdfInfo();
  const runCommand: AuditCommandRunner = (command) => {
    if (command === "pdftotext") return pdfText;
    if (command === "pdfinfo") return pdfInfo;
    throw new Error(`unexpected synthetic command: ${command}`);
  };

  return {
    root,
    runCommand,
    setPdfText: (value) => {
      pdfText = value;
    },
    setPdfInfo: (value) => {
      pdfInfo = value;
    },
  };
}

afterEach(() => {
  for (const root of temporaryRoots.splice(0)) {
    rmSync(root, { force: true, recursive: true });
  }
});

describe("deterministic public payload audit", () => {
  test("scans source payloads and the PDF while excluding rules and synthetic tests", () => {
    const fixture = createFixture();
    const result = auditContent({
      mode: "source",
      root: fixture.root,
      runCommand: fixture.runCommand,
    });

    expect(result.findings).toEqual([]);
    expect(result.stats).toEqual({ assets: 2, metadataKeys: 3, pdfPages: 1, textFiles: 4 });
  });

  test("detects and masks every sensitive content family with precise locations", () => {
    const fixture = createFixture();
    write(
      fixture.root,
      "src/pages/private.astro",
      [
        syntheticForbiddenTerm,
        syntheticSecret,
        "Private endpoint http://192.168.4.2/internal",
        "Locator /home/example/private/source.txt",
        "Telephone +99 123 456 789",
        "Identifier asset_id_deadbeef99",
        "Repository git@example.invalid:private/repo.git",
        "Unapproved https://not-allowed.example/path",
        "Address 10 Synthetic Street",
      ].join("\n"),
    );
    write(fixture.root, "public/unmanifested.bin", Buffer.from([0, 1, 2, 3]));
    write(fixture.root, "public/cv/resume.pdf", "mutated-synthetic-pdf");
    fixture.setPdfText(`Safe heading\n${syntheticForbiddenTerm}\n`);
    fixture.setPdfInfo(`${safePdfInfo()}\nAuthor: Synthetic Private Author\n`);

    const result = auditContent({
      mode: "source",
      root: fixture.root,
      runCommand: fixture.runCommand,
    });
    const rules = new Set(result.findings.map((finding) => finding.rule));

    expect(rules).toEqual(
      new Set([
        "absolute-path",
        "address-data",
        "forbidden-term",
        "internal-identifier",
        "pdf-integrity",
        "pdf-metadata",
        "phone-number",
        "private-network",
        "private-repository",
        "secret",
        "unallowlisted-url",
        "unmanifested-asset",
      ]),
    );
    expect(result.findings).toContainEqual(
      expect.objectContaining({
        location: "public/cv/resume.pdf:page 1:text-line 2",
        rule: "forbidden-term",
      }),
    );
    expect(result.findings).toContainEqual(
      expect.objectContaining({
        location: "public/cv/resume.pdf:metadata:Author",
        rule: "pdf-metadata",
      }),
    );

    const report = result.findings.map(formatFinding).join("\n");
    expect(report).not.toContain(syntheticForbiddenTerm);
    expect(report).not.toContain(syntheticSecret);
    expect(report).not.toContain("192.168.4.2");
    expect(report).not.toContain("+99 123 456 789");
    expect(report).toContain("[REDACTED]");
  });

  test("rejects malformed configuration, unavailable PDF tools, and oversized reads", () => {
    const malformed = createFixture();
    write(malformed.root, "config/allowed-urls.json", "{not-json\n");
    expect(
      auditContent({
        mode: "source",
        root: malformed.root,
        runCommand: malformed.runCommand,
      }).findings,
    ).toContainEqual(expect.objectContaining({ rule: "configuration" }));

    const missingTool = createFixture();
    const unavailable: AuditCommandRunner = () => {
      const error = new Error("command unavailable") as Error & { code?: string };
      error.code = "ENOENT";
      throw error;
    };
    expect(
      auditContent({ mode: "source", root: missingTool.root, runCommand: unavailable })
        .findings,
    ).toContainEqual(expect.objectContaining({ rule: "missing-tool" }));

    const oversized = createFixture();
    expect(
      auditContent({
        maxTextBytes: 16,
        mode: "source",
        root: oversized.root,
        runCommand: oversized.runCommand,
      }).findings,
    ).toContainEqual(expect.objectContaining({ rule: "truncated-read" }));
  });

  test("audits built HTML and assets and rejects a mutated copied PDF", () => {
    const fixture = createFixture();
    write(fixture.root, "dist/index.html", "<!doctype html><main>Built site</main>\n");
    write(fixture.root, "dist/_astro/site.css", "body { color: white; }\n");
    cpSync(join(fixture.root, "public/site.txt"), join(fixture.root, "dist/site.txt"));
    mkdirSync(join(fixture.root, "dist/cv"), { recursive: true });
    write(fixture.root, "dist/cv/resume.pdf", "mutated-dist-pdf");
    write(fixture.root, "dist/unmanifested.bin", Buffer.from([4, 5, 6]));

    const result = auditContent({
      mode: "dist",
      root: fixture.root,
      runCommand: fixture.runCommand,
    });

    expect(result.findings).toContainEqual(
      expect.objectContaining({ location: "dist/cv/resume.pdf", rule: "pdf-integrity" }),
    );
    expect(result.findings).toContainEqual(
      expect.objectContaining({ location: "dist/unmanifested.bin", rule: "unmanifested-asset" }),
    );
    expect(readFileSync(join(fixture.root, "public/cv/resume.pdf"), "utf8")).toBe(
      "synthetic-pdf-fixture",
    );
  });
});
