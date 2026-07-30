import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, test } from "vitest";

import { claims } from "../src/data/claims";
import { education } from "../src/data/education";
import { experience } from "../src/data/experience";
import {
  contact,
  evidenceWording,
  footerSource,
  profile,
} from "../src/data/profile";
import { projects } from "../src/data/projects";

const requiredProjectOrder = [
  "Energy Algorithms",
  "AGTF Low-Order Flow Models: CFD1D + CFD0D",
  "Hybrid PV Digital Twin",
  "University Engineering Projects",
  "PhD Research: ML for Turbulent Reacting Flows",
] as const;

const approvedProvenanceIds = [
  "EA-PUBLIC-001",
  "AGTF-REPORT-001",
  "PV-REPORT-001",
  "UNI-CV-001",
  "PHD-CV-001",
  "PHD-USER-001",
  "PERSONAL-USER-001",
  "PROFILE-PUBLIC-001",
  "EXP-CV-001",
] as const;

const repositoryRoot = fileURLToPath(new URL("../", import.meta.url));
const allowedUrls = JSON.parse(
  readFileSync(`${repositoryRoot}/config/allowed-urls.json`, "utf8"),
) as string[];

const allPublicData = {
  claims,
  projects,
  profile,
  experience,
  education,
  contact,
  evidenceWording,
  footerSource,
};

function expectNonEmpty(value: string, label: string): void {
  expect(value.trim(), label).not.toBe("");
}

function collectProvenanceIds(): string[] {
  return [
    ...projects.flatMap((project) => [
      ...project.provenanceIds,
      ...project.methodology.flatMap((block) => block.provenanceIds),
      ...project.engineeringDecisions.flatMap((block) => block.provenanceIds),
      ...project.evidence.flatMap((item) => item.provenanceIds),
    ]),
    ...profile.provenanceIds,
    ...experience.flatMap((entry) => entry.provenanceIds),
    ...education.flatMap((entry) => entry.provenanceIds),
    ...contact.provenanceIds,
    ...contact.links.flatMap((link) => link.provenanceIds),
    ...evidenceWording.flatMap((item) => item.provenanceIds),
    ...footerSource.provenanceIds,
  ];
}

function collectExternalUrls(): string[] {
  return [
    ...projects.flatMap((project) =>
      project.evidence.flatMap((item) =>
        "url" in item && item.url ? [item.url] : [],
      ),
    ),
    ...contact.links
      .map((link) => link.url)
      .filter((url) => url.startsWith("https://") || url.startsWith("mailto:")),
    footerSource.url,
  ];
}

