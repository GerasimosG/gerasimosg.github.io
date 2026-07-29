import type { ProvenanceId } from "./claims";

export type EducationEntry = {
  institution: string;
  programme: string;
  period: string;
  detail: string;
  focusAreas: readonly string[];
  selectedWork: string;
  provenanceIds: readonly ProvenanceId[];
};

export const education = [
  {
    institution:
      "Université libre de Bruxelles & Vrije Universiteit Brussel",
    programme:
      "PhD Studies in Engineering — Machine Learning for Turbulent Reacting Flows",
    period: "2021 – 2023",
    detail:
      "Research on dimensionality reduction, regression, classification, and deep learning for complex physical systems.",
    focusAreas: [
      "Turbulent reacting flows",
      "Dimensionality reduction",
      "Supervised learning",
      "Deep learning",
    ],
    selectedWork:
      "Investigated compact representations of strongly coupled physical-system data and developed a technique to select informative features automatically before regression and classification studies.",
    provenanceIds: ["PHD-CV-001", "PHD-USER-001"],
  },
  {
    institution: "Cranfield University",
    programme: "MSc in Thermal Power",
    period: "2019 – 2020",
    detail:
      "Thesis with the Rolls-Royce University Technology Centre on neural-network and Gaussian-Process surrogate modelling, Bayesian optimisation, and feature extraction.",
    focusAreas: [
      "Thermal power systems",
      "Aero-engine performance",
      "Surrogate modelling",
      "Bayesian optimisation",
    ],
    selectedWork:
      "Built and compared neural-network and Gaussian-Process surrogate workflows for aero-engine design-space exploration, with feature extraction and Bayesian optimisation around the simulation model.",
    provenanceIds: ["UNI-CV-001"],
  },
  {
    institution: "National Technical University of Athens",
    programme: "Dipl.-Ing. Mechanical Engineering",
    period: "2014 – 2019",
    detail:
      "Diploma thesis on aircraft-propulsion-system optimisation using Isight and EA.SY.",
    focusAreas: [
      "Thermofluids",
      "Aircraft propulsion",
      "Multidisciplinary optimisation",
      "Engineering simulation",
    ],
    selectedWork:
      "Optimised an aircraft propulsion system through an Isight-driven multidisciplinary workflow coupled to the EA.SY performance model.",
    provenanceIds: ["UNI-CV-001"],
  },
] as const satisfies readonly EducationEntry[];
