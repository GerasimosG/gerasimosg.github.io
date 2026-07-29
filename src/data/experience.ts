import type { ProvenanceId } from "./claims";

export type ExperienceEntry = {
  organisation: string;
  role: string;
  period: string;
  summary: string;
  contribution: string;
  focusAreas: readonly string[];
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
    contribution:
      "I connect test and simulation data to models that engineers can calibrate, interrogate, and run across operating scenarios, while keeping numerical assumptions and delivery limits visible.",
    focusAreas: ["Digital twins", "Lower-order modelling", "Model calibration", "Optimisation"],
    highlights: [
      "Build and evaluate machine-learning digital-twin methods for turbomachinery and test-facility applications.",
      "Connect Amesim, EcosimPro, and PROOSIS simulations to Python workflows for test–simulation correlation and calibration.",
      "Develop a lower-order transient compressor model for component interaction, transient behaviour, and controls-oriented studies.",
      "Prepare engineering datasets through ingestion, cleaning, feature construction, and repeatable training workflows.",
      "Use design of experiments, sensitivity analysis, parameter estimation, Gaussian Processes, and Bayesian optimisation to study model behaviour and candidate designs.",
    ],
    provenanceIds: ["EXP-CV-001"],
  },
  {
    organisation: "National Technical University of Athens",
    role: "ML Researcher — Time-Series Forecasting (Part-time)",
    period: "2025 – Present",
    summary:
      "Forecasting pipelines for photovoltaic and wind-energy output using weather and exogenous signals.",
    contribution:
      "I develop photovoltaic and wind forecasting experiments from data-quality treatment and exogenous weather features through model comparison, chronological validation, and backtesting.",
    focusAreas: ["Renewable forecasting", "Time-series ML", "Data quality", "Backtesting"],
    highlights: [
      "Develop photovoltaic and wind forecasting experiments using weather observations, forecasts, and historical generation signals.",
      "Compare LSTM, sequence-to-sequence, temporal-convolutional, patch-based, autoencoder, and statistical reference models.",
      "Handle missing periods, gaps, scaling, normalization, and stationarity checks before model fitting.",
      "Use chronological cross-validation and backtesting rather than shuffled evaluation for time-dependent data.",
      "Keep statistical baselines visible so deep-learning results are judged against a transparent reference.",
    ],
    provenanceIds: ["EXP-CV-001"],
  },
  {
    organisation: "Cranfield University",
    role: "Research Intern — Rolls-Royce University Technology Centre",
    period: "March 2019 – June 2019",
    summary:
      "Aero-engine mission-analysis tooling and simulation workflow development for industry-linked research.",
    contribution:
      "I automated thermodynamic simulation workflows and used the resulting analysis path to compare UltraFan mission behaviour in an industry-linked university setting.",
    focusAreas: ["Aero-engine simulation", "Workflow automation", "Mission analysis"],
    highlights: [
      "Automated TurbomatchOpti simulation workflows for repeated engineering studies.",
      "Structured simulation inputs and outputs so mission cases could be run and compared consistently.",
      "Modelled UltraFan mission behaviour and reviewed differences across simulation outputs.",
      "Worked at the interface of propulsion physics, optimisation, and engineering software.",
    ],
    provenanceIds: ["EXP-CV-001", "UNI-CV-001"],
  },
] as const satisfies readonly ExperienceEntry[];
