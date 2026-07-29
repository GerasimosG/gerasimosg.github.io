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
        "End-to-end modelling pipelines where physics baselines, learned residual dynamics, time-aware validation, and operational hand-off are first-class concerns — not an afterthought bolted onto a notebook.",
    },
    {
      title: "Digital-twin architecture",
      description:
        "Hybrid twins that separate measured inputs, deterministic physics, offline-learned dynamics, online-updated states, and auditable maintenance outputs. I design these so each layer can be tested independently.",
    },
    {
      title: "Optimisation tooling",
      description:
        "LP/MIP models with solver-agnostic cores, unit commitment, market clearing, storage dispatch, and backtesting engines — built so domain logic stays clean and the solver can be swapped by configuration.",
    },
    {
      title: "Agentic engineering workflows",
      description:
        "I use repository-aware coding agents, test-driven development, CI/CD pipelines, and automated verification gates as force multipliers — treating them as tools to be directed, configured, and validated, not as black-box oracles.",
    },
  ],
  introduction:
    "I look for problems where the physics matters and the result needs to hold up beyond a notebook. My strongest contributions come from connecting measured data, validated models, software boundaries, and rigorous testing into something an engineer can actually use.",
  firstMessageNote:
    ": tell me about a physical system you need to model, a dataset you need to make sense of, or an optimisation problem where the constraints are real. I'll ask about the physics, the data boundaries, and what \"good enough\" actually looks like before suggesting any approach.",
  provenanceIds: ["PROFILE-PUBLIC-001", "EXP-CV-001"],
};

// ── Profile ──────────────────────────────────────────────────────────────────
export interface WorkingPrinciple {
  title: string;
  description: string;
  practices: readonly string[];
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
    "I build end-to-end pipelines where the physics baseline, learned model, validation protocol, and operational boundary are equally first-class — spanning energy-market optimisation, digital twins for turbomachinery and PV, compressible-flow modelling, and time-series forecasting.",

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

  about: [
    "I move between first-principles simulation (CFD, 1D thermo-fluid networks, combustion kinetics) and data-driven modelling (forecasting, Gaussian Processes, Bayesian optimisation, deep learning) and choose whichever one actually fits the problem. My training sits across three fields — mechanical engineering, thermal power, and machine learning — with doctoral research on data-driven modelling of complex reacting flows.",
    "What I care about is whether the result holds up against measurement. A PV digital twin running at R² = 0.98 on live data. A surrogate-and-optimisation study that cut a fuel-burn metric by 0.6 %. An aero-engine performance tool I made about 60 % faster. A market-clearing library with 642 tests and a 95 % coverage gate. I test as I go, keep everything in Git, and write things down so the next person is not stuck.",
  ],

  personalNote: {
    text: "Beyond the work: I love arthouse films and series, support Olympiacos, and spent years as an amateur footballer — the kind of years that leave a real physical toll. I also build my own training-science tools (hybrid ODE and neural models for heart rate and pacing) and wrote a personal Android training app in Kotlin and Jetpack Compose.",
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
