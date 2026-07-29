import type { ContactLink, PersonalNote } from "./claims";

// ── Contact ──────────────────────────────────────────────────────────────────
export interface CollaborationArea {
  title: string;
  description: string;
}

export interface Contact {
  links: readonly ContactLink[];
  collaborationAreas: readonly CollaborationArea[];
  introduction: string;
  firstMessageNote: string;
  provenanceIds: readonly string[];
}

export const contact: Contact = {
  links: [
    {
      label: "Email",
      url: "mailto:ggiachos@outlook.com",
      provenanceIds: ["PROFILE-PUBLIC-001"],
    },
    {
      label: "LinkedIn",
      url: "https://linkedin.com/in/gerasimos-giachos",
      provenanceIds: ["PROFILE-PUBLIC-001"],
    },
    {
      label: "GitHub",
      url: "https://github.com/GerasimosG",
      provenanceIds: ["PROFILE-PUBLIC-001"],
    },
    {
      label: "Résumé",
      url: "/resume/",
      provenanceIds: ["PROFILE-PUBLIC-001"],
    },
  ],
  collaborationAreas: [
    {
      title: "ML for physical systems",
      description:
        "A physics baseline, a learned model where it helps, time-aware validation, and a hand-off that works outside the original notebook.",
    },
    {
      title: "Digital-twin architecture",
      description:
        "Hybrid twins with clear boundaries between measurements, physics, learned dynamics, online state updates, and maintenance outputs. Each layer should be testable on its own.",
    },
    {
      title: "Optimisation tooling",
      description:
        "LP/MIP models for market clearing, unit commitment, storage dispatch, and backtesting, with domain logic kept separate from the solver.",
    },
    {
      title: "Agentic engineering workflows",
      description:
        "Repository-aware coding agents, test-driven development, CI, and automated checks. Useful tools, directed and verified like any other part of the engineering stack.",
    },
  ],
  introduction:
    "I am most useful when the physics matters, the data is imperfect, and the result has to work beyond a notebook. I connect measurements, models, software, and testing into something another engineer can inspect and use.",
  firstMessageNote:
    ": share the system, the data you have, and the decision the work needs to support. I will start with the constraints and what “good enough” means before reaching for a method.",
  provenanceIds: ["PROFILE-PUBLIC-001", "EXP-CV-001"],
};

// ── Profile ──────────────────────────────────────────────────────────────────
export interface WorkingPrinciple {
  title: string;
  description: string;
  practices: readonly string[];
}

export interface CareerStep {
  period: string;
  title: string;
  description: string;
}

export interface Profile {
  name: string;
  role: string;
  headline: string;
  summary: string;
  domains: readonly string[];
  methods: readonly string[];
  coreStack: readonly string[];
  capabilities: readonly { title: string; description: string }[];
  adaptability: readonly { title: string; description: string }[];
  careerPath: readonly CareerStep[];
  about: readonly string[];
  personalNote: PersonalNote;
  workingPrinciples: readonly WorkingPrinciple[];
  provenanceIds: readonly string[];
}

