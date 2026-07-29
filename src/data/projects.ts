import type { ProvenanceId } from "./claims";

export type MethodBlock = {
  heading: string;
  body: string;
  provenanceIds: readonly ProvenanceId[];
};

export type EvidenceItem = {
  label: string;
  description: string;
  url?: string;
  provenanceIds: readonly ProvenanceId[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  methodology: readonly MethodBlock[];
  validation: string;
  result: string;
  evidence: readonly EvidenceItem[];
  provenanceIds: readonly ProvenanceId[];
  publicationLevel: "public" | "cv-sanitised";
};

export const projects = [
  {
    slug: "energy-algorithms",
    title: "Energy Algorithms",
    summary:
      "Inspectable optimisation software for electricity markets, grid constraints, storage, generation, and deterministic strategy evaluation.",
    problem:
      "Convert European electricity-market and asset-dispatch mechanisms into inspectable, reproducible algorithms rather than disconnected notebooks.",
    methodology: [
      {
        heading: "Market and dispatch models",
        body:
          "Model social-welfare clearing, PCR/Euphemia-style market coupling, simplified flow-based market coupling with PTDF and RAM constraints, battery dispatch and ancillary services, unit commitment, and deterministic backtesting.",
        provenanceIds: ["EA-PUBLIC-001"],
      },
      {
        heading: "Software architecture",
        body:
          "Keep domain decisions behind explicit application boundaries and route optimisation through the public SolverPort abstraction so solver adapters can change without rewriting domain logic.",
        provenanceIds: ["EA-PUBLIC-001"],
      },
    ],
    validation:
      "Known-optimal fixtures, physical invariants, unit and integration tests, anti-look-ahead controls, and a continuous-integration quality gate check both numerical and software behaviour.",
    result:
      "One coherent, inspectable system demonstrates breadth across market clearing, network constraints, asset optimisation, and reproducible evaluation without hiding the modelling assumptions.",
    evidence: [
      {
        label: "Public repository",
        description:
          "Source code, documentation, tests, and the approved dashboard are available in the Energy Algorithms portfolio repository.",
        url: "https://github.com/GerasimosG/energy-algorithms-portfolio",
        provenanceIds: ["EA-PUBLIC-001"],
      },
    ],
    provenanceIds: ["EA-PUBLIC-001"],
    publicationLevel: "public",
  },
  {
    slug: "agtf-low-order-flow-models",
    title: "AGTF Low-Order Flow Models: CFD1D + CFD0D",
    summary:
      "A multi-fidelity flow-modelling hierarchy for choosing the right balance of distributed physics and sweep speed.",
    problem:
      "Full three-dimensional CFD is too expensive for repeated facility studies, controls work, and operating-point sweeps, while a single lumped model can hide important compressible-flow behaviour.",
    methodology: [
      {
        heading: "CFD1D",
        body:
          "Use a one-dimensional HLLC finite-volume compressible-flow solver with geometry and wall-loss terms to retain distributed pressure, Mach-number, wave, and transient behaviour at much lower cost than three-dimensional CFD.",
        provenanceIds: ["AGTF-REPORT-001"],
      },
      {
        heading: "CFD0D",
        body:
          "Use fast pressure-loss accounting and operating-point sweeps after calibrated loss laws are available.",
        provenanceIds: ["AGTF-REPORT-001"],
      },
      {
        heading: "Fidelity hierarchy",
        body:
          "Use CFD0D for rapid system sweeps, CFD1D for distributed flow behaviour, and selected three-dimensional station comparisons as the higher-fidelity evidence layer.",
        provenanceIds: ["AGTF-REPORT-001"],
      },
    ],
    validation:
      "Documented evidence covers Sod and shock-tube behaviour, Fanno and Rayleigh behaviour, a grid-independence artefact, and selected one-dimensional to three-dimensional station comparisons.",
    result:
      "The intended workflow trades detail for speed according to the engineering question. Broader all-case validation remains incomplete, and CFD1D remains a research-grade implementation rather than a production-ready solver.",
    evidence: [
      {
        label: "Sanitised professional methodology",
        description:
          "High-level modelling and validation scope is presented without restricted facility, calibration, data, or implementation details.",
        provenanceIds: ["AGTF-REPORT-001"],
      },
    ],
    provenanceIds: ["AGTF-REPORT-001"],
    publicationLevel: "cv-sanitised",
  },
  {
    slug: "hybrid-pv-digital-twin",
    title: "Hybrid PV Digital Twin",
    summary:
      "A physics-anchored operational twin that connects forecasting, causal state estimation, controlled adaptation, and maintenance evidence.",
    problem:
      "A deterministic PV model is interpretable but misses site-specific drift; a pure sequence model can improve prediction but is harder to trust; operations need causal updates and maintenance evidence rather than an offline forecast alone.",
    methodology: [
      {
        heading: "Provenance-aware data alignment",
        body:
          "Align power and weather observations chronologically while retaining the origin and treatment of each signal used downstream.",
        provenanceIds: ["PV-REPORT-001"],
      },
      {
        heading: "Deterministic physics baseline",
        body:
          "Calculate expected power from solar geometry, irradiance, temperature, direct-current behaviour, and inverter physics to establish an interpretable reference.",
        provenanceIds: ["PV-REPORT-001"],
      },
      {
        heading: "Structured residual dynamics",
        body:
          "Train a Neural State Space Model offline to represent dynamics not captured by the deterministic baseline while keeping the residual contribution separate from measured inputs and physics.",
        provenanceIds: ["PV-REPORT-001"],
      },
      {
        heading: "Causal state estimation and adaptation",
        body:
          "Update slow corrective states with an Extended Kalman Filter, then permit online adaptation only through explicit drift and staleness gates.",
        provenanceIds: ["PV-REPORT-001"],
      },
      {
        heading: "Maintenance triage",
        body:
          "Combine persistent underperformance, latent-state trajectories, and rain-response evidence into ranked maintenance candidates rather than presenting an unverified fault classifier or direct soiling sensor.",
        provenanceIds: ["PV-REPORT-001"],
      },
    ],
    validation:
      "Use chronological train, validation, and held-out test periods with leakage gaps; compare physics-only and frozen-replay baselines; enforce strict open-loop checks; compare online policies on a common mask; replicate on a second asset; and audit maintenance proxies.",
    result:
      "A physics-anchored operational twin joins forecasting, causal state estimation, drift handling, and auditable maintenance triage in one reproducible workflow.",
    evidence: [
      {
        label: "Sanitised research methodology",
        description:
          "The publication-safe workflow separates measured inputs, deterministic physics, learned residual dynamics, online-updated states, and operational outputs.",
        provenanceIds: ["PV-REPORT-001"],
      },
    ],
    provenanceIds: ["PV-REPORT-001"],
    publicationLevel: "cv-sanitised",
  },
  {
    slug: "university-engineering-projects",
    title: "University Engineering Projects",
    summary:
      "Three compact projects trace the progression from thermofluids and simulation to surrogate modelling and optimisation.",
    problem:
      "Show the engineering foundation behind later machine-learning systems without giving smaller academic work the same visual weight as the flagship systems.",
    methodology: [
      {
        heading: "Aero-engine surrogate optimisation",
        body:
          "At Cranfield, use design of experiments, feature extraction, Gaussian-Process and neural-network surrogates, and Bayesian optimisation for aero-engine studies.",
        provenanceIds: ["UNI-CV-001"],
      },
      {
        heading: "Mission-analysis tooling",
        body:
          "At the Cranfield and Rolls-Royce University Technology Centre, develop mission-analysis tooling around TurbomatchOpti and UltraFan simulations.",
        provenanceIds: ["UNI-CV-001"],
      },
      {
        heading: "Aircraft propulsion optimisation",
        body:
          "At NTUA, study aircraft-propulsion-system optimisation using Isight and EA.SY in the diploma thesis.",
        provenanceIds: ["UNI-CV-001"],
      },
    ],
    validation:
      "Distinguish surrogate-model checks, mission-simulation comparison, and aircraft-propulsion-system optimisation studies so outcomes from separate workflows are not merged or presented as causal.",
    result:
      "The combined record shows a progression from thermofluids and simulation toward surrogate modelling and optimisation workflows.",
    evidence: [
      {
        label: "CV-level academic methodology",
        description:
          "Only approved academic methods and role-level context are presented.",
        provenanceIds: ["UNI-CV-001"],
      },
    ],
    provenanceIds: ["UNI-CV-001"],
    publicationLevel: "cv-sanitised",
  },
  {
    slug: "phd-research-turbulent-reacting-flows",
    title: "PhD Research: ML for Turbulent Reacting Flows",
    summary:
      "Research into lower-dimensional representations and useful variable selection for strongly coupled physical-system data.",
    problem:
      "Turbulent reacting-flow datasets are high-dimensional, strongly coupled, and expensive to analyse directly.",
    methodology: [
      {
        heading: "Approved research scope",
        body:
          "Study machine learning for turbulent reacting flows through dimensionality reduction, downstream regression and classification, and deep learning.",
        provenanceIds: ["PHD-CV-001"],
      },
      {
        heading: "Automated feature selection",
        body:
          "Develop a technique designed to identify compact, informative feature sets automatically while keeping the physical modelling question visible.",
        provenanceIds: ["PHD-USER-001"],
      },
    ],
    validation:
      "Regression, classification, and dimensionality-reduction methods were studied. No unapproved algorithm name, dataset, protocol, metric, or quantitative gain is asserted.",
    result:
      "A research workflow for discovering lower-dimensional representations and selecting useful variables automatically while preserving the physical context.",
    evidence: [
      {
        label: "User-approved and CV-level research description",
        description:
          "The description combines the approved feature-selection statement with CV-level claims from the ULB and VUB PhD-research period.",
        provenanceIds: ["PHD-CV-001", "PHD-USER-001"],
      },
    ],
    provenanceIds: ["PHD-CV-001", "PHD-USER-001"],
    publicationLevel: "cv-sanitised",
  },
] as const satisfies readonly Project[];
