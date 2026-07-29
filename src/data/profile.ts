import type { ProvenanceId } from "./claims";

export type ProvenancedLink = {
  label: string;
  url: string;
  provenanceIds: readonly ProvenanceId[];
};

export type ProvenancedWording = {
  text: string;
  provenanceIds: readonly ProvenanceId[];
};

export const profile = {
  name: "Gerasimos Giachos",
  role: "Data Scientist & ML Engineer",
  headline: "Machine-learning systems for physical reality.",
  summary:
    "I build inspectable machine-learning and optimisation systems for energy, industry, and complex physical processes. My work combines physical modelling, time-aware validation, and production-minded software boundaries.",
  domains: ["Energy systems", "Industrial Digital Twins", "Thermo-fluids"],
  methods: [
    "Time-series forecasting",
    "Surrogate modelling",
    "Bayesian optimisation",
    "State estimation",
  ],
  coreStack: ["Python", "PyTorch", "Git", "Linux", "Docker"],
  capabilities: [
    {
      title: "Physical and statistical modelling",
      description:
        "Build deterministic physics baselines, statistical references, learned residuals, neural surrogates, and state estimators around the engineering question.",
    },
    {
      title: "Time-aware validation",
      description:
        "Use chronological partitions, leakage gaps, strict open-loop replay, backtesting, aligned masks, and physical invariants instead of relying on one aggregate score.",
    },
    {
      title: "Research software engineering",
      description:
        "Turn experiments into modular Python systems with tests, reproducible artefacts, command-line workflows, documentation, and explicit interfaces to solvers or simulators.",
    },
    {
      title: "Engineering decision support",
      description:
        "Connect forecasts, optimisation, and digital twins to dispatch studies, what-if analysis, drift handling, and maintenance triage while stating what the model cannot decide.",
    },
  ],
  about: [
    "My background starts in mechanical and aeronautical engineering, where models are expected to respect conservation laws, operating limits, and the cost of a wrong assumption. I carried that discipline into data science and machine learning for energy, turbomachinery, renewable forecasting, and complex physical processes.",
    "I work across the full technical path: inspect and prepare data, establish a physical or statistical reference, build the learned model, test it chronologically and numerically, and package the result so another engineer can reproduce and challenge it.",
  ],
  personalNote: {
    text:
      "Outside engineering, I love arthouse films and series and I support Olympiacos. I am also a former amateur footballer; years on the pitch took a real toll on my body.",
    provenanceIds: ["PERSONAL-USER-001"],
  },
  workingPrinciples: [
    {
      title: "Respect time",
      description:
        "Use chronological evaluation, leakage gaps, and backtesting rather than shuffled splits for time-dependent systems.",
      practices: [
        "Define the time split and fit preprocessing on training data before model comparison begins.",
        "Check strict open-loop behaviour and compare alternatives on the same timestamps and masks.",
      ],
    },
    {
      title: "Earn complexity",
      description:
        "Establish transparent physical and statistical baselines before introducing more complex model architectures.",
      practices: [
        "Keep the baseline visible so each added layer must close a specific, measured gap.",
        "Prefer the simplest model that meets the engineering need and survives held-out evaluation.",
      ],
    },
    {
      title: "Validate the whole system",
      description:
        "Combine numerical, physical, and software checks so a model is judged by more than one aggregate score.",
      practices: [
        "Test known optima, conservation behaviour, range limits, and failure paths alongside prediction quality.",
        "Re-run the complete pipeline from source data to generated artefact before treating a result as repeatable.",
      ],
    },
    {
      title: "State the boundary",
      description:
        "Make assumptions, limitations, reproducibility steps, tests, and delivery constraints explicit.",
      practices: [
        "Separate measured, derived, learned, online-updated, and operational quantities in the system design.",
        "Report incomplete validation, excluded operating conditions, and non-production status directly.",
      ],
    },
  ],
  provenanceIds: ["EXP-CV-001", "PERSONAL-USER-001", "PROFILE-PUBLIC-001"],
} as const;

export const contact = {
  introduction:
    "For professional conversations about industrial, energy, or physical-system machine learning, use the approved public channels below.",
  collaborationAreas: [
    {
      title: "Industrial ML and digital twins",
      description:
        "Physics-informed surrogates, lower-order models, state estimation, calibration, and monitoring for engineering systems.",
    },
    {
      title: "Energy forecasting and optimisation",
      description:
        "Chronological forecasting, electricity-market algorithms, storage and generation dispatch, and inspectable decision models.",
    },
    {
      title: "Research engineering and validation",
      description:
        "Reproducible experiments, baseline design, numerical checks, evaluation protocols, and software boundaries for physical-system ML.",
    },
  ],
  firstMessageNote:
    "A useful first message includes the physical or operational system, the decision the model should support, the available data or simulator, and the main validation or deployment constraint.",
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
      url: "https://gerasimosg.github.io/resume/",
      provenanceIds: ["PROFILE-PUBLIC-001"],
    },
  ],
  provenanceIds: ["PROFILE-PUBLIC-001", "EXP-CV-001"],
} as const satisfies {
  introduction: string;
  collaborationAreas: readonly { title: string; description: string }[];
  firstMessageNote: string;
  links: readonly ProvenancedLink[];
  provenanceIds: readonly ProvenanceId[];
};

export const evidenceWording = [
  {
    text: "Public repository",
    provenanceIds: ["EA-PUBLIC-001"],
  },
  {
    text: "Sanitised professional methodology",
    provenanceIds: ["AGTF-REPORT-001"],
  },
  {
    text: "Sanitised research methodology",
    provenanceIds: ["PV-REPORT-001"],
  },
  {
    text: "CV-level academic methodology",
    provenanceIds: ["UNI-CV-001"],
  },
  {
    text: "User-approved and CV-level research description",
    provenanceIds: ["PHD-CV-001", "PHD-USER-001"],
  },
] as const satisfies readonly ProvenancedWording[];

export const footerSource = {
  label: "Energy Algorithms source",
  url: "https://github.com/GerasimosG/energy-algorithms-portfolio",
  provenanceIds: ["EA-PUBLIC-001"],
} as const satisfies ProvenancedLink;
