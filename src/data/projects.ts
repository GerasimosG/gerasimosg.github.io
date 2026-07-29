import type { EvidenceLink, ProvenanceId, PublicationLevel } from "./claims";

// ── Shared types ─────────────────────────────────────────────────────────────
export interface MethodBlock {
  heading: string;
  body: string;
  provenanceIds: readonly ProvenanceId[];
}

export interface EngineeringDecision {
  heading: string;
  body: string;
  provenanceIds: readonly ProvenanceId[];
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  contribution: string;
  systemFlow: readonly string[];
  methodology: readonly MethodBlock[];
  engineeringDecisions: readonly EngineeringDecision[];
  validation: string;
  result: string;
  boundary: string;
  evidence: readonly EvidenceLink[];
  provenanceIds: readonly ProvenanceId[];
  publicationLevel: PublicationLevel;
}

// ── Projects ─────────────────────────────────────────────────────────────────
export const projects: readonly Project[] = [
  // ── 1. Energy Algorithms ────────────────────────────────────────────────
  {
    slug: "energy-algorithms",
    title: "Energy Algorithms",
    summary:
      "An inspectable, solver-agnostic optimisation library for European power markets — market clearing, unit commitment, BESS dispatch, and backtesting — with a live data pipeline, an interactive dashboard, 642 tests, and a 95 % coverage gate.",
    problem:
      "European electricity markets run on well-documented but complex mechanisms — social-welfare clearing, flow-based market coupling, ancillary-services bidding, unit commitment, and backtesting. Implementing these as disconnected notebooks hides architectural decisions, makes validation fragile, and prevents anyone from inspecting whether the logic actually matches the published market rules.",
    contribution:
      "I designed and built the entire library: the hexagonal architecture, the SolverPort abstraction, every domain module, the ENTSO-E data pipeline, the ML experiment tracker, the 7-metric backtesting engine, the interactive dashboard, the benchmark comparisons, and the CI/CD pipeline with coverage gates. All 642 tests pass on 3 Python versions.",

    systemFlow: [
      "Live market data (ENTSO-E) is fetched, cached with TTL, and fed into domain models as structured inputs — the data layer auto-disables under test so CI runs are fully deterministic.",
      "Each optimisation problem (PCR clearing, FBMC coupling, BESS dispatch, unit commitment) is expressed as a PuLP LP/MIP and routed through the SolverPort — swap CBC, HiGHS, or Gurobi by configuration without touching domain logic.",
      "Market outcomes, dispatch schedules, and risk metrics flow into a 7-metric backtesting engine (Sharpe, Sortino, VaR95/99, Calmar, Kelly, MaxDD, CVaR) with anti-look-ahead signal-shift guards and walk-forward evaluation.",
    ],

    methodology: [
      {
        heading: "Social-welfare market clearing (PCR/Euphemia-style)",
        body: "LP-based welfare maximisation with binary block orders, marginal price formation, and surplus computation — modelled after the PCR/Euphemia public description. The formulation separates order-book construction from the clearing LP so different market designs can reuse the same solver path.",
        provenanceIds: ["EA-PUBLIC-001"],
      },
      {
        heading: "Flow-based market coupling & multi-zone ATC",
        body: "Simplified FBMC with PTDF matrix and RAM constraints across CWE zones (BE/FR/DE/NL), plus a multi-zone ATC coupling module. Shared coupling utilities (PTDF construction, LODF computation) are factored into a single module reused by four coupling variants.",
        provenanceIds: ["EA-PUBLIC-001"],
      },
      {
        heading: "BESS dispatch, ancillary services & unit commitment",
        body: "Joint FCR + aFRR bidding for battery storage, energy arbitrage with hour-of-day optimisation, and MIP unit commitment with minimum up/down times, ramping constraints, and reserve margins. The storage module captures the revenue-stacking logic explicitly — separating energy, FCR, and aFRR revenue streams.",
        provenanceIds: ["EA-PUBLIC-001"],
      },
      {
        heading: "Hexagonal architecture with solver-agnostic core",
        body: "All 11 domain solve sites route through a single solve_model() → SolverPort contract. The domain builds PuLP models (the modelling DSL); the adapter translates to the selected solver backend. No domain file imports a solver directly — swapping CBC for HiGHS or Gurobi is a one-line configuration change.",
        provenanceIds: ["EA-PUBLIC-001"],
      },
      {
        heading: "Backtesting, signals & experiment tracking",
        body: "A 7-metric backtesting engine with walk-forward windows and signal-shift anti-look-ahead guards. Three signal strategies (hour-of-day, solar duck, calendar spread) demonstrate the framework. An SQLite-backed ML experiment tracker records signal research runs with CLI query/compare/export commands.",
        provenanceIds: ["EA-PUBLIC-001"],
      },
      {
        heading: "CI/CD, testing & benchmarking",
        body: "642 tests across 3 Python versions (3.11/3.12/3.13) with a 90 % CI coverage gate (actual: 95 %). Benchmarked against PyPSA, POMATO, and energy-py-linear with 4 comparison plots and a dedicated benchmark report. Every figure — price profiles, daily trends, hour-of-day PnL, CO₂ impact — reproduces from a fresh clone.",
        provenanceIds: ["EA-PUBLIC-001"],
      },
    ],

    engineeringDecisions: [
      {
        heading: "SolverPort abstraction — swap solvers without touching domain logic",
        body: "Rather than hardcoding CBC or Gurobi imports inside optimisation modules, every solve site calls solve_model() through a SolverPort adapter. This means the solver backend is a deployment concern, not a domain concern — critical for a portfolio that needs to demonstrate the architecture, not just the solver output.",
        provenanceIds: ["EA-PUBLIC-001"],
      },
      {
        heading: "Domain/I/O separation with hexagonal ports and adapters",
        body: "Market-clearing models live in domain/ and know nothing about disk I/O, HTTP clients, or solver binaries. ENTSO-E data fetching, SQLite storage, and solver dispatch live in adapters/. This keeps domain code testable in isolation and makes it obvious when a module is reaching outside its boundary.",
        provenanceIds: ["EA-PUBLIC-001"],
      },
      {
        heading: "Anti-look-ahead signal-shift guards in backtesting",
        body: "Every trading signal is validated with a signal-shift test: if shifting the signal forward by one step changes the strategy PnL materially, the signal is leaking future information. This catches the most common backtesting overfitting error — signals that look predictive but are really just correlated with the next timestamp.",
        provenanceIds: ["EA-PUBLIC-001"],
      },
    ],

    validation:
      "642 unit and integration tests with a 95 % coverage gate enforced in CI across 3 Python versions. Known-optimal fixtures verify that each LP/MIP recovers the correct dispatch or clearing outcome. Physical invariants (non-negative prices, monotonic supply curves, conservation of cleared volume) are encoded as assertions. The backtesting engine uses walk-forward windows and signal-shift anti-look-ahead guards. Benchmark comparisons against PyPSA, POMATO, and energy-py-linear validate behaviour against established tools.",

    result:
      "A production-grade optimisation library that spans market clearing, coupling, storage dispatch, ancillary services, unit commitment, live data, backtesting, and experiment tracking — with the architecture, test coverage, and CI discipline to serve as both a portfolio centrepiece and a foundation for extension into production monitoring, stochastic scenarios, or shadow-mode live execution.",

    boundary:
      "This is a personal portfolio library, not a live trading system. Real-time telemetry, production monitoring dashboards (Prometheus/Grafana), stochastic wind/solar scenarios, mFRR bidding, and Gurobi/CPLEX presolve tuning are not implemented — each has a documented path in the honest-scope table. The repository is publicly visible; a separate private optimisation repository exists but is excluded from all public links and claims.",

    evidence: [
      {
        label: "Public GitHub repository",
        description:
          "Full source, 642 tests, 95 % coverage, 3 Python versions in CI, interactive Plotly dashboard, benchmark report vs PyPSA/POMATO, and reproducible figures.",
        url: "https://github.com/GerasimosG/energy-algorithms-portfolio",
        provenanceIds: ["EA-PUBLIC-001"],
      },
    ],

    provenanceIds: ["EA-PUBLIC-001"],
    publicationLevel: "public",
  },

  // ── 2. AGTF Low-Order Flow Models ───────────────────────────────────────
  {
    slug: "agtf-low-order-flow-models",
    title: "AGTF Low-Order Flow Models: CFD1D + CFD0D",
    summary:
      "A multi-fidelity compressible-flow modelling hierarchy for an Altitude Ground Test Facility — from a distributed HLLC finite-volume solver through calibrated pressure-loss sweeps — built in Python and C++, validated against higher-fidelity CFD, and cross-checked across Amesim, EcosimPro/PROOSIS, and Modelon.",
    problem:
      "Full three-dimensional CFD of a compressor test facility is too expensive for repeated facility studies, controls work, and operating-point sweeps — a single run can take hours to days. A lumped pressure-loss model hides compressible-flow behaviour that matters for transient operation and component interaction. The facility needs a hierarchy: a fast 0D model for system-level sweeps and a distributed 1D model that captures waves, Mach-number variation, and spatial pressure redistribution at a fraction of the 3D cost.",
    contribution:
      "I modelled and redrew the facility's pipe systems in FreeCAD, ran supporting CFD, and wrote a 1D HLLC compressible-flow solver in Python and C++ that couples pipe networks, valves, compressor maps, and bypass links into a single transient-capable simulation. I built the calibration workflow, the SLURM-based HPC validation campaign, the grid-independence study harness, and the cross-toolchain comparison pipeline against Amesim, EcosimPro/PROOSIS, and Modelon.",

    systemFlow: [
      "Facility geometry is modelled in FreeCAD and meshed into area profiles — the solver auto-generates cell distributions with local refinement zones and quality checks (max adjacent cell-size ratio guards).",
      "The finite-volume solver advances the quasi-1D Euler equations with HLLC Riemann fluxes, TVD slope limiters, explicit RK4 integration, geometry source terms, and distributed loss models — capturing area-driven acceleration, wave motion, and irreversible total-pressure loss in one consistent framework.",
      "Calibrated loss laws from the 1D solver feed the CFD0D pressure-loss sweeps, while selected 1D–3D station comparisons provide the higher-fidelity evidence layer — creating a multi-fidelity hierarchy where each level validates the one below.",
    ],

    methodology: [
      {
        heading: "Quasi-1D HLLC compressible-flow solver (Python + C++)",
        body: "Finite-volume formulation of the quasi-one-dimensional Euler equations with area-weighted conservative variables. HLLC Riemann fluxes resolve the left, contact, and right wave structure with reconstructed face states. TVD slope limiters (van Leer, minmod) control oscillations. Explicit RK4 time integration with CFL-based step sizing. Geometry coupling maps facility sections, including auto meshing with local refinement zones and mesh-quality guards. The core numerics are in C++ (pybind11 extensions) with Python orchestration for configuration, I/O, and post-processing.",
        provenanceIds: ["AGTF-REPORT-001", "EXP-CV-001"],
      },
      {
        heading: "Component coupling: valves, compressors & bypass links",
        body: "Valve models with K-loss, orifice/Cv/Kv options, opening schedules, and actuator dynamics (first-order lag). Map-based compressor coupling with corrected speed/flow, pressure ratio, efficiency, bleeds, surge/choke diagnostics, and operating-point plotting. Bypass valves connecting two branches or pipe ends. Plenum delay modelling for volume-dominated sections. These components enable transient control studies that a pure duct-flow solver cannot address.",
        provenanceIds: ["AGTF-REPORT-001", "EXP-CV-001"],
      },
      {
        heading: "Multi-toolchain cross-validation",
        body: "Models are cross-checked across Simcenter Amesim, EcosimPro/PROOSIS, and Modelon to catch environment-specific assumptions. This is not a one-off comparison — it is a systematic DOE/sensitivity workflow where the same physical configuration is built in multiple tools and the responses are compared before any single toolchain result is trusted for engineering decisions.",
        provenanceIds: ["AGTF-REPORT-001", "EXP-CV-001"],
      },
      {
        heading: "HPC validation campaigns (SLURM job arrays)",
        body: "An 8-operating-point × 3-mesh-resolution steady validation campaign runs as SLURM job arrays on the Lucia CPU cluster, with per-case logs, status JSON, and automatic MAVG/AAVG comparison outputs. Grid-independence studies sweep a case over several mesh sizes and auto-export convergence reports. Continuation save/restart with optional mesh interpolation enables long transient-to-steady calculations.",
        provenanceIds: ["AGTF-REPORT-001", "EXP-CV-001"],
      },
      {
        heading: "CFD0D: fast pressure-loss sweeps",
        body: "Once calibrated loss laws are available from the 1D–3D comparison pipeline, CFD0D provides rapid operating-point and pressure-loss accounting sweeps for facility-level what-if studies — trading distributed flow detail for speed when the engineering question is about system-level behaviour rather than wave propagation.",
        provenanceIds: ["AGTF-REPORT-001", "EXP-CV-001"],
      },
    ],

    engineeringDecisions: [
      {
        heading: "HLLC Riemann solver over central differencing — physical wave structure",
        body: "Central schemes smear discontinuities and can produce unphysical states in compressible flow. The HLLC flux resolves the left, contact, and right wave structure explicitly, giving physically meaningful shock and expansion behaviour. This matters for a facility where transient operation and wave propagation are part of the engineering question, not numerical noise to be filtered out.",
        provenanceIds: ["AGTF-REPORT-001"],
      },
      {
        heading: "Geometry coupling with local refinement — accuracy where it matters",
        body: "Rather than uniform meshing, refine_zones densify cells in high-gradient regions (contractions, bends, valves) while preserving total cell count. Cell-size ratio guards prevent artificially tiny cells that throttle the time step. This is a practical engineering trade-off: put resolution where the physics demands it without exploding run time.",
        provenanceIds: ["AGTF-REPORT-001"],
      },
      {
        heading: "Cross-toolchain DOE before trusting any single result",
        body: "Building the same configuration in Amesim, EcosimPro/PROOSIS, and the in-house solver surfaces toolchain-specific assumptions — different valve models, different loss formulations, different numerical approaches. Running a DOE across all three before drawing conclusions prevents toolchain artefacts from being mistaken for physical behaviour.",
        provenanceIds: ["AGTF-REPORT-001", "EXP-CV-001"],
      },
    ],

    validation:
      "Documented CFD1D evidence includes: Sod shock-tube behaviour, Fanno and Rayleigh flow behaviour, a grid-independence artefact, and selected 1D–3D station comparisons at the D-to-E0 facility section (35 kg/s probe-to-MAVG comparison). An 8-operating-point × 3-mesh-resolution steady validation campaign runs on HPC with automatic comparison outputs. Models are cross-checked against Amesim, EcosimPro/PROOSIS, and Modelon. Broader all-case validation remains incomplete, and the CFD1D implementation is research-grade — selected boundary-condition combinations still require manual tuning.",

    result:
      "A multi-fidelity compressible-flow modelling hierarchy for a working test facility: CFD0D for rapid system-level pressure-loss sweeps, CFD1D for distributed Mach-number, wave, and transient behaviour, and selected 3D station comparisons as the higher-fidelity evidence layer. The solver couples pipes, valves, compressor maps, and bypass links; the HPC campaign automates validation at scale; and the cross-toolchain comparison workflow catches environment-specific assumptions before they become engineering conclusions.",

    boundary:
      "This is a research-grade implementation, not production-ready simulation software. Broader all-case validation is incomplete. Selected boundary-condition combinations still crash, stall, or fail to converge without manual tuning. Near-closed valve behaviour is numerically stiff and needs robustness work. Compressor-network coupling is available in the code base but not yet validated at the level of the duct-section comparisons. Facility topology, operating conditions, calibration values, client data, and proprietary component laws are excluded from all public content.",

    evidence: [
      {
        label: "Sanitised professional methodology",
        description:
          "High-level professional methodology covering the HLLC solver, multi-fidelity hierarchy, component coupling, HPC validation campaign, grid-independence studies, and cross-toolchain comparison workflow. Reference: opaque provenance ID AGTF-REPORT-001.",
        provenanceIds: ["AGTF-REPORT-001"],
      },
    ],

    provenanceIds: ["AGTF-REPORT-001", "EXP-CV-001"],
    publicationLevel: "cv-sanitised",
  },

  // ── 3. Hybrid PV Digital Twin ───────────────────────────────────────────
  {
    slug: "hybrid-pv-digital-twin",
    title: "Hybrid PV Digital Twin",
    summary:
      "A physics-anchored operational twin that joins pvlib expected-power modelling, a neural state-space residual model, a Joseph-form Extended Kalman Filter for online state adaptation, XGBoost/VMD forecasting, and auditable maintenance triage — validated on live operational data with R² = 0.98 and an RMSE 54 % below the physics-only baseline.",
    problem:
      "A deterministic PV model is interpretable but misses site-specific drift, soiling, and degradation. A pure sequence model can improve point predictions but is harder to trust for operations — when it's wrong, there is no causal explanation. Operations teams need more than a forecast: they need to know whether underperformance is recoverable (soiling), requires maintenance (a fault), or is gradual (degradation), and they need that assessment from the sensors already on site, not from a physical inspection.",
    contribution:
      "I built and validated the full hybrid pipeline on two PV subsystems with different tilt, DC capacity, and instrumentation. I designed the three-layer model (physics baseline → neural state-space residual → Joseph-form EKF), owned data quality end to end, implemented the rain-triggered reset and drift/staleness gates, built the XGBoost/VMD forecasting extension, ran the weather-input ablation study, replicated the framework on a second asset, and built the maintenance-triage layer that converts raw predictions into ranked, auditable inspection candidates.",

    systemFlow: [
      "Measured power, irradiance, temperature, and weather forecasts are aligned with provenance-aware preprocessing — gap-filling, anomaly suppression, and strict chronological leakage barriers (no future data in any training feature).",
      "A pvlib deterministic expected-power baseline computes what the plant should produce given solar geometry, irradiance, temperature, DC ratings, and inverter physics — a non-trivial physics baseline that any learned model must materially beat.",
      "A neural state-space model learns structured residual dynamics from the physics-model error. A Joseph-form Extended Kalman Filter updates 5 slow corrective states online using only past data — adapting to drift and soiling without scheduled retraining.",
      "XGBoost and Variational Mode Decomposition extend the framework to forecasting with calibrated prediction intervals. A maintenance-triage layer converts persistent underperformance, latent-state trajectories, and rain-response evidence into ranked, auditable inspection candidates.",
    ],

    methodology: [
      {
        heading: "Three-layer hybrid architecture",
        body: "Layer 1 — Physics baseline: pvlib expected-power model with solar geometry, irradiance, temperature, DC ratings, and inverter physics. Layer 2 — Learned residual: a neural state-space model trained on the physics-model error with chronological splits and leakage gaps. Layer 3 — Online adaptation: a 5-state Joseph-form Extended Kalman Filter that updates corrective states online using only past data, with drift and staleness gates controlling when adaptation is permitted.",
        provenanceIds: ["PV-REPORT-001", "EXP-CV-001"],
      },
      {
        heading: "Online state adaptation with drift and staleness gates",
        body: "The EKF updates slow corrective states (soiling proxy, degradation trend, sensor bias) online. A drift gate triggers re-evaluation when recent online metrics degrade beyond a threshold. A staleness gate periodically validates whether the current model should be refreshed. Crucially, the EKF uses only past data — no future information leaks into the online state. The Joseph-form covariance update guarantees numerical stability of the covariance matrix.",
        provenanceIds: ["PV-REPORT-001", "EXP-CV-001"],
      },
      {
        heading: "Chronological evaluation with leakage barriers",
        body: "Train/validation/held-out test splits are strictly chronological with explicit gap periods. Frozen-replay controls measure the trained backbone without online updates. Common-mask policy comparisons force automatic and scheduled policies onto the same raw-data timestamp set for fair comparison. Weather-input ablation (observed, +1d, +3d, +7d forecasts) quantifies sensitivity to forecast error. A second-asset replication confirms the framework transfers to a different PV subsystem.",
        provenanceIds: ["PV-REPORT-001", "EXP-CV-001"],
      },
      {
        heading: "Forecasting extension: XGBoost + Variational Mode Decomposition",
        body: "Beyond the core twin, PV and wind forecasting pipelines use XGBoost and Variational Mode Decomposition with Bayesian hyperparameter optimisation. Calibrated prediction intervals and probabilistic day-ahead forecasts provide uncertainty quantification alongside point predictions.",
        provenanceIds: ["PV-REPORT-001", "EXP-CV-001"],
      },
      {
        heading: "Maintenance-triage layer",
        body: "Persistent underperformance, latent-state trajectories, rain-response evidence, and ranked time windows are converted into auditable maintenance candidates. This is a decision-support layer, not a direct sensor: it flags windows where an inspection is likely to find recoverable underperformance, but it does not claim to measure soiling mass or guarantee a cleaning ROI.",
        provenanceIds: ["PV-REPORT-001", "EXP-CV-001"],
      },
    ],

    engineeringDecisions: [
      {
        heading: "Physics baseline first — the learned model must earn its complexity",
        body: "A pvlib expected-power model is not trivial — it captures solar geometry, irradiance-to-power conversion, temperature effects, DC derating, and inverter efficiency. By requiring the NSSM to materially outperform this baseline on a held-out period (not just a tuned validation split), we avoid the common trap of deploying a complex model that is barely better than a physical equation.",
        provenanceIds: ["PV-REPORT-001"],
      },
      {
        heading: "Joseph-form EKF for guaranteed covariance stability",
        body: "Standard EKF implementations can produce non-positive-definite covariance matrices due to numerical rounding — silently corrupting the state estimates. The Joseph-form update symmetrises the covariance update, guaranteeing positive-definiteness at the cost of a single extra matrix multiplication. For a 5-state filter running on thousands of timestamps, this is essentially free insurance.",
        provenanceIds: ["PV-REPORT-001"],
      },
      {
        heading: "Rain-triggered reset — a physical event gates the state machine",
        body: "Rain cleans panels. Rather than letting the EKF slowly adapt the soiling state after rain (lagging the physical reality by days), a rain detector resets the soiling proxy state. This is a simple physical prior that dramatically improves online behaviour after weather events — and it costs nothing to implement if you already have weather data.",
        provenanceIds: ["PV-REPORT-001", "EXP-CV-001"],
      },
    ],

    validation:
      "Offline: chronological train/validation/held-out-2024 test splits with explicit leakage gaps; physics-only baseline, frozen-replay NSSM, and EKF-layer comparisons; R² = 0.98 on validation, R² = 0.96 on the held-out year. Online: common-mask policy comparison over 11,000+ timestamps — the automatic drift/staleness policy outperforms scheduled retraining by 3.8 W RMSE (NSSM). Weather-input ablation: observed, +1d, +3d, and +7d forecast-weather runs quantify deployment sensitivity. Second-asset replication confirms the framework transfers. Maintenance-triage audits use PR proxy, soiling proxy, rain-response checks, and ranked inspection windows — validated against the available evidence, not against labelled maintenance records (which do not exist for this site).",

    result:
      "A physics-anchored operational twin that joins forecasting, causal state estimation, drift handling, and auditable maintenance triage in one reproducible workflow. On live 2025 operational data the hybrid model achieves R² = 0.98, with RMSE 54 % below the physics-only baseline. The online EKF policy beats scheduled retraining by 3.8 W RMSE over more than 11,000 timestamps. The framework transfers to a second PV subsystem with a gain above 50 W.",

    boundary:
      "The maintenance-triage layer is a decision-support tool, not a validated fault classifier or direct soiling sensor — no labelled maintenance or cleaning records exist for this site. The second-asset replication is a transfer demonstration, not a multi-site production deployment. Weather-input ablation is a sensitivity study, not a complete forecast-error attribution. Raw plant data, asset identifiers, internal run IDs, and non-public source-code links are excluded from all public content.",

    evidence: [
      {
        label: "Sanitised research methodology",
        description:
          "Full pipeline description at research-methodology depth: hybrid architecture, NSSM, Joseph-form EKF, drift/staleness gates, rain-triggered reset, chronological evaluation, weather-input ablation, second-asset replication, and maintenance-triage design. Reference: opaque provenance ID PV-REPORT-001.",
        provenanceIds: ["PV-REPORT-001"],
      },
    ],

    provenanceIds: ["PV-REPORT-001", "EXP-CV-001"],
    publicationLevel: "cv-sanitised",
  },

  // ── 4. University Engineering Projects ──────────────────────────────────
  {
    slug: "university-engineering-projects",
    title: "University Engineering Projects",
    summary:
      "Three linked studies in surrogate modelling, mission simulation, and propulsion-system optimisation — spanning design of experiments, Gaussian Processes, neural networks, Bayesian optimisation, TurbomatchOpti workflow acceleration, and UltraFan mission analysis — that established the engineering foundation for later ML systems work.",
    problem:
      "Aero-engine design involves expensive simulations, tight performance constraints, and multi-disciplinary trade-offs. Running full-fidelity evaluations at every candidate design point is impractical. The engineering question is: how do you explore a high-dimensional design space efficiently, extract the features that matter, build cheap surrogates that preserve accuracy where it counts, and use them to find better designs in fewer evaluations?",
    contribution:
      "For the Cranfield MSc thesis: I designed the DOE, extracted representative features, built Gaussian Process and neural-network surrogates, and ran Bayesian optimisation loops that identified turbofan design parameters with a 0.6 % fuel-burn reduction. For the Rolls-Royce UTC internship: I accelerated the TurbomatchOpti simulation workflow by approximately 60 % through algorithmic enhancement and automation, and executed UltraFan mission simulations to within approximately 3 % error. For the NTUA diploma thesis (graded 10/10): I used Isight and EA.SY to optimise an aircraft propulsion system across mission constraints.",

    systemFlow: [
      "Design of experiments selects informative evaluation points across the design space — Latin hypercube or factorial designs depending on the parameter count and simulation cost.",
      "Feature extraction and surrogate modelling: representative features are extracted from the simulation outputs; Gaussian Process and neural-network surrogates are trained and validated against held-out simulation points.",
      "Bayesian optimisation loop: the surrogates drive an acquisition function that balances exploration and exploitation, proposing the next candidate design — each cycle reduces the objective (fuel burn) with far fewer full-fidelity evaluations than a grid search or genetic algorithm.",
    ],

    methodology: [
      {
        heading: "Design of experiments & feature extraction",
        body: "Systematic DOE (Latin hypercube, factorial) selects evaluation points that cover the design space efficiently. Feature extraction identifies the parameters that most influence the objective — preventing the surrogate from fitting noise in irrelevant dimensions.",
        provenanceIds: ["UNI-CV-001", "EXP-CV-001"],
      },
      {
        heading: "Gaussian Process & neural-network surrogates",
        body: "GP surrogates provide mean predictions with uncertainty estimates — the uncertainty guides the acquisition function in Bayesian optimisation. Neural-network surrogates capture non-linearities that a stationary GP kernel may miss. Both are validated against held-out simulation data before driving optimisation.",
        provenanceIds: ["UNI-CV-001", "EXP-CV-001"],
      },
      {
        heading: "Bayesian optimisation for turbofan design",
        body: "An acquisition function (expected improvement) balances exploration of high-uncertainty regions against exploitation of low-objective regions. Each iteration proposes a candidate design, runs the full simulation, updates the surrogate, and refines the search. The loop identified turbofan parameters yielding a 0.6 % flight-mission fuel-burn reduction.",
        provenanceIds: ["UNI-CV-001", "EXP-CV-001"],
      },
      {
        heading: "TurbomatchOpti workflow acceleration",
        body: "Algorithmic enhancement and automation of the TurbomatchOpti aero-engine performance tool reduced simulation workflow time by approximately 60 %. The speed-up came from restructuring the evaluation pipeline — removing redundant recomputation and parallelising independent cases — rather than from hardware upgrades.",
        provenanceIds: ["UNI-CV-001", "EXP-CV-001"],
      },
      {
        heading: "UltraFan mission analysis & propulsion-system optimisation",
        body: "High-fidelity UltraFan mission simulations achieved approximately 3 % error against reference data, supporting industry-linked aero-engine performance projects. The NTUA diploma thesis (10/10) used Isight and EA.SY for multi-disciplinary aircraft propulsion-system optimisation across mission constraints.",
        provenanceIds: ["UNI-CV-001", "EXP-CV-001"],
      },
    ],

    engineeringDecisions: [
      {
        heading: "GP surrogates over direct optimisation — uncertainty matters",
        body: "Running Bayesian optimisation directly on the simulation would require thousands of evaluations. GP surrogates provide both a mean prediction and an uncertainty estimate — the latter is what makes Bayesian optimisation efficient, because it tells the acquisition function where the model is guessing rather than knowing.",
        provenanceIds: ["UNI-CV-001"],
      },
      {
        heading: "DOE before surrogate fitting — coverage over convenience",
        body: "A surrogate is only as good as the points it was trained on. Running a structured DOE (rather than arbitrary manual selections) ensures the design space is covered systematically — preventing the surrogate from being confidently wrong in unexplored regions.",
        provenanceIds: ["UNI-CV-001"],
      },
    ],

    validation:
      "Surrogate-model accuracy was validated against held-out simulation points not seen during training. Mission-simulation results (UltraFan) were compared against reference data with approximately 3 % error. TurbomatchOpti speed-up was measured against the baseline workflow on identical hardware. The aircraft-propulsion-system optimisation was defended as a diploma thesis and graded 10/10. The 0.6 % fuel-burn reduction and 60 % speed-up are separate workflow outcomes — no causal link is implied between them.",

    result:
      "Three connected studies spanning the pipeline from DOE and feature extraction through surrogate modelling and Bayesian optimisation to workflow acceleration and mission analysis. The progression — from thermofluids and simulation toward surrogate modelling and optimisation — established the engineering foundation that later ML systems work was built on. The MSc thesis at the Rolls-Royce University Technology Centre was completed with Distinction (1:1); the NTUA diploma thesis was graded 10/10; the Cranfield MSc was supported by a tuition scholarship.",

    boundary:
      "All three studies are academic and internship work completed between 2019 and 2020 at Cranfield University (with Rolls-Royce UTC) and NTUA. The 0.6 % fuel-burn reduction, 60 % TurbomatchOpti speed-up, and ~3 % UltraFan error are separate outcomes from separate workflows — they must not be merged or presented as a single integrated result. Numerical outcomes appear only inside this case study with source context; they are excluded from the hero and other sections. No confidential Rolls-Royce or Cranfield project detail is published.",

    evidence: [
      {
        label: "CV-level academic methodology",
        description:
          "Approved academic-professional methodology drawn from current CV sources. Reference: opaque provenance ID UNI-CV-001. Cranfield MSc thesis (Distinction), Rolls-Royce UTC internship, and NTUA diploma thesis (10/10).",
        provenanceIds: ["UNI-CV-001"],
      },
    ],

    provenanceIds: ["UNI-CV-001", "EXP-CV-001"],
    publicationLevel: "cv-sanitised",
  },

  // ── 5. PhD Research ─────────────────────────────────────────────────────
  {
    slug: "phd-research-ml-turbulent-reacting-flows",
    title: "PhD Research: ML for Turbulent Reacting Flows",
    summary:
      "Doctoral research on machine learning for turbulent reacting and plasma flows — dimensionality reduction, automated feature selection, regression, classification, and deep learning — extending into combustion screening with Cantera for H₂/NG blending feasibility and stability-limit assessment.",
    problem:
      "Turbulent reacting-flow datasets are high-dimensional, strongly coupled, and expensive to analyse directly. Raw simulation or experimental outputs contain hundreds of candidate variables, many of them redundant or noisy. Applying ML blindly to all of them wastes computation, obscures the physical interpretation, and risks fitting to artefacts. The research question: can you automatically identify a compact, informative subset of features that preserves the physical structure of the flow while making downstream regression and classification both more efficient and more interpretable?",
    contribution:
      "I developed physics-enhanced, data-driven frameworks for 0D plasma flows and built an automated a priori feature-selection pipeline that identifies the most informative input variables for dimensionality reduction. I applied this to regression, classification, and deep-learning studies on complex reacting-flow datasets. I also built Python/Cantera combustion-screening workflows for H₂/NG blending to assess feasibility, stability limits, and operating envelopes — extending the data-driven methods into a practical engineering screening context.",

    systemFlow: [
      "High-dimensional flow data (simulation outputs, experimental measurements) is preprocessed — normalised, cleaned, and checked for physical consistency before any ML pipeline sees it.",
      "An automated feature-selection pipeline evaluates candidate variable subsets using information-theoretic and model-based criteria, identifying the most informative compact representation without manual variable picking.",
      "The reduced representation feeds downstream regression, classification, and deep-learning models — with the physical interpretation of the selected features preserved so the result answers both 'what' and 'why.'",
    ],

    methodology: [
      {
        heading: "Dimensionality reduction & automated feature selection",
        body: "Rather than applying PCA or autoencoders to all available variables and hoping the result is physically meaningful, the pipeline first selects informative features automatically — using criteria that balance compactness against information preservation. The selected subset is then used as input to dimensionality-reduction methods, producing a lower-dimensional representation that is both compact and physically interpretable.",
        provenanceIds: ["PHD-CV-001", "PHD-USER-001"],
      },
      {
        heading: "Regression, classification & deep learning",
        body: "The reduced representations are used for downstream supervised tasks — regressing flow quantities of interest, classifying flow regimes, and training deep-learning models on the compact feature set. The goal is not just prediction accuracy but also physical interpretation: can the selected features explain why the model made a particular prediction?",
        provenanceIds: ["PHD-CV-001", "PHD-USER-001"],
      },
      {
        heading: "Physics-enhanced data-driven frameworks for 0D plasma flows",
        body: "Data-driven models augmented with physical constraints (conservation laws, known scaling relationships) were developed for 0D plasma-flow applications. The physical augmentation acts as a regulariser — preventing the learned model from violating known physics even when data is sparse.",
        provenanceIds: ["PHD-CV-001", "PHD-USER-001"],
      },
      {
        heading: "H₂/NG combustion screening with Cantera",
        body: "Python/Cantera workflows for hydrogen/natural-gas blending assess combustion feasibility, stability limits, and operating envelopes. Non-ideal corrections and safety screening are included. This work extends the data-driven methods into a practical engineering screening context — connecting the ML research to a real decarbonisation engineering question.",
        provenanceIds: ["EXP-CV-001"],
      },
    ],

    engineeringDecisions: [
      {
        heading: "Automated feature selection before dimensionality reduction — interpretability over compression",
        body: "PCA on all variables produces components that are linear combinations of everything — making physical interpretation nearly impossible. By selecting features first (automatically, using information-theoretic criteria), then reducing, the pipeline produces representations where each dimension can be traced back to specific physical quantities. This matters when the goal is understanding the flow physics, not just compressing the data.",
        provenanceIds: ["PHD-USER-001"],
      },
      {
        heading: "Physics-augmented regularisation — the model must not violate known laws",
        body: "Pure data-driven models can produce predictions that violate conservation laws when extrapolating beyond the training distribution. Encoding physical constraints as regularisation terms — rather than as hard post-processing corrections — keeps the model within physically plausible territory without sacrificing its ability to learn from data.",
        provenanceIds: ["PHD-CV-001"],
      },
    ],

    validation:
      "Regression, classification, and dimensionality-reduction methods were studied and compared. The automated feature-selection pipeline was evaluated on its ability to identify compact feature subsets that preserve downstream task performance. Physics-augmented models were checked against known conservation laws. No algorithm name, dataset, validation protocol, metric, or quantitative gain is published — only the research workflow and methodology are described at CV-approved depth.",

    result:
      "A research workflow for discovering lower-dimensional representations of complex reacting flows and selecting informative variables automatically — while keeping the physical modelling question visible. The work extended from plasma-flow data-driven modelling into practical H₂/NG combustion screening, connecting fundamental ML research to an applied decarbonisation engineering context.",

    boundary:
      "This describes doctoral research (PhD Studies), not an awarded PhD degree. No algorithm name, dataset, validation protocol, metric, or quantitative gain is published. No unpublished data, code, or collaborator material is included. The H₂/NG combustion screening is described at the workflow level only; no blend ratios, stability boundaries, or facility-specific results are published. The research was conducted at ULB and VUB between 2021 and 2023.",

    evidence: [
      {
        label: "Research description",
        description:
          "Approved description of research methodology at CV depth. The automated feature-selection statement is explicitly user-approved and mapped to opaque provenance IDs PHD-CV-001 and PHD-USER-001.",
        provenanceIds: ["PHD-CV-001", "PHD-USER-001"],
      },
    ],

    provenanceIds: ["PHD-CV-001", "PHD-USER-001"],
    publicationLevel: "cv-sanitised",
  },
];