export const profile: Profile = {
  name: "Gerasimos Giachos",
  role: "Data Scientist & ML Engineer",
  headline: "Machine-learning systems grounded in physics, validated against measurement.",
  summary:
    "My work spans energy-market optimisation, digital twins for PV and turbomachinery, and reacting-flow models. Sometimes the right answer is an optimisation model or a 1D solver; sometimes it is a neural state-space model. I learn the domain, choose the tool that fits, and stay with the problem through validation and delivery.",

  domains: [
    "Energy markets & optimisation",
    "Digital twins (hybrid physics + ML)",
    "Turbomachinery & thermo-fluids",
    "Renewable forecasting (PV / wind)",
    "Compressible-flow & 1D network modelling",
    "Combustion screening (H₂ / NG)",
  ],

  methods: [
    "Mixed-integer & linear programming",
    "Deep learning (LSTM, TCN, Seq2Seq, Transformer)",
    "Gaussian Processes & Bayesian optimisation",
    "State estimation (Extended Kalman Filter)",
    "Neural state-space modelling",
    "Surrogate modelling & design of experiments",
    "Time-series cross-validation & backtesting",
    "Parameter estimation & sensitivity analysis",
  ],

  coreStack: [
    "Python (NumPy, Pandas, scikit-learn, PyTorch)",
    "C++ (solver extensions, HLLC kernels)",
    "MATLAB / Simulink / Simscape",
    "Fortran (legacy & HPC codes)",
    "SQL / SQLite (experiment tracking, ETL)",
    "Docker & Docker Compose",
    "Git, Linux, CI/CD",
    "HPC (SLURM job arrays)",
    "Simcenter Amesim",
    "EcosimPro / PROOSIS",
    "FreeCAD (3D pipe-system modelling)",
    "Cantera (combustion kinetics)",
  ],

  capabilities: [
    {
      title: "Data preparation & feature engineering",
      description:
        "Ingest SCADA telemetry, weather feeds, ENTSO-E market data, and simulation outputs. Clean, gap-fill, normalise, and build features with provenance tracking — so every input column can be traced to its source timestamp and any leakage boundary is explicit before training begins.",
    },
    {
      title: "Physics-informed modelling",
      description:
        "Start from deterministic baselines (pvlib expected-power, quasi-1D Euler equations, PCR-style LP clearing) before adding learned components. The physics provides interpretability and a non-trivial baseline; the ML captures structured residuals the physics alone misses.",
    },
    {
      title: "Validation & backtesting",
      description:
        "Chronological train/validation/test splits with explicit leakage gaps. Frozen-replay controls, physics-only baselines, common-mask policy comparisons, and anti-look-ahead guards. I treat a model that looks good on shuffled splits as not yet tested.",
    },
    {
      title: "Software engineering & delivery",
      description:
        "Hexagonal architecture (ports and adapters), solver-agnostic cores, CI/CD with coverage gates, experiment tracking in SQLite, and reproducible runs. I write code other engineers can pick up — documented, tested, and bounded by explicit contracts rather than implicit assumptions.",
    },
  ],

  adaptability: [
    {
      title: "Across domains",
      description:
        "The subject changes — electricity markets, PV assets, compressor networks, reacting flows — but the useful questions stay familiar: what is measured, what is constrained, and what would make the result wrong?",
    },
    {
      title: "Across model families",
      description:
        "I move between first-principles equations, optimisation, statistics, and deep learning. I do not force each new problem into the method I happened to use last.",
    },
    {
      title: "Across toolchains",
      description:
        "I work in Python, C++, Fortran, and MATLAB, and connect commercial simulation tools when that is where the useful model already lives.",
    },
    {
      title: "Across project stages",
      description:
        "I can start with untidy telemetry or a legacy solver and carry the work through experiments, validation, tests, and a hand-off another engineer can use.",
    },
  ],

  careerPath: [
    {
      period: "2014 – 2019",
      title: "Mechanical engineering",
      description:
        "Thermal systems, numerical methods, and aircraft-propulsion optimisation at NTUA.",
    },
    {
      period: "2019 – 2020",
      title: "Thermal power",
      description:
        "Aero-engine performance, surrogate modelling, and Bayesian optimisation at Cranfield.",
    },
    {
      period: "2021 – 2023",
      title: "Physics-enhanced ML",
      description:
        "Doctoral research on data-driven models for turbulent reacting and plasma flows.",
    },
    {
      period: "November 2023 – July 2026",
      title: "Industrial digital twins",
      description:
        "Scientific software and low-order models for turbomachinery and test facilities.",
    },
    {
      period: "2025 – Present",
      title: "Renewable-energy ML",
      description:
        "Part-time research on hybrid PV twins, forecasting, and causal state estimation.",
    },
  ],

  about: [
    "My route into machine learning ran through mechanical engineering and thermal power, so I am comfortable on both sides of a problem: the physical model and the data around it. I have worked with CFD, 1D thermo-fluid networks, combustion kinetics, forecasting, surrogate models, optimisation, and deep learning. The method changes; the standard of evidence does not.",
    "I care about whether the result survives contact with measurement and with the next engineer. That has meant a PV digital twin at R² = 0.98 on live data, a surrogate study that reduced a fuel-burn metric by 0.6 %, an aero-engine tool made about 60 % faster, and a market library protected by 642 tests and a 95 % coverage gate. I test while I build, keep the reasoning visible, and leave a trail someone else can follow.",
  ],

  personalNote: {
    text: "I love arthouse films and series, support Olympiacos, and spent years as an amateur footballer. That interest in training also became a technical side project: hybrid ODE and neural models for heart rate and pacing, plus a personal Android app built with Kotlin and Jetpack Compose.",
    provenanceIds: ["PERSONAL-USER-001"],
  },

  workingPrinciples: [
    {
      title: "Time-aware validation, not shuffled splits",
      description:
        "Physical systems have memory. Shuffling timestamps leaks future information into training and produces numbers that look good on a slide and fail in operation.",
      practices: [
        "Every time-series model is evaluated with chronological splits and explicit leakage gaps — no random shuffling of temporally ordered data.",
        "Frozen-replay controls: the trained backbone is evaluated without online updates to establish the baseline, then online adaptation is measured as a delta from that control.",
        "Anti-look-ahead guards: feature lags, signal shifts, and walk-forward windows are verified programmatically — a test fails if any training window sees data from a test timestamp.",
      ],
    },
    {
      title: "Baselines before architectural complexity",
      description:
        "A strong physics or statistical baseline tells you whether your deep model is actually earning its complexity.",
      practices: [
        "Every modelling project starts with a deterministic baseline (pvlib expected-power, PCR-style LP, quasi-1D Euler) — the learned model must materially outperform it on a held-out period, not just on a tuned validation split.",
        "Statistical baselines (persistence, seasonal naïve, linear models) are run alongside deep architectures so the gain from complexity is measured, not assumed.",
        "If a simpler model within 5 % of the complex one on the primary metric survives sensitivity checks, it ships first — complexity is added only when the evidence demands it.",
      ],
    },
    {
      title: "Numerical, physical, and software checks",
      description:
        "A model that passes a metric threshold but violates a conservation law or a software invariant is a bug, not a result.",
      practices: [
        "Physical invariants (mass/energy conservation, non-negative prices, monotonic supply curves) are encoded as assertions or tests — a run that violates one fails the gate.",
        "Software checks: type-checked data contracts, CI coverage gates, and deterministic seed management so experiments are reproducible and regressions are caught before merge.",
        "Multi-toolchain cross-validation: when a model exists in more than one simulation environment (Amesim, EcosimPro/PROOSIS, Modelon, in-house solver), assumptions and results are compared across toolchains to catch environment-specific artefacts.",
      ],
    },
    {
      title: "Reproducibility, tests, and explicit limits",
      description:
        "Every deliverable should state what it can and cannot do — not in a disclaimer buried at the bottom, but next to the result.",
      practices: [
        "Every project README includes an honest-scope table: what's built vs what's not built, and how I would address each gap in a production setting.",
        "CI/CD runs the full test suite on every push; coverage gates and lint rules are enforced automatically — not selectively enforced when convenient.",
        "Boundaries are stated where the result appears: non-production status, incomplete validation, research-grade implementation, and excluded claims are as visible as the successes.",
      ],
    },
  ],

  provenanceIds: ["EXP-CV-001", "PROFILE-PUBLIC-001", "PERSONAL-USER-001"],
};

