import type { ProvenanceId } from "./claims";

export interface ExperienceEntry {
  organisation: string;
  role: string;
  period: string;
  summary: string;
  contribution: string;
  focusAreas: readonly string[];
  highlights: readonly string[];
  provenanceIds: readonly ProvenanceId[];
}

export const experience: readonly ExperienceEntry[] = [
  {
    organisation: "Cenaero",
    role: "Research Engineer — Digital Twins & ML Tooling",
    period: "November 2023 – July 2026",
    summary:
      "Machine-learning-driven Digital Twins and physics-based modelling for turbomachinery and test facilities — spanning compressible-flow solvers, multi-toolchain integration, DOE/sensitivity, parameter estimation, and HPC validation campaigns.",
    contribution:
      "I connect test and simulation data to models that engineers can calibrate, interrogate, and run across operating scenarios. I model facility pipe systems, write compressible-flow solvers, integrate commercial simulation tools into Python ML workflows, build HPC validation campaigns, and cross-check results across toolchains — keeping numerical assumptions and delivery limits visible at every step.",
    focusAreas: [
      "Digital twins (hybrid physics + ML)",
      "Compressible-flow & 1D network modelling",
      "Multi-toolchain integration & cross-validation",
      "DOE, sensitivity & parameter estimation",
      "HPC workflow automation (SLURM)",
    ],
    highlights: [
      "Modelled and redrew an Altitude Ground Test Facility's pipe systems in FreeCAD and wrote a 1D HLLC compressible-flow solver in Python and C++ that couples pipe networks, valves (K-loss, orifice/Cv/Kv, actuator dynamics), and compressor maps into a single transient-capable simulation — validated against higher-fidelity CFD and reference data.",
      "Integrated Simcenter Amesim, EcosimPro/PROOSIS, and Modelon into Python ML workflows for Digital Twin development — running systematic DOE/sensitivity studies, parameter estimation, and test–simulation correlation across toolchains to catch environment-specific assumptions.",
      "Built SLURM-based HPC validation campaigns with job arrays, per-case logging, restart logic, and automatic comparison outputs — running 8 operating points × 3 mesh resolutions with convergence tracking and result-quality checks.",
      "Developed Gaussian Process and neural-network surrogate models for rapid design-space exploration, enabling Bayesian optimisation and what-if analysis at a fraction of full-simulation cost.",
      "Member of the time-series forecasting and reinforcement-learning sub-teams — researching and implementing state-of-the-art methods and sharing modelling and validation practice across the group.",
      "Completed Simcenter Amesim 1D System Simulation (one-week vendor course, 2023) and MathWorks Customizing Simscape Components (writing custom 1D physical components, 2024–2025).",
    ],
    provenanceIds: ["EXP-CV-001"],
  },
  {
    organisation: "National Technical University of Athens (NTUA)",
    role: "External Researcher — Forecasting & Digital Twins (Part-time)",
    period: "2025 – Present",
    summary:
      "Hybrid PV digital-twin development, time-series forecasting pipelines for renewable energy, and combustion-screening workflows — spanning physics baselines, neural state-space models, Extended Kalman Filters, and H₂/NG blending feasibility assessment.",
    contribution:
      "I built and validated a hybrid PV digital twin on two subsystems, designed the three-layer model architecture, owned data quality end to end, built forecasting extensions, ran the weather-input ablation study, and developed the maintenance-triage layer. I also built Python/Cantera combustion-screening workflows for hydrogen/natural-gas blending.",
    focusAreas: [
      "Hybrid physics + ML digital twins",
      "Time-series forecasting (PV / wind)",
      "State estimation (Extended Kalman Filter)",
      "Combustion screening (H₂ / NG blending)",
      "Data quality & chronological validation",
    ],
    highlights: [
      "Designed and validated a hybrid PV digital twin — pvlib physics baseline + neural state-space residual model + 5-state Joseph-form Extended Kalman Filter — achieving R² = 0.98 on live 2025 operational data, with RMSE 54 % below the physics-only baseline.",
      "Engineered PV and wind forecasting pipelines with XGBoost and Variational Mode Decomposition, Bayesian hyperparameter optimisation, and calibrated prediction intervals — benchmarked against LSTM, TCN, Seq2Seq, and Transformer architectures with strictly causal cross-validation.",
      "Implemented rain-triggered state resets, drift and staleness gates, and a maintenance-triage layer that converts persistent underperformance and latent-state trajectories into ranked, auditable inspection candidates.",
      "Replicated the hybrid-twin framework on a second PV subsystem with different tilt, DC capacity, and instrumentation — confirming the architecture transfers across assets with a gain above 50 W.",
      "Built Python/Cantera combustion-screening workflows for H₂/NG blending feasibility assessment — including stability and safety screening, non-ideal corrections, and operating-envelope evaluation.",
    ],
    provenanceIds: ["EXP-CV-001", "PV-REPORT-001"],
  },
  {
    organisation: "Cranfield University — Rolls-Royce UTC",
    role: "Research Intern — Aero-Engine Performance",
    period: "March 2019 – June 2019",
    summary:
      "Aero-engine performance tooling, surrogate modelling, and mission analysis at the Rolls-Royce University Technology Centre — spanning TurbomatchOpti workflow acceleration, UltraFan simulations, and Bayesian optimisation of turbofan design parameters.",
    contribution:
      "I accelerated the TurbomatchOpti simulation workflow, executed UltraFan mission simulations, and built Gaussian Process and neural-network surrogates driving Bayesian optimisation — delivering measurable improvements in tooling speed, simulation accuracy, and design-space exploration.",
    focusAreas: [
      "Aero-engine performance simulation",
      "Surrogate modelling (GP, neural networks)",
      "Bayesian optimisation",
      "Workflow automation",
    ],
    highlights: [
      "Accelerated the TurbomatchOpti simulation workflow by approximately 60 % through algorithmic enhancement and automation — restructuring the evaluation pipeline to remove redundant recomputation and parallelise independent cases.",
      "Executed high-fidelity UltraFan mission simulations with approximately 3 % error against reference data, supporting industry-linked aero-engine performance projects.",
      "Built Gaussian Process and neural-network surrogates and used Bayesian optimisation to identify turbofan design parameters yielding a 0.6 % flight-mission fuel-burn reduction.",
    ],
    provenanceIds: ["EXP-CV-001", "UNI-CV-001"],
  },
];
