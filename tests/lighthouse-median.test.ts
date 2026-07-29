import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, test } from "vitest";

import {
  computeLighthouseMedians,
  evaluateLighthouseMedians,
  loadLighthouseReports,
} from "../scripts/assert-lighthouse-median.mjs";

const temporaryRoots: string[] = [];

function makeReport(
  scores: readonly [number, number, number, number],
  lcp: number,
  cls: number,
): Record<string, unknown> {
  return {
    lighthouseVersion: "synthetic",
    finalUrl: "http://localhost/",
    categories: {
      performance: { score: scores[0] },
      accessibility: { score: scores[1] },
      "best-practices": { score: scores[2] },
      seo: { score: scores[3] },
    },
    audits: {
      "largest-contentful-paint": { numericValue: lcp },
      "cumulative-layout-shift": { numericValue: cls },
    },
  };
}

function createReportDirectory(reports: readonly Record<string, unknown>[]): string {
  const root = mkdtempSync(join(tmpdir(), "lighthouse-median-"));
  temporaryRoots.push(root);
  mkdirSync(root, { recursive: true });
  reports.forEach((report, index) => {
    writeFileSync(join(root, `lhr-${index}.json`), `${JSON.stringify(report)}\n`);
  });
  return root;
}

afterEach(() => {
  for (const root of temporaryRoots.splice(0)) {
    rmSync(root, { force: true, recursive: true });
  }
});

describe("deterministic Lighthouse median gate", () => {
  test("computes each median explicitly from exactly three reports", () => {
    const directory = createReportDirectory([
      makeReport([0.95, 0.97, 0.98, 0.96], 2200, 0.08),
      makeReport([0.99, 0.95, 0.97, 1], 1700, 0.02),
      makeReport([0.97, 1, 0.95, 0.98], 1900, 0.05),
    ]);

    const reports = loadLighthouseReports(directory);
    const medians = computeLighthouseMedians(reports);

    expect(medians).toEqual({
      accessibility: 0.97,
      bestPractices: 0.97,
      cls: 0.05,
      lcp: 1900,
      performance: 0.97,
      seo: 0.98,
    });
    expect(evaluateLighthouseMedians(medians)).toEqual([]);
  });

  test("fails category, strict LCP, and strict CLS boundaries", () => {
    const medians = computeLighthouseMedians([
      makeReport([0.94, 0.99, 0.99, 0.99], 2500, 0.1),
      makeReport([0.94, 0.99, 0.99, 0.99], 2500, 0.1),
      makeReport([0.94, 0.99, 0.99, 0.99], 2500, 0.1),
    ]);

    expect(evaluateLighthouseMedians(medians)).toEqual([
      "Performance median 0.940 is below 0.950",
      "LCP median 2500 ms must be below 2500 ms",
      "CLS median 0.100 must be below 0.100",
    ]);
  });

  test("rejects missing, extra, or malformed report sets", () => {
    const incomplete = createReportDirectory([
      makeReport([1, 1, 1, 1], 1000, 0),
      makeReport([1, 1, 1, 1], 1000, 0),
    ]);
    expect(() => loadLighthouseReports(incomplete)).toThrow(/exactly 3 Lighthouse reports/iu);

    expect(() =>
      computeLighthouseMedians([
        makeReport([1, 1, 1, 1], 1000, 0),
        makeReport([1, 1, 1, 1], 1000, 0),
        { lighthouseVersion: "synthetic" },
      ]),
    ).toThrow(/malformed Lighthouse report/iu);
  });
});
