export const approvedProvenanceIds = [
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

export type ProvenanceId = (typeof approvedProvenanceIds)[number];

export type PublicationLevel = "public" | "cv-sanitised";

export interface EvidenceLink {
  label: string;
  description: string;
  url?: string;
  provenanceIds: readonly ProvenanceId[];
}

export interface ContactLink {
  label: string;
  url: string;
  provenanceIds: readonly ProvenanceId[];
}

export interface PersonalNote {
  text: string;
  provenanceIds: readonly ProvenanceId[];
}

export type Claim = {
  id: string;
  statement: string;
  provenanceId: ProvenanceId;
  reviewedOn: string;
};

export const claims = [
  {
    id: "energy-algorithms-capabilities",
    statement:
      "Energy Algorithms covers electricity-market clearing, market coupling, flow-based constraints, storage and ancillary-service dispatch, unit commitment, deterministic backtesting, and solver-independent optimisation boundaries.",
    provenanceId: "EA-PUBLIC-001",
    reviewedOn: "2026-07-29",
  },
  {
    id: "agtf-low-order-flow-methodology",
    statement:
      "The AGTF work uses calibrated zero-dimensional sweeps and a research-grade one-dimensional HLLC finite-volume flow model, with selected higher-fidelity comparisons and broader validation still incomplete.",
    provenanceId: "AGTF-REPORT-001",
    reviewedOn: "2026-07-29",
  },
  {
    id: "hybrid-pv-digital-twin-methodology",
    statement:
      "The Hybrid PV Digital Twin combines a deterministic physics baseline, learned residual dynamics, causal state estimation, guarded adaptation, and auditable maintenance triage with chronological evaluation.",
    provenanceId: "PV-REPORT-001",
    reviewedOn: "2026-07-29",
  },
  {
    id: "university-engineering-methodology",
    statement:
      "University work covers aero-engine surrogate optimisation, mission-analysis tooling, and aircraft-propulsion-system optimisation using approved academic methods.",
    provenanceId: "UNI-CV-001",
    reviewedOn: "2026-07-29",
  },
  {
    id: "phd-research-methodology",
    statement:
      "PhD studies focused on machine learning for turbulent reacting flows, dimensionality reduction, regression, classification, and deep learning.",
    provenanceId: "PHD-CV-001",
    reviewedOn: "2026-07-29",
  },
  {
    id: "phd-automated-feature-selection",
    statement:
      "The PhD research included an automated feature-selection technique for identifying compact, informative feature sets.",
    provenanceId: "PHD-USER-001",
    reviewedOn: "2026-07-29",
  },
  {
    id: "personal-profile",
    statement:
      "The About section may include the user-approved personal note about arthouse film and series, Olympiacos, and former amateur football experience.",
    provenanceId: "PERSONAL-USER-001",
    reviewedOn: "2026-07-29",
  },
  {
    id: "public-profile-and-contact-boundary",
    statement:
      "The approved public profile uses the GitHub profile, LinkedIn profile, public email, and phone-free web résumé only.",
    provenanceId: "PROFILE-PUBLIC-001",
    reviewedOn: "2026-07-29",
  },
  {
    id: "cv-work-history",
    statement:
      "Public work history covers the approved Cenaero, NTUA, and Cranfield roles at CV-level depth.",
    provenanceId: "EXP-CV-001",
    reviewedOn: "2026-07-29",
  },
] as const satisfies readonly Claim[];
