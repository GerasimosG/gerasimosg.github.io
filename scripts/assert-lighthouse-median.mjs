import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const expectedReportCount = 3;
const categoryThreshold = 0.95;
const lcpThreshold = 2500;
const clsThreshold = 0.1;

function requireFiniteNumber(value, label) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`malformed Lighthouse report: ${label} is absent or non-numeric`);
  }
  return value;
}

function readMetrics(report, index) {
  if (report === null || typeof report !== "object") {
    throw new Error(`malformed Lighthouse report at index ${index}`);
  }

  try {
    return {
      accessibility: requireFiniteNumber(report.categories.accessibility.score, "accessibility"),
      bestPractices: requireFiniteNumber(report.categories["best-practices"].score, "best practices"),
      cls: requireFiniteNumber(report.audits["cumulative-layout-shift"].numericValue, "CLS"),
      lcp: requireFiniteNumber(report.audits["largest-contentful-paint"].numericValue, "LCP"),
      performance: requireFiniteNumber(report.categories.performance.score, "performance"),
      seo: requireFiniteNumber(report.categories.seo.score, "SEO"),
    };
  } catch (error) {
    if (error instanceof Error && /malformed Lighthouse report/iu.test(error.message)) throw error;
    throw new Error(`malformed Lighthouse report at index ${index}`, { cause: error });
  }
}

function median(values) {
  const sorted = [...values].sort((left, right) => left - right);
  const value = sorted[Math.floor(sorted.length / 2)];
  if (value === undefined) throw new Error("cannot compute a median from an empty report set");
  return value;
}

export function loadLighthouseReports(directory) {
  const reportDirectory = resolve(directory);
  if (!existsSync(reportDirectory)) {
    throw new Error(`expected exactly 3 Lighthouse reports, but the directory is absent: ${reportDirectory}`);
  }

  const reportPaths = readdirSync(reportDirectory)
    .filter((name) => /^lhr.*\.json$/u.test(name))
    .sort();
  if (reportPaths.length !== expectedReportCount) {
    throw new Error(
      `expected exactly 3 Lighthouse reports, found ${reportPaths.length} in ${reportDirectory}`,
    );
  }

  return reportPaths.map((name) => {
    try {
      return JSON.parse(readFileSync(resolve(reportDirectory, name), "utf8"));
    } catch (error) {
      throw new Error(`malformed Lighthouse report: ${name}`, { cause: error });
    }
  });
}

export function computeLighthouseMedians(reports) {
  if (!Array.isArray(reports) || reports.length !== expectedReportCount) {
    throw new Error(`expected exactly 3 Lighthouse reports, found ${reports?.length ?? 0}`);
  }
  const metrics = reports.map(readMetrics);
  return {
    accessibility: median(metrics.map((report) => report.accessibility)),
    bestPractices: median(metrics.map((report) => report.bestPractices)),
    cls: median(metrics.map((report) => report.cls)),
    lcp: median(metrics.map((report) => report.lcp)),
    performance: median(metrics.map((report) => report.performance)),
    seo: median(metrics.map((report) => report.seo)),
  };
}

export function evaluateLighthouseMedians(medians) {
  const failures = [];
  const categories = [
    ["Performance", medians.performance],
    ["Accessibility", medians.accessibility],
    ["Best Practices", medians.bestPractices],
    ["SEO", medians.seo],
  ];
  for (const [label, value] of categories) {
    if (value < categoryThreshold) {
      failures.push(`${label} median ${value.toFixed(3)} is below ${categoryThreshold.toFixed(3)}`);
    }
  }
  if (medians.lcp >= lcpThreshold) {
    failures.push(`LCP median ${Math.round(medians.lcp)} ms must be below ${lcpThreshold} ms`);
  }
  if (medians.cls >= clsThreshold) {
    failures.push(`CLS median ${medians.cls.toFixed(3)} must be below ${clsThreshold.toFixed(3)}`);
  }
  return failures;
}

function runCli() {
  try {
    const directory = process.argv[2] ?? process.env.LIGHTHOUSE_REPORT_DIR ?? ".lighthouseci";
    const medians = computeLighthouseMedians(loadLighthouseReports(directory));
    console.log("Lighthouse medians (3 mobile runs):");
    console.log(`  Performance:   ${medians.performance.toFixed(3)}`);
    console.log(`  Accessibility: ${medians.accessibility.toFixed(3)}`);
    console.log(`  Best Practices:${medians.bestPractices.toFixed(3).padStart(8)}`);
    console.log(`  SEO:           ${medians.seo.toFixed(3)}`);
    console.log(`  LCP:           ${Math.round(medians.lcp)} ms`);
    console.log(`  CLS:           ${medians.cls.toFixed(3)}`);

    const failures = evaluateLighthouseMedians(medians);
    if (failures.length > 0) {
      for (const failure of failures) console.error(`Lighthouse median gate: ${failure}`);
      process.exitCode = 1;
    }
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runCli();
