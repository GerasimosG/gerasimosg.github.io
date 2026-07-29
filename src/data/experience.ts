import type { ProvenanceId } from "./claims";

export type ExperienceEntry = {
  organisation: string;
  role: string;
  period: string;
  summary: string;
  highlights: readonly string[];
  provenanceIds: readonly ProvenanceId[];
};

export const experience = [
  {
    organisation: "Cenaero",
    role: "Data Scientist & ML Engineer",
    period: "September 2023 – Present",
    summary:
      "Machine-learning-driven Digital Twins and control-oriented modelling for turbomachinery and test facilities.",
    highlights: [
      "Integrate physics-based simulation with data-driven surrogate models for rapid what-if analysis.",
      "Build Python data and modelling workflows for sensor preparation, feature engineering, training, parameter estimation, and calibration.",
      "Use design of experiments, sensitivity analysis, Bayesian optimisation, and Gaussian-Process surrogates to reduce repeated simulation cost.",
    ],
    provenanceIds: ["EXP-CV-001"],
  },
  {
    organisation: "National Technical University of Athens",
    role: "ML Researcher — Time-Series Forecasting (Part-time)",
    period: "2025 – Present",
    summary:
      "Forecasting pipelines for photovoltaic and wind-energy output using weather and exogenous signals.",
    highlights: [
      "Compare deep-learning architectures with statistical baselines.",
      "Use time-aware cross-validation, backtesting, data-quality checks, gap treatment, and stationarity analysis.",
    ],
    provenanceIds: ["EXP-CV-001"],
  },
  {
    organisation: "Cranfield University",
    role: "Research Intern — Rolls-Royce University Technology Centre",
    period: "March 2019 – June 2019",
    summary:
      "Aero-engine mission-analysis tooling and simulation workflow development for industry-linked research.",
    highlights: [
      "Improved TurbomatchOpti workflow automation.",
      "Executed and compared UltraFan mission simulations.",
    ],
    provenanceIds: ["EXP-CV-001", "UNI-CV-001"],
  },
] as const satisfies readonly ExperienceEntry[];
