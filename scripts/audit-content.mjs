import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  readFileSync,
  readdirSync,
  statSync,
} from "node:fs";
import { dirname, extname, join, relative, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

const defaultMaximumTextBytes = 1_000_000;
const maximumConfigurationBytes = 1_000_000;
const sourceTextRoots = ["src", "resume", "assets"];
const textExtensions = new Set([
  ".astro",
  ".css",
  ".html",
  ".js",
  ".json",
  ".mjs",
  ".svg",
  ".ts",
  ".txt",
  ".xml",
]);

/**
 * @typedef {(command: string, args?: readonly string[]) => string} AuditCommandRunner
 * @typedef {{location: string, message: string, rule: string}} AuditFinding
 * @typedef {{path: string, kind: string, sha256: string}} AssetEntry
 * @typedef {{allowed: Record<string, string>, required: string[]}} MetadataAllowlist
 */

function defaultCommandRunner(command, args = []) {
  return execFileSync(command, [...args], {
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
  });
}

function repositoryRelative(root, path) {
  return relative(root, path).split(sep).join("/");
}

function walkFiles(directory) {
  if (!existsSync(directory)) return [];

  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...walkFiles(path));
    if (entry.isFile()) files.push(path);
  }
  return files.sort((left, right) => left.localeCompare(right));
}

function readConfiguration(root, relativePath, findings) {
  const path = join(root, relativePath);
  try {
    const size = statSync(path).size;
    if (size > maximumConfigurationBytes) {
      findings.push({
        location: relativePath,
        message: "Configuration exceeds the bounded read limit",
        rule: "configuration",
      });
      return null;
    }
    return readFileSync(path, "utf8");
  } catch {
    findings.push({
      location: relativePath,
      message: "Configuration is missing or unreadable",
      rule: "configuration",
    });
    return null;
  }
}

function parseJsonConfiguration(root, relativePath, findings) {
  const content = readConfiguration(root, relativePath, findings);
  if (content === null) return null;
  try {
    return JSON.parse(content);
  } catch {
    findings.push({
      location: relativePath,
      message: "Configuration is malformed JSON",
      rule: "configuration",
    });
    return null;
  }
}

function normalizeUrl(value) {
  try {
    const url = new URL(value);
    if (!["http:", "https:", "mailto:"].includes(url.protocol)) return null;
    return url.href;
  } catch {
    return null;
  }
}

function loadAllowedUrls(root, findings) {
  const relativePath = "config/allowed-urls.json";
  const parsed = parseJsonConfiguration(root, relativePath, findings);
  if (!Array.isArray(parsed) || parsed.some((value) => typeof value !== "string")) {
    if (parsed !== null) {
      findings.push({
        location: relativePath,
        message: "Expected an array of absolute URL strings",
        rule: "configuration",
      });
    }
    return new Set();
  }

  const normalized = parsed.map(normalizeUrl);
  if (normalized.some((value) => value === null)) {
    findings.push({
      location: relativePath,
      message: "Allowlist contains an invalid or unsupported URL",
      rule: "configuration",
    });
    return new Set();
  }

  const values = /** @type {string[]} */ (normalized);
  if (new Set(values).size !== values.length) {
    findings.push({
      location: relativePath,
      message: "Allowlist contains duplicate normalized URLs",
      rule: "configuration",
    });
  }
  return new Set(values);
}

function loadForbiddenTerms(root, findings) {
  const relativePath = "config/forbidden-terms.txt";
  const content = readConfiguration(root, relativePath, findings);
  if (content === null) return [];

  const terms = content
    .split(/\r?\n/u)
    .map((term) => term.trim())
    .filter((term) => term !== "" && !term.startsWith("#"));
  if (terms.length === 0 || new Set(terms.map((term) => term.toLocaleLowerCase())).size !== terms.length) {
    findings.push({
      location: relativePath,
      message: "Forbidden-term list must be non-empty and unique",
      rule: "configuration",
    });
  }
  return terms;
}

