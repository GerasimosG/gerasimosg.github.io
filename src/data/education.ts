import type { ProvenanceId } from "./claims";

export interface EducationEntry {
  period: string;
  programme: string;
  institution: string;
  detail: string;
  focusAreas: readonly string[];
  selectedWork: string;
  provenanceIds: readonly ProvenanceId[];
}

export const education: readonly EducationEntry[] = [
  {
    period: "2021 – 2023",
    programme: "PhD Studies in Engineering",
    institution: "Université libre de Bruxelles (ULB) & Vrije Universiteit Brussel (VUB), Belgium",
    detail:
      "Doctoral research on machine learning for turbulent reacting and plasma flows — dimensionality reduction, automated feature selection, regression, classification, deep learning, and physics-enhanced data-driven frameworks for 0D plasma flows. Extended into H₂/NG combustion screening with Cantera.",
    focusAreas: [
      "Dimensionality reduction & automated feature selection",
      "Regression, classification & deep learning",
      "Physics-enhanced data-driven modelling",
      "Combustion screening (H₂/NG blending, Cantera)",
      "High-dimensional flow-dataset analysis",
    ],
    selectedWork:
      ": developed an automated a priori feature-selection pipeline that identifies the most informative input variables for dimensionality reduction — avoiding the black-box compression of applying PCA or autoencoders to all available variables. Built physics-augmented data-driven frameworks for 0D plasma flows where conservation-law constraints act as regularisers. Extended the methods into practical H₂/NG combustion-screening workflows for feasibility and stability-limit assessment.",
    provenanceIds: ["PHD-CV-001", "PHD-USER-001"],
  },
  {
    period: "2019 – 2020",
    programme: "MSc in Thermal Power, Distinction (1:1)",
    institution: "Cranfield University, United Kingdom",
    detail:
      "Master's thesis at the Rolls-Royce University Technology Centre on surrogate modelling and Bayesian optimisation for turbomachinery. Supported by a tuition scholarship. Coursework in gas turbine performance, turbomachinery, combustion, and thermal-power systems.",
    focusAreas: [
      "Surrogate modelling (Gaussian Processes, neural networks)",
      "Bayesian optimisation for turbofan design",
      "Design of experiments & feature extraction",
      "Gas turbine & turbomachinery performance",
      "Combustion & thermal-power systems",
    ],
    selectedWork:
      ": built GP and neural-network surrogates and used Bayesian optimisation to identify turbofan design parameters yielding a 0.6 % flight-mission fuel-burn reduction. Accelerated the TurbomatchOpti aero-engine performance tool by approximately 60 %. Executed UltraFan mission simulations to within approximately 3 % error. Completed with Distinction (1:1) and a tuition scholarship.",
    provenanceIds: ["UNI-CV-001", "EXP-CV-001"],
  },
  {
    period: "2014 – 2019",
    programme: "Dipl.-Ing. Mechanical Engineering (2:1)",
    institution: "National Technical University of Athens (NTUA), Greece",
    detail:
      "Five-year integrated diploma in mechanical engineering with a focus on thermal and gas engines, turbomachinery, numerical methods, statistics, and scientific programming. Diploma thesis graded 10/10 on the optimisation of aircraft propulsion systems using Isight and EA.SY.",
    focusAreas: [
      "Thermal & gas engines, turbomachinery",
      "Numerical methods & scientific programming",
      "Multi-disciplinary design optimisation",
      "Aircraft propulsion-system analysis",
      "Statistics & experimental methods",
    ],
    selectedWork:
      ": diploma thesis (10/10) used Isight and EA.SY for multi-disciplinary optimisation of an aircraft propulsion system across mission constraints, achieving approximately 0.6 % fuel-burn reduction. Strong foundation in numerical methods, statistics, and scientific programming established across a rigorous five-year engineering curriculum.",
    provenanceIds: ["UNI-CV-001", "EXP-CV-001"],
  },
];