// ── Evidence Wording ─────────────────────────────────────────────────────────
export interface EvidenceWordingEntry {
  label: string;
  kind: "public_repo" | "cv_sanitised" | "user_approved";
  description: string;
  provenanceIds: readonly string[];
}

export const evidenceWording: EvidenceWordingEntry[] = [
  {
    label: "Public repository",
    kind: "public_repo",
    description:
      "The repository is publicly visible on GitHub and linked directly. Its README, dashboard, and CI status badges are the evidence surface.",
    provenanceIds: ["EA-PUBLIC-001"],
  },
  {
    label: "Sanitised professional methodology",
    kind: "cv_sanitised",
    description:
      "The approach is described at the level of professional engineering methodology. The underlying source, facility topology, calibration values, operating conditions, and internal data remain private.",
    provenanceIds: ["AGTF-REPORT-001"],
  },
  {
    label: "Sanitised research methodology",
    kind: "cv_sanitised",
    description:
      "The pipeline, modelling choices, and validation structure are described. Raw plant data, asset identifiers, internal run IDs, and non-public source-code links are excluded.",
    provenanceIds: ["PV-REPORT-001"],
  },
  {
    label: "CV-level academic methodology",
    kind: "cv_sanitised",
    description:
      "Described at the depth of an approved academic CV. Numerical outcomes may appear inside the matching case study with source context, never in the hero.",
    provenanceIds: ["UNI-CV-001"],
  },
  {
    label: "Research description",
    kind: "user_approved",
    description:
      "Approved description of research-level methodology. No unpublished data, code, algorithm names, datasets, metrics, or collaborator material.",
    provenanceIds: ["PHD-CV-001", "PHD-USER-001"],
  },
];

// ── Footer ───────────────────────────────────────────────────────────────────
export interface FooterSourceEntry {
  label: string;
  description: string;
  provenanceIds: readonly string[];
}

export type FooterSource = {
  label: string;
  text: string;
  url: string;
  entries: readonly FooterSourceEntry[];
  provenanceIds: readonly string[];
};

export const footerSource: FooterSource = {
  label: "Source",
  text: "Built with Astro. Source available on GitHub.",
  url: "https://github.com/GerasimosG/gerasimosg.github.io",
  entries: [
    {
      label: "Astro",
      description: "Static site generation framework",
      provenanceIds: ["PROFILE-PUBLIC-001"],
    },
  ],
  provenanceIds: ["PROFILE-PUBLIC-001"],
};