describe("public content contract", () => {
  test("keeps the five audited projects in the approved order", () => {
    expect(projects.map((project) => project.title)).toEqual(
      requiredProjectOrder,
    );
  });

  test("gives every project complete Problem, Methodology, Validation, Result, and Evidence content", () => {
    for (const project of projects) {
      expectNonEmpty(project.problem, `${project.title}: Problem`);
      expect(project.methodology.length, `${project.title}: Methodology`).toBeGreaterThan(
        0,
      );
      for (const block of project.methodology) {
        expectNonEmpty(block.heading, `${project.title}: Methodology heading`);
        expectNonEmpty(block.body, `${project.title}: Methodology body`);
      }
      expectNonEmpty(project.validation, `${project.title}: Validation`);
      expectNonEmpty(project.result, `${project.title}: Result`);
      expect(project.evidence.length, `${project.title}: Evidence`).toBeGreaterThan(0);
      for (const evidence of project.evidence) {
        expectNonEmpty(evidence.label, `${project.title}: Evidence label`);
        expectNonEmpty(evidence.description, `${project.title}: Evidence description`);
      }
      expect(project.provenanceIds.length, `${project.title}: provenance`).toBeGreaterThan(
        0,
      );
    }
  });

  test("gives every project contribution, system-flow, engineering-decision, and boundary depth", () => {
    for (const project of projects) {
      expectNonEmpty(project.contribution, `${project.title}: contribution`);
      expect(project.systemFlow.length, `${project.title}: system flow`).toBeGreaterThanOrEqual(3);
      for (const stage of project.systemFlow) {
        expectNonEmpty(stage, `${project.title}: system-flow stage`);
      }
      expect(
        project.engineeringDecisions.length,
        `${project.title}: engineering decisions`,
      ).toBeGreaterThanOrEqual(2);
      for (const decision of project.engineeringDecisions) {
        expectNonEmpty(decision.heading, `${project.title}: decision heading`);
        expectNonEmpty(decision.body, `${project.title}: decision body`);
      }
      expectNonEmpty(project.boundary, `${project.title}: boundary`);
    }
  });

  test("requires meaningful depth in profile, experience, education, principles, and contact", () => {
    expect(profile.capabilities.length, "profile capabilities").toBeGreaterThanOrEqual(4);
    for (const capability of profile.capabilities) {
      expectNonEmpty(capability.title, "capability title");
      expectNonEmpty(capability.description, `${capability.title}: capability description`);
    }
    expect(profile.adaptability, "profile adaptability").toHaveLength(4);
    for (const item of profile.adaptability) {
      expectNonEmpty(item.title, "adaptability title");
      expectNonEmpty(item.description, `${item.title}: adaptability description`);
    }
    expect(profile.careerPath, "career path").toHaveLength(5);
    for (const step of profile.careerPath) {
      expectNonEmpty(step.period, `${step.title}: career period`);
      expectNonEmpty(step.title, "career title");
      expectNonEmpty(step.description, `${step.title}: career description`);
    }
    expect(profile.about.length, "About paragraphs").toBeGreaterThanOrEqual(2);
    for (const paragraph of profile.about) {
      expectNonEmpty(paragraph, "About paragraph");
    }
    expectNonEmpty(profile.personalNote.text, "personal note");
    expect(profile.personalNote.provenanceIds).toContain("PERSONAL-USER-001");
    for (const principle of profile.workingPrinciples) {
      expect(principle.practices.length, `${principle.title}: practices`).toBeGreaterThanOrEqual(2);
      for (const practice of principle.practices) {
        expectNonEmpty(practice, `${principle.title}: practice`);
      }
    }

    for (const entry of experience) {
      expectNonEmpty(entry.contribution, `${entry.role}: contribution`);
      expect(entry.focusAreas.length, `${entry.role}: focus areas`).toBeGreaterThanOrEqual(3);
      expect(entry.highlights.length, `${entry.role}: highlights`).toBeGreaterThanOrEqual(3);
    }

    for (const entry of education) {
      expect(entry.focusAreas.length, `${entry.programme}: focus areas`).toBeGreaterThanOrEqual(3);
      expectNonEmpty(entry.selectedWork, `${entry.programme}: selected work`);
    }

    const labelledNarratives = [
      contact.firstMessageNote,
      ...education.map((entry) => entry.selectedWork),
      ...experience.flatMap((entry) => entry.highlights),
    ];
    for (const narrative of labelledNarratives) {
      expect(narrative).not.toMatch(/^\s*:/u);
      expect(narrative).not.toMatch(/^Built\b/u);
    }

    expect(contact.collaborationAreas.length, "collaboration areas").toBeGreaterThanOrEqual(3);
    for (const area of contact.collaborationAreas) {
      expectNonEmpty(area.title, "collaboration-area title");
      expectNonEmpty(area.description, `${area.title}: collaboration-area description`);
    }
    expectNonEmpty(contact.firstMessageNote, "first-message note");
  });

  test("maps expansion families to their complete reviewed provenance unions", () => {
    const projectsBySlug = new Map(projects.map((project) => [project.slug, project]));

    expect(projectsBySlug.get("agtf-low-order-flow-models")?.provenanceIds).toEqual(
      expect.arrayContaining(["AGTF-REPORT-001", "EXP-CV-001"]),
    );
    expect(projectsBySlug.get("hybrid-pv-digital-twin")?.provenanceIds).toEqual(
      expect.arrayContaining(["PV-REPORT-001", "EXP-CV-001"]),
    );
    expect(projectsBySlug.get("university-engineering-projects")?.provenanceIds).toEqual(
      expect.arrayContaining(["UNI-CV-001", "EXP-CV-001"]),
    );
    expect(contact.provenanceIds).toEqual(
      expect.arrayContaining(["PROFILE-PUBLIC-001", "EXP-CV-001"]),
    );
  });

  test("keeps the public claim manifest opaque, reviewed, and field-limited", () => {
    expect(claims.map((claim) => claim.provenanceId).sort()).toEqual(
      [...approvedProvenanceIds].sort(),
    );

    for (const claim of claims) {
      expect(Object.keys(claim).sort()).toEqual(
        ["id", "provenanceId", "reviewedOn", "statement"].sort(),
      );
      expectNonEmpty(claim.id, "claim id");
      expectNonEmpty(claim.statement, `${claim.id}: statement`);
      expect(claim.reviewedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  test("resolves provenance for every factual public content family", () => {
    const manifestIds = new Set<string>(
      claims.map((claim) => claim.provenanceId),
    );
    const referencedIds = collectProvenanceIds();

    expect(referencedIds.length).toBeGreaterThan(0);
    for (const provenanceId of referencedIds) {
      expect(
        manifestIds.has(provenanceId),
        `unresolved provenance ID: ${provenanceId}`,
      ).toBe(true);
    }
  });

  test("uses only exact allowlisted external URLs", () => {
    expect(new Set(allowedUrls).size).toBe(allowedUrls.length);
    for (const url of collectExternalUrls()) {
      expect(allowedUrls, `URL is not allowlisted: ${url}`).toContain(url);
    }
  });

  test("keeps sanitised projects free of external evidence assets", () => {
    for (const project of projects.filter(
      (candidate) => candidate.publicationLevel === "cv-sanitised",
    )) {
      expect(project.evidence.every((item) => !("url" in item))).toBe(true);
    }
  });

  test("contains no private locators, repository names, or internal identifiers", () => {
    const serialized = JSON.stringify(allPublicData);
    const forbiddenPatterns = [
      /\/home\//i,
      /\/mnt\//i,
      /file:\/\//i,
      /Energy_Algorithms/i,
      /private repository/i,
      /\b(?:run|asset)(?:_id)?_[a-z0-9]{6,}\b/i,
      /\b(?:run|asset)-[a-f0-9]{8,}\b/i,
    ];

    for (const pattern of forbiddenPatterns) {
      expect(serialized).not.toMatch(pattern);
    }
  });

  test("has no hero proof strip, metric model, or prohibited metric copy", () => {
    expect("proofStrip" in profile).toBe(false);
    expect("metrics" in profile).toBe(false);
    // Hero-level copy must stay clean; About may contain CV-grounded metrics.
    // Hero means: role, headline, summary — the first-viewport copy.
    const heroLevel = JSON.stringify({
      role: profile.role,
      headline: profile.headline,
      summary: profile.summary,
    });
    expect(heroLevel).not.toMatch(/0\.6%|60%|test count|coverage/i);
  });

  test("CV-grounded: core stack references tools spanning 3+ engineering domains", () => {
    const stackText = profile.coreStack.join(" ").toLowerCase();
    // Programming languages beyond Python
    expect(stackText).toMatch(/c\+\+|matlab/i);
    // Infrastructure
    expect(stackText).toMatch(/docker|hpc|linux/i);
    // Simulation tools attested in 16-22 of 35 Drive CVs
    expect(stackText).toMatch(/amesim|ecosimpro|modelon/i);
  });

  test("CV-grounded: Energy Algorithms references the public 642-test / 95%-coverage gate", () => {
    const ea = projects.find((p) => p.slug === "energy-algorithms");
    const serialized = JSON.stringify(ea);
    expect(serialized).toMatch(/642/);
    expect(serialized).toMatch(/95/);
  });

  test("CV-grounded: PV Digital Twin methodology references EKF and neural state-space terms", () => {
    const pv = projects.find((p) => p.slug === "hybrid-pv-digital-twin");
    const serialized = JSON.stringify([
      pv?.methodology.map((m) => m.body),
      pv?.contribution,
      pv?.validation,
    ]);
    expect(serialized).toMatch(/kalman|EKF/i);
    expect(serialized).toMatch(/neural[ -]state[ -]space|NSSM/i);
  });

  test("CV-grounded: AGTF project references HLLC solver and cross-toolchain validation", () => {
    const agtf = projects.find((p) => p.slug === "agtf-low-order-flow-models");
    const serialized = JSON.stringify([
      agtf?.methodology.map((m) => m.body),
      agtf?.contribution,
      agtf?.validation,
      agtf?.engineeringDecisions.map((d) => d.body),
    ]);
    expect(serialized).toMatch(/HLLC/);
    expect(serialized).toMatch(/Amesim|Modelon|EcosimPro|cross-toolchain/);
  });

  test("CV-grounded: Cenaero experience mentions HPC/SLURM, subteam, or cross-toolchain practice", () => {
    const cenaero = experience.find((e) =>
      e.organisation.toLowerCase().includes("cenaero"),
    );
    expect(cenaero?.period).toBe("November 2023 – July 2026");
    const serialized = JSON.stringify(cenaero);
    expect(serialized).toMatch(/HPC|SLURM|sub[- ]?team|cross[- ]?toolchain/);
  });
});
