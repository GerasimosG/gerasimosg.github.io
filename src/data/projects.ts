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
  contribution: string;
  systemFlow: readonly string[];
  methodology: readonly MethodBlock[];
  engineeringDecisions: readonly MethodBlock[];
  validation: string;
  result: string;
  boundary: string;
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
    contribution:
      "I designed and implemented the portfolio as connected domain modules, then added application demos, tests, and reproducible visuals so each model can be inspected from its assumptions through the solver output.",
    systemFlow: [
      "Represent bids, network limits, asset constraints, or strategy rules as explicit domain inputs.",
      "Build an LP, MIP, order-book, or deterministic evaluation model without coupling the domain to data access.",
      "Route optimisation through SolverPort and the selected solver adapter instead of binding each model to one backend.",
      "Check known optima, physical invariants, integration behaviour, and time ordering before presenting results through demos or the dashboard.",
    ],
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
    engineeringDecisions: [
      {
        heading: "Keep the domain inspectable",
        body:
          "Market, dispatch, and strategy rules stay in domain modules while data clients, persistence, solver adapters, and presentation remain outside them. This makes assumptions easier to review and test.",
        provenanceIds: ["EA-PUBLIC-001"],
      },
      {
        heading: "Treat the solver as a replaceable dependency",
        body:
          "Every optimisation path delegates execution through the same solver contract, so backend choice can change without rewriting clearing or dispatch logic.",
        provenanceIds: ["EA-PUBLIC-001"],
      },
      {
        heading: "Make evaluation reproducible",
        body:
          "Committed sample data, application demos, deterministic backtests, and generated visuals give reviewers a repeatable path from input data to result rather than a screenshot-only claim.",
        provenanceIds: ["EA-PUBLIC-001"],
      },
    ],
    validation:
      "Known-optimal fixtures, physical invariants, unit and integration tests, anti-look-ahead controls, and a continuous-integration quality gate check both numerical and software behaviour.",
    result:
      "One coherent, inspectable system demonstrates breadth across market clearing, network constraints, asset optimisation, and reproducible evaluation without hiding the modelling assumptions.",
    boundary:
      "This is an algorithm and software-engineering portfolio, not a live trading, telemetry, dispatch, or transmission-system production platform. Operational integrations and market-specific extensions remain outside the demonstrated scope.",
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
    contribution:
      "I developed the lower-order modelling workflow around a research-grade one-dimensional compressible-flow solver, geometry and loss treatment, comparison tooling, and the fidelity hand-off needed to decide when a zero-, one-, or three-dimensional model is appropriate.",
    systemFlow: [
      "Use selected higher-fidelity station evidence to understand local redistribution and define comparison targets.",
      "Map duct geometry and loss terms into the one-dimensional representation, then solve the distributed compressible response with finite-volume fluxes.",
      "Check mesh response and compare pressure and Mach trends at named stations before interpreting coefficient mismatch as physical error.",
      "Use calibrated pressure-loss laws in the zero-dimensional layer for rapid operating-point sweeps once the lower-order assumptions are credible.",
    ],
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
    engineeringDecisions: [
      {
        heading: "Retain wave behaviour where it matters",
        body:
          "The one-dimensional layer uses an HLLC finite-volume formulation because a pressure-loss balance alone cannot represent spatial acceleration, pressure waves, or transient propagation.",
        provenanceIds: ["AGTF-REPORT-001"],
      },
      {
        heading: "Separate reversible geometry from irreversible loss",
        body:
          "Area-change effects and wall or component losses are treated as different physical contributions so calibration does not hide a geometry-mapping error.",
        provenanceIds: ["AGTF-REPORT-001"],
      },
      {
        heading: "Check numerical health before calibration",
        body:
          "Grid response is reviewed before tuning physical loss terms; otherwise a coefficient can compensate for unresolved numerical error and fail away from the calibration point.",
        provenanceIds: ["AGTF-REPORT-001"],
      },
    ],
    validation:
      "Documented evidence covers Sod and shock-tube behaviour, Fanno and Rayleigh behaviour, a grid-independence artefact, and selected one-dimensional to three-dimensional station comparisons.",
    result:
      "The intended workflow trades detail for speed according to the engineering question. Broader all-case validation remains incomplete, and CFD1D remains a research-grade implementation rather than a production-ready solver.",
    boundary:
      "The all-case comparison campaign and off-design calibration are not complete, and some boundary-condition combinations still need reliability work. The public account excludes facility topology, operating conditions, calibration values, internal plots, and implementation details.",
    evidence: [
      {
        label: "Sanitised professional methodology",
        description:
          "High-level modelling and validation scope is presented without restricted facility, calibration, data, or implementation details.",
        provenanceIds: ["AGTF-REPORT-001"],
      },
    ],
    provenanceIds: ["AGTF-REPORT-001", "EXP-CV-001"],
    publicationLevel: "cv-sanitised",
  },
  {
    slug: "hybrid-pv-digital-twin",
    title: "Hybrid PV Digital Twin",
    summary:
      "A physics-anchored operational twin that connects forecasting, causal state estimation, controlled adaptation, and maintenance evidence.",
    problem:
      "A deterministic PV model is interpretable but misses site-specific drift; a pure sequence model can improve prediction but is harder to trust; operations need causal updates and maintenance evidence rather than an offline forecast alone.",
    contribution:
      "I built the experimental pipeline that connects provenance-aware data preparation, a deterministic PV reference, learned residual dynamics, causal state updates, guarded model adaptation, and maintenance-oriented analysis under one evaluation contract.",
    systemFlow: [
      "Align measured power and weather signals chronologically, preserving data-quality and treatment provenance.",
      "Calculate expected AC power through solar geometry, irradiance, temperature, direct-current, and inverter transformations.",
      "Train the Neural State Space Model offline to learn structured residual dynamics around the physics reference.",
      "Replay causally with Extended Kalman Filter state updates and permit fine-tuning only when drift or staleness rules trigger and promotion checks pass.",
      "Aggregate persistent underperformance, state trajectories, and rain response into ranked inspection candidates with an auditable evidence trail.",
    ],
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
    engineeringDecisions: [
      {
        heading: "Keep every information layer distinct",
        body:
          "Measured inputs, deterministic transformations, offline-learned dynamics, online-updated states, and operational outputs remain separately identifiable so a prediction can be traced rather than treated as one opaque score.",
        provenanceIds: ["PV-REPORT-001"],
      },
      {
        heading: "Protect temporal causality",
        body:
          "Scalers fit on training data, chronological partitions carry leakage gaps, strict open-loop checks expose autoregressive degradation, and online policies are compared on aligned masks.",
        provenanceIds: ["PV-REPORT-001"],
      },
      {
        heading: "Gate adaptation instead of retraining blindly",
        body:
          "Drift and staleness decide when a candidate update is justified, while promotion safeguards keep a weaker candidate from replacing the incumbent model automatically.",
        provenanceIds: ["PV-REPORT-001"],
      },
    ],
    validation:
      "Use chronological train, validation, and held-out test periods with leakage gaps; compare physics-only and frozen-replay baselines; enforce strict open-loop checks; compare online policies on a common mask; replicate on a second asset; and audit maintenance proxies.",
    result:
      "A physics-anchored operational twin joins forecasting, causal state estimation, drift handling, and auditable maintenance triage in one reproducible workflow.",
    boundary:
      "The maintenance layer ranks proxy evidence for inspection or cleaning review; it is not a direct soiling sensor, labelled fault classifier, or guaranteed maintenance decision. Raw plant data, site identifiers, and experiment identifiers remain excluded.",
    evidence: [
      {
        label: "Sanitised research methodology",
        description:
          "The publication-safe workflow separates measured inputs, deterministic physics, learned residual dynamics, online-updated states, and operational outputs.",
        provenanceIds: ["PV-REPORT-001"],
      },
    ],
    provenanceIds: ["PV-REPORT-001", "EXP-CV-001"],
    publicationLevel: "cv-sanitised",
  },
  {
    slug: "university-engineering-projects",
    title: "University Engineering Projects",
    summary:
      "Three compact projects trace the progression from thermofluids and simulation to surrogate modelling and optimisation.",
    problem:
      "Show the engineering foundation behind later machine-learning systems without giving smaller academic work the same visual weight as the flagship systems.",
    contribution:
      "Across three studies, I moved from propulsion and mission simulation into design-of-experiments, surrogate modelling, workflow automation, and optimisation, using each method to answer a specific engineering question rather than treating ML as a separate exercise.",
    systemFlow: [
      "Define the propulsion or mission-analysis question and the simulation outputs needed to evaluate it.",
      "Structure the design space with engineering variables, design-of-experiments, and feature extraction where a surrogate is required.",
      "Fit and compare Gaussian-Process or neural-network surrogates, or automate the original simulation path when direct execution remains necessary.",
      "Use Bayesian or multidisciplinary optimisation to explore candidate designs, then compare each result within its own simulation and validation context.",
    ],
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
    engineeringDecisions: [
      {
        heading: "Choose the approximation around the decision",
        body:
          "Surrogates support repeated design-space exploration, while direct mission simulations remain the comparison path when the full thermodynamic model is needed.",
        provenanceIds: ["UNI-CV-001"],
      },
      {
        heading: "Keep outcomes tied to their workflow",
        body:
          "Surrogate checks, workflow automation, mission comparisons, and propulsion optimisation are reported as separate studies so one result is not presented as the cause of another.",
        provenanceIds: ["UNI-CV-001"],
      },
    ],
    validation:
      "Distinguish surrogate-model checks, mission-simulation comparison, and aircraft-propulsion-system optimisation studies so outcomes from separate workflows are not merged or presented as causal.",
    result:
      "The combined record shows a progression from thermofluids and simulation toward surrogate modelling and optimisation workflows.",
    boundary:
      "These are compact academic and industry-linked studies, not one unified production system. The page reports approved methods and role context while excluding unreviewed numerical outcomes and restricted project material.",
    evidence: [
      {
        label: "CV-level academic methodology",
        description:
          "Only approved academic methods and role-level context are presented.",
        provenanceIds: ["UNI-CV-001"],
      },
    ],
    provenanceIds: ["UNI-CV-001", "EXP-CV-001"],
    publicationLevel: "cv-sanitised",
  },
  {
    slug: "phd-research-turbulent-reacting-flows",
    title: "PhD Research: ML for Turbulent Reacting Flows",
    summary:
      "Research into lower-dimensional representations and useful variable selection for strongly coupled physical-system data.",
    problem:
      "Turbulent reacting-flow datasets are high-dimensional, strongly coupled, and expensive to analyse directly.",
    contribution:
      "I investigated machine-learning methods for lower-dimensional analysis of reacting-flow data and developed a technique for selecting compact, informative feature sets automatically before downstream modelling.",
    systemFlow: [
      "Start from coupled physical-system variables whose dimensionality makes direct analysis and model comparison difficult.",
      "Study lower-dimensional representations and automatically identify a compact set of informative features.",
      "Use regression and classification tasks to test whether the reduced representation retains information relevant to the modelling question.",
      "Interpret the selected variables and downstream behaviour in the context of the physical system rather than reporting an isolated ML score.",
    ],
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
    engineeringDecisions: [
      {
        heading: "Reduce before adding model complexity",
        body:
          "The workflow first asks which variables and lower-dimensional structures carry useful information, then evaluates downstream models on that reduced view.",
        provenanceIds: ["PHD-CV-001", "PHD-USER-001"],
      },
      {
        heading: "Keep the physical question visible",
        body:
          "Feature selection is treated as a way to make strongly coupled data more interpretable and usable, not as a substitute for physical reasoning about the reacting-flow system.",
        provenanceIds: ["PHD-CV-001", "PHD-USER-001"],
      },
    ],
    validation:
      "Regression, classification, and dimensionality-reduction methods were studied. No unapproved algorithm name, dataset, protocol, metric, or quantitative gain is asserted.",
    result:
      "A research workflow for discovering lower-dimensional representations and selecting useful variables automatically while preserving the physical context.",
    boundary:
      "This public description covers the research direction and contribution only. It does not claim completion or award of the programme, and it does not disclose an algorithm name, dataset, validation protocol, metric, quantitative gain, unpublished code, or collaborator material.",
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