function loadAssetManifest(root, findings) {
  const relativePath = "config/local-assets.json";
  const parsed = parseJsonConfiguration(root, relativePath, findings);
  if (
    parsed === null ||
    typeof parsed !== "object" ||
    parsed.version !== 1 ||
    !Array.isArray(parsed.assets)
  ) {
    if (parsed !== null) {
      findings.push({
        location: relativePath,
        message: "Expected a version 1 asset manifest",
        rule: "configuration",
      });
    }
    return [];
  }

  /** @type {AssetEntry[]} */
  const assets = [];
  for (const candidate of parsed.assets) {
    if (
      candidate === null ||
      typeof candidate !== "object" ||
      typeof candidate.path !== "string" ||
      !/^\/(?!\/)(?!.*(?:^|\/)\.\.(?:\/|$))[^\0]+$/u.test(candidate.path) ||
      !["image", "pdf", "text"].includes(candidate.kind) ||
      typeof candidate.sha256 !== "string" ||
      !/^[a-f0-9]{64}$/u.test(candidate.sha256)
    ) {
      findings.push({
        location: relativePath,
        message: "Asset manifest contains an invalid entry",
        rule: "configuration",
      });
      continue;
    }
    assets.push(candidate);
  }

  if (new Set(assets.map((asset) => asset.path)).size !== assets.length) {
    findings.push({
      location: relativePath,
      message: "Asset manifest contains duplicate paths",
      rule: "configuration",
    });
  }
  return assets;
}

function loadMetadataAllowlist(root, findings) {
  const relativePath = "config/pdf-metadata-allowlist.json";
  const parsed = parseJsonConfiguration(root, relativePath, findings);
  if (
    parsed === null ||
    typeof parsed !== "object" ||
    parsed.allowed === null ||
    typeof parsed.allowed !== "object" ||
    Array.isArray(parsed.allowed) ||
    !Array.isArray(parsed.required) ||
    parsed.required.some((value) => typeof value !== "string") ||
    Object.values(parsed.allowed).some((value) => typeof value !== "string")
  ) {
    if (parsed !== null) {
      findings.push({
        location: relativePath,
        message: "Expected allowed metadata patterns and required keys",
        rule: "configuration",
      });
    }
    return null;
  }

  try {
    for (const pattern of Object.values(parsed.allowed)) new RegExp(`^(?:${pattern})$`, "u");
  } catch {
    findings.push({
      location: relativePath,
      message: "Metadata allowlist contains an invalid regular expression",
      rule: "configuration",
    });
    return null;
  }

  if (new Set(parsed.required).size !== parsed.required.length) {
    findings.push({
      location: relativePath,
      message: "Metadata required-key list contains duplicates",
      rule: "configuration",
    });
  }
  return /** @type {MetadataAllowlist} */ (parsed);
}

function addSensitiveFinding(findings, rule, location, message = "Sensitive content matched") {
  findings.push({ location, message: `${message}: [REDACTED]`, rule });
}

function hasMatch(pattern, value) {
  pattern.lastIndex = 0;
  return pattern.test(value);
}

