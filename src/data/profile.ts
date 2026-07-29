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
  provenanceIds: ["EXP-CV-001", "PROFILE-PUBLIC-001"],
} as const;

export const contact = {
  introduction:
    "For professional conversations about industrial, energy, or physical-system machine learning, use the approved public channels below.",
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
  provenanceIds: ["PROFILE-PUBLIC-001"],
} as const satisfies {
  introduction: string;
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
