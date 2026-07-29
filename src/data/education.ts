import type { ProvenanceId } from "./claims";

export type EducationEntry = {
  institution: string;
  programme: string;
  period: string;
  detail: string;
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
    provenanceIds: ["PHD-CV-001"],
  },
  {
    institution: "Cranfield University",
    programme: "MSc in Thermal Power",
    period: "2019 – 2020",
    detail:
      "Thesis with the Rolls-Royce University Technology Centre on neural-network and Gaussian-Process surrogate modelling, Bayesian optimisation, and feature extraction.",
    provenanceIds: ["UNI-CV-001"],
  },
  {
    institution: "National Technical University of Athens",
    programme: "Dipl.-Ing. Mechanical Engineering",
    period: "2014 – 2019",
    detail:
      "Diploma thesis on aircraft-propulsion-system optimisation using Isight and EA.SY.",
    provenanceIds: ["UNI-CV-001"],
  },
] as const satisfies readonly EducationEntry[];