function scanLine(value, location, context) {
  const { allowedUrls, findings, forbiddenTerms } = context;
  const lowerValue = value.toLocaleLowerCase();

  if (forbiddenTerms.some((term) => lowerValue.includes(term.toLocaleLowerCase()))) {
    addSensitiveFinding(findings, "forbidden-term", location);
  }

  const contentPatterns = [
    {
      pattern: /(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}|(?:api|secret|access)[_-]?key\s*[:=]\s*["']?[A-Za-z0-9/_+=.-]{16,})/iu,
      rule: "secret",
    },
    {
      pattern: /\b(?:10(?:\.\d{1,3}){3}|127(?:\.\d{1,3}){3}|169\.254(?:\.\d{1,3}){2}|192\.168(?:\.\d{1,3}){2}|172\.(?:1[6-9]|2\d|3[01])(?:\.\d{1,3}){2})\b/u,
      rule: "private-network",
    },
    {
      pattern: /(?:file:\/\/|\/(?:home|mnt|Users)\/[^\s"'<>]+)/u,
      rule: "absolute-path",
    },
    {
      pattern: /(?:(?:\+|00)\s*\d(?:[\s().-]*\d){7,}|\b0\d(?:[\s().-]*\d){8,}\b)/u,
      rule: "phone-number",
    },
    {
      pattern: /\b(?:run|asset)(?:_id)?_[a-z0-9]{6,}\b|\b(?:run|asset)-[a-f0-9]{8,}\b/iu,
      rule: "internal-identifier",
    },
    {
      pattern: /(?:\bssh:\/\/git@|\bgit@)[^\s"'<>]+(?::|\/)[^\s"'<>]*(?:private|internal)[^\s"'<>]*\.git\b|\bhttps?:\/\/[^\s"'<>]+\/(?:private|internal)(?:\/|$)/iu,
      rule: "private-repository",
    },
    {
      pattern: /\b(?:address\s+)?\d{1,6}\s+[A-Za-z][A-Za-z .'-]{0,80}\s(?:street|st\.?|road|rd\.?|avenue|ave\.?|boulevard|blvd\.?|lane|ln\.?|drive|dr\.?)\b/iu,
      rule: "address-data",
    },
  ];

  for (const { pattern, rule } of contentPatterns) {
    if (hasMatch(pattern, value)) addSensitiveFinding(findings, rule, location);
  }

  const urlPattern = /(?:https?:\/\/|mailto:)[^\s"'<>]+/giu;
  for (const match of value.matchAll(urlPattern)) {
    const rawUrl = (match[0] ?? "").replace(/[),.;!?\]}]+$/u, "");
    const normalized = normalizeUrl(rawUrl);
    if (normalized === null || !allowedUrls.has(normalized)) {
      addSensitiveFinding(findings, "unallowlisted-url", location, "URL is not allowlisted");
    }
  }
}

function scanText(path, locationPrefix, context, stats) {
  let size;
  try {
    size = statSync(path).size;
  } catch {
    context.findings.push({
      location: locationPrefix,
      message: "Text payload is missing or unreadable",
      rule: "missing-asset",
    });
    return;
  }

  if (size > context.maxTextBytes) {
    context.findings.push({
      location: locationPrefix,
      message: "Text payload exceeds the bounded read limit",
      rule: "truncated-read",
    });
    return;
  }

  let content;
  try {
    content = readFileSync(path, "utf8");
  } catch {
    context.findings.push({
      location: locationPrefix,
      message: "Text payload is unreadable",
      rule: "truncated-read",
    });
    return;
  }

  stats.textFiles += 1;
  content.split(/\r?\n/u).forEach((line, index) => {
    scanLine(line, `${locationPrefix}:line ${index + 1}`, context);
  });
}

function parsePdfInfo(content) {
  const metadata = new Map();
  for (const line of content.split(/\r?\n/u)) {
    const match = line.match(/^([^:]+):\s*(.*)$/u);
    if (match) metadata.set((match[1] ?? "").trim(), (match[2] ?? "").trim());
  }
  return metadata;
}

function inspectPdf(path, location, context, stats) {
  let text;
  try {
    text = context.runCommand("pdftotext", ["-layout", path, "-"]);
  } catch (error) {
    context.findings.push({
      location,
      message: "pdftotext is unavailable or failed",
      rule: error && error.code === "ENOENT" ? "missing-tool" : "pdf-tool",
    });
    return;
  }

  if (Buffer.byteLength(text, "utf8") > context.maxTextBytes) {
    context.findings.push({
      location,
      message: "Extracted PDF text exceeds the bounded read limit",
      rule: "truncated-read",
    });
  } else {
    const pages = text.split("\f");
    if (pages.length > 1 && pages.at(-1) === "") pages.pop();
    if (pages.length === 0) pages.push("");
    stats.pdfPages += pages.length;
    pages.forEach((page, pageIndex) => {
      page.split(/\r?\n/u).forEach((line, lineIndex) => {
        scanLine(line, `${location}:page ${pageIndex + 1}:text-line ${lineIndex + 1}`, context);
      });
    });
  }

  let info;
  try {
    info = context.runCommand("pdfinfo", [path]);
  } catch (error) {
    context.findings.push({
      location,
      message: "pdfinfo is unavailable or failed",
      rule: error && error.code === "ENOENT" ? "missing-tool" : "pdf-tool",
    });
    return;
  }

  const metadata = parsePdfInfo(info);
  stats.metadataKeys += metadata.size;
  if (!context.metadataAllowlist) return;

  for (const key of context.metadataAllowlist.required) {
    if (!metadata.has(key)) {
      context.findings.push({
        location: `${location}:metadata:${key}`,
        message: "Required PDF metadata key is absent",
        rule: "pdf-metadata",
      });
    }
  }

  for (const [key, value] of metadata) {
    const pattern = context.metadataAllowlist.allowed[key];
    if (pattern === undefined || !new RegExp(`^(?:${pattern})$`, "u").test(value)) {
      addSensitiveFinding(
        context.findings,
        "pdf-metadata",
        `${location}:metadata:${key}`,
        "PDF metadata is not allowlisted",
      );
    }
  }
}

function isGeneratedDistFile(publicPath) {
  return publicPath.startsWith("/_astro/") || publicPath === "/index.html" || publicPath.endsWith("/index.html");
}

function validateAssets(mode, root, assets, context, stats) {
  const payloadRoot = join(root, mode === "source" ? "public" : "dist");
  const manifestPaths = new Set(assets.map((asset) => asset.path));
  stats.assets = assets.length;

  if (!existsSync(payloadRoot)) {
    context.findings.push({
      location: repositoryRelative(root, payloadRoot),
      message: "Public payload directory is missing",
      rule: "missing-asset",
    });
    return;
  }

  for (const asset of assets) {
    const path = resolve(payloadRoot, `.${asset.path}`);
    const relativeToPayload = relative(payloadRoot, path);
    if (relativeToPayload.startsWith("..") || resolve(dirname(path), ".") === resolve(root, "..")) {
      context.findings.push({
        location: "config/local-assets.json",
        message: "Asset path escapes the public payload root",
        rule: "configuration",
      });
      continue;
    }

    const location = repositoryRelative(root, path);
    if (!existsSync(path) || !statSync(path).isFile()) {
      context.findings.push({
        location,
        message: "Manifested asset is missing",
        rule: "missing-asset",
      });
      continue;
    }

    const actualHash = createHash("sha256").update(readFileSync(path)).digest("hex");
    if (actualHash !== asset.sha256) {
      context.findings.push({
        location,
        message: "Asset does not match its committed SHA-256",
        rule: asset.kind === "pdf" ? "pdf-integrity" : "asset-integrity",
      });
    }
    if (asset.kind === "pdf") inspectPdf(path, location, context, stats);
  }

  for (const path of walkFiles(payloadRoot)) {
    const publicPath = `/${repositoryRelative(payloadRoot, path)}`;
    if (!manifestPaths.has(publicPath) && !(mode === "dist" && isGeneratedDistFile(publicPath))) {
      context.findings.push({
        location: repositoryRelative(root, path),
        message: "Public payload file is absent from the exact asset manifest",
        rule: "unmanifested-asset",
      });
    }
  }
}

function collectTextPayloads(mode, root, assets) {
  const paths = new Map();
  if (mode === "source") {
    for (const relativeRoot of sourceTextRoots) {
      for (const path of walkFiles(join(root, relativeRoot))) {
        if (textExtensions.has(extname(path))) paths.set(path, repositoryRelative(root, path));
      }
    }
    for (const asset of assets.filter((candidate) => candidate.kind === "text")) {
      const path = resolve(join(root, "public"), `.${asset.path}`);
      paths.set(path, repositoryRelative(root, path));
    }
  } else {
    const distRoot = join(root, "dist");
    for (const path of walkFiles(distRoot)) {
      if (textExtensions.has(extname(path))) paths.set(path, repositoryRelative(root, path));
    }
  }
  return [...paths.entries()].sort(([left], [right]) => left.localeCompare(right));
}

/**
 * Audit the real source or built public payload.
 * @param {{maxTextBytes?: number, mode: "source" | "dist", root?: string, runCommand?: AuditCommandRunner}} options
 */
export function auditContent(options) {
  const root = resolve(options.root ?? process.cwd());
  const findings = [];
  const stats = { assets: 0, metadataKeys: 0, pdfPages: 0, textFiles: 0 };
  const maxTextBytes = options.maxTextBytes ?? defaultMaximumTextBytes;

  if (!Number.isSafeInteger(maxTextBytes) || maxTextBytes <= 0) {
    findings.push({
      location: "audit options",
      message: "Maximum text size must be a positive safe integer",
      rule: "configuration",
    });
  }
  if (!["source", "dist"].includes(options.mode)) {
    findings.push({
      location: "audit options",
      message: "Mode must be source or dist",
      rule: "configuration",
    });
    return { findings, stats };
  }

  const allowedUrls = loadAllowedUrls(root, findings);
  const forbiddenTerms = loadForbiddenTerms(root, findings);
  const assets = loadAssetManifest(root, findings);
  const metadataAllowlist = loadMetadataAllowlist(root, findings);
  const context = {
    allowedUrls,
    findings,
    forbiddenTerms,
    maxTextBytes,
    metadataAllowlist,
    runCommand: options.runCommand ?? defaultCommandRunner,
  };

  validateAssets(options.mode, root, assets, context, stats);
  for (const [path, location] of collectTextPayloads(options.mode, root, assets)) {
    scanText(path, location, context, stats);
  }

  findings.sort((left, right) =>
    `${left.location}\0${left.rule}`.localeCompare(`${right.location}\0${right.rule}`),
  );
  return { findings, stats };
}

/** @param {AuditFinding} finding */
export function formatFinding(finding) {
  return `[${finding.rule}] ${finding.location}: ${finding.message}`;
}

function runCli() {
  const mode = process.argv[2];
  if (mode !== "source" && mode !== "dist") {
    console.error("Usage: node scripts/audit-content.mjs <source|dist>");
    process.exitCode = 2;
    return;
  }

  const result = auditContent({ mode });
  if (result.findings.length > 0) {
    for (const finding of result.findings) console.error(formatFinding(finding));
    console.error(`Content audit failed with ${result.findings.length} finding(s).`);
    process.exitCode = 1;
    return;
  }

  console.log(
    `Content audit passed (${mode}): ${result.stats.textFiles} text files, ${result.stats.assets} assets, ${result.stats.pdfPages} PDF pages, ${result.stats.metadataKeys} metadata keys.`,
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) runCli();
