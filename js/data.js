/**
 * Verified Research & Project Dossier Data (V3 — Live Motion First + Vector SVGs + Official IROS '26 Poster)
 * Source: Aniket Kumar Singh's CVs, official IROS 2026 Poster PDF, and public GitHub repos (Zeista01)
 */

export const BIBTEX_GEOSHIELD = `@inproceedings{singh2026geoshield,
  title     = {GeoShield-LfD: Pose-Generalizing Control Barrier Functions for Moving Obstacles},
  author    = {Singh, Aniket Kumar and Buereddy, Varuni and Prakash, Ravi},
  booktitle = {IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS) Workshop on AI Meets Control (AIM-Ctrl)},
  address   = {Pittsburgh, PA},
  month     = {October},
  year      = {2026},
  note      = {Accepted}
}`;

export const GEOSHIELD_RESULTS = {
  bars3: {
    src: 'media/img/geoshield_paper_bars3.png',
    title: 'Paper Results (a–c) — Baselines, Unseen Shapes & Augmentation Ablation',
    caption: '100% safe (36 scenes) · 98% novel-shape recall · 2.7% false-safe ⤢',
    zoomTitle: 'GeoShield-LfD Paper Results — (a) 36-Scene Baselines, (b) Unseen Shapes, (c) Augmentation Ablation (4K)',
    alt: 'Three-panel paper benchmark: (a) 100% safety across 36 held-out generalization scenes vs five baselines, (b) 98% unseen-shape unsafe detection vs 55% CN-CBF, and (c) augmentation ablation lowering false-safe rate to 2.7%'
  },
  gen: {
    src: 'media/img/geoshield_paper_gen.png',
    title: 'Paper Results — Zero-Shot 5-Obstacle Pose & Scale Generalization',
    caption: '(a) Perturbed-start rollouts · (b) Zero-shot Bφ(x) · (c) Filtered vector field ⤢',
    zoomTitle: 'GeoShield-LfD Paper Results — Zero-Shot 5-Obstacle Generalization (4K)',
    alt: 'Three-panel zero-shot scene with five randomly posed and scaled obstacles showing rollouts, learned composite barrier, and filtered safety streamlines'
  },
  dyn: {
    src: 'media/img/geoshield_paper_dyn.png',
    title: 'Paper Results — Moving & Rotating Obstacle Closed-Loop Sequence',
    caption: 'Live online barrier re-evaluation across τ = 0.00, 0.24, 0.47, 0.71 ⤢',
    zoomTitle: 'GeoShield-LfD Paper Results — Moving & Rotating Obstacle Sequence (4K)',
    alt: 'Four time snapshots showing the tool maintaining safe standoff and reaching the goal while the central obstacle translates and rotates'
  },
  stats: {
    src: 'media/img/geoshield_paper_stats.png',
    title: 'Paper Results — 30 Nominal Perturbed-Start Rollout Distributions',
    caption: 'Path 12.9 ± 1.0 cm · Min clearance 15.9 ± 0.4 mm (0 penetrations) · Max dev 14.1 mm ⤢',
    zoomTitle: 'GeoShield-LfD Paper Results — 30 Nominal Rollout Statistics (4K)',
    alt: 'Histograms over 30 nominal rollouts showing path length, minimum clearance clustered near 15.9 mm far from zero penetration, and max deviation from demonstration'
  }
};

export const VBOC_DECK_SLIDES = [
  {
    src: 'media/ongoing/vboc_slide_hypothesis.png',
    title: 'Slide 01 — The VBOC Hypothesis (Viability Kernel V & Boundary ∂V)',
    caption: 'Formal viability kernel & star-convex boundary speed limit replacing conservative zero-velocity terminal sets.',
    alt: 'The VBOC hypothesis defining the viability kernel V and viability boundary partial V with exact LaTeX equations'
  },
  {
    src: 'media/ongoing/vboc_slide_papers.png',
    title: 'Slide 02 — From the Viability Boundary to Hexarotor Flight',
    caption: 'Synthesizing the three Trento papers: offline VBOC boundary learning, Receding-Constraint MPC, and hexarotor AABB flight.',
    alt: 'Three-paper refresher linking the VBOC Paper, Receding-Constraint MPC, and fully actuated hexarotor AABB control'
  },
  {
    src: 'media/ongoing/vboc_slide_predictions.png',
    title: 'Slide 03 — Testable VBOC Predictions (Safety · Goal Completion · Cost)',
    caption: 'Benchmarking terminal VBOC against zero-velocity terminal MPC and Naive MPC under identical safe-abort braking.',
    alt: 'Testable predictions of terminal VBOC across safety, goal completion, and realised trajectory cost'
  },
  {
    src: 'media/ongoing/vboc_slide_network.png',
    title: 'Slide 04 — How the VBOC Network Predicts a Maximum Viable Twist',
    caption: '15D standardized state & box-face distances → 3 × 1,024 GELU MLP (sth_gelu.pt · 2,116,609 params) → Φ(z) ∈ ℝ.',
    alt: 'Architecture of the 15-input, 3x1024 GELU VBOC neural network predicting maximum viable twist norm'
  },
  {
    src: 'media/ongoing/vboc_slide_adaptive.png',
    title: 'Slide 05 — Adapting the Free-Space AABB During Flight',
    caption: 'Original greedy box stalls below the corridor opening while the lookahead-anchored adaptive AABB clears the window.',
    alt: 'Side-by-side comparison of original greedy box versus lookahead-anchored adaptive AABB on Corridor Start 5'
  },
  {
    src: 'media/ongoing/vboc_slide_receding_3view.png',
    title: 'Slide 06 — How Receding-Constraint MPC Shifts the VBOC Checkpoint',
    caption: '3-view (X–Z, Y–Z, X–Y) trajectory on aSTedH with hard receding checkpoint r = 25 and soft terminal constraint N = 25.',
    alt: 'Three-view X-Z, Y-Z, and X-Y diagram of the aSTedH hexarotor inside its red AABB showing hard receding constraint r=25 and soft terminal N=25'
  }
];

export const PROJECT_DOSSIERS = {
  'codesign-explorer': {
    kicker: 'Ongoing Research 01 · Reconfigurable Space Robotics · Harbor · FreeCAD · MuJoCo',
    title: 'Hardware–Software Co-Design for Reconfigurable Extraterrestrial Explorer',
    subtitle: 'Design–Simulate–Deploy agentic co-design of a docking mechanism and multi-morphology control policy across two snakes, quadruped, and humanoid',
    kpis: [
      { value: '3 Forms', label: 'Two Snakes · Quadruped · Humanoid' },
      { value: '30 Drives', label: 'Fixed Dynamixel Inventory (XM/MX)' },
      { value: 'L1–L4 Gates', label: 'SWaP · Integrity · Mission · SF > 2' },
      { value: '0.50 m · 4 Steps', label: 'Martian Crevasse & Stair Course' }
    ],
    media: [
      {
        label: 'Paper Fig. 1: Three Loops (600 DPI)',
        type: 'image',
        src: 'media/ongoing/codesign_paper_fig1_loops.png',
        caption: 'Paper Fig. 1 — Design–Simulate–Deploy: FreeCAD hardware loop (capture cone + pin), MuJoCo software loop (two snakes, quadruped, humanoid), and physical terrain deployment loop.',
        plate: true
      },
      {
        label: 'Paper Fig. 3: 3×3 Pilot Matrix',
        type: 'image',
        src: 'media/ongoing/codesign_paper_fig3_pilot.jpg',
        caption: 'Paper Fig. 3 — Progress from the pilot across Simulation, Printed robot, and On the test terrain for all three morphologies (two snakes docked, quadruped, humanoid).',
        plate: true
      },
      {
        label: 'Task 1: 0.50 m Crevasse',
        type: 'image',
        src: 'media/ongoing/codesign_stage_crevasse.jpg',
        caption: 'Quadruped morphology spanning the 0.50 m Martian crevasse with two loaded limb ends on each bank before clearing the gap.',
        plate: false
      },
      {
        label: 'Task 2: 4-Step Staircase',
        type: 'image',
        src: 'media/ongoing/codesign_stage_stairs.jpg',
        caption: 'Humanoid morphology standing upright to climb four 62 mm risers (165 mm treads) and stabilize both feet on the top landing.',
        plate: false
      },
      {
        label: '8-Checkpoint Mission (2.4K)',
        type: 'image',
        src: 'media/ongoing/codesign_scheme_mission.png',
        caption: 'Continuous mission grading: dock, 1.05 m crawl, quadruped transition, crevasse span & crossing, upright climb, and controlled separation.',
        plate: true
      },
      {
        label: 'L1–L4 Verifier Gates (2.4K)',
        type: 'image',
        src: 'media/ongoing/codesign_scheme_checks.png',
        caption: 'Formal four-level verification: L1 SWaP bounds (≤ 0.70 kg dock, ≤ 6.50 kg total, ≤ 2,600 W), L2 30-drive collision-free assembly, L3 support/work, L4 yield SF > 2.',
        plate: true
      },
      {
        label: 'Harbor Cycle Protocol (2.4K)',
        type: 'image',
        src: 'media/ongoing/codesign_scheme_loop.png',
        caption: 'Autonomous multi-cycle Harbor evaluation: alternating fresh CAD and policy sessions with stopping threshold Δi < 0.05 and 20-seed blind selection.',
        plate: true
      },
      {
        label: 'Mars Testbed: Quadruped',
        type: 'image',
        src: 'media/ongoing/codesign_hw_mars_quad.jpg',
        caption: 'Physical 3D-printed pilot prototype spanning the red Martian crevasse testbed in quadruped configuration.',
        plate: false
      },
      {
        label: 'Printed Prototype: Quadruped',
        type: 'image',
        src: 'media/ongoing/codesign_hw_quad.jpg',
        caption: 'Studio view of the 3D-printed docked quadruped showing the central docking coupler and Dynamixel actuator chain.',
        plate: false
      },
      {
        label: 'Printed Prototype: Dual Snakes',
        type: 'image',
        src: 'media/ongoing/codesign_hw_snakes.jpg',
        caption: 'Two 3D-printed snake modules built from the fixed Dynamixel XM540 / MX106 / MX64 / MX28 inventory.',
        plate: false
      },
      {
        label: 'Mars Testbed: Humanoid',
        type: 'image',
        src: 'media/ongoing/codesign_hw_mars_humanoid.jpg',
        caption: 'Physical 3D-printed pilot prototype standing in upright humanoid configuration on the red Martian test terrain.',
        plate: false
      },
      {
        label: 'CAD: Quadruped & Dock',
        type: 'image',
        src: 'media/ongoing/codesign_cad_quad.png',
        caption: 'Parametric CAD assembly highlighting the central FreeCAD docking module joining the two fixed snake chains into a quadruped.',
        plate: true
      }
    ],
    overview:
      'Active research investigating whether a single LLM agent can jointly perform hardware–software co-design of a reconfigurable planetary explorer under strict Size, Weight, and Power (SWaP) limits. Built from a fixed inventory of two snake robots (30 independent Dynamixel drives, 34 links), the agent designs a printable docking mechanism (capture cone + pin) in FreeCAD and authors a standalone S0 control policy (RGB-D + proprioception, zero live model calls) in MuJoCo that transforms the robot across two snakes, a quadruped, and a humanoid inside a containerized Harbor verification harness.',
    highlights: [
      '<strong>Closed-Loop Design–Simulate–Deploy in Harbor:</strong> Alternates fresh FreeCAD CAD sessions and MuJoCo policy sessions per cycle; verifier reports (L1–L4), peak dock loads, and telemetry return to the model so hardware geometry and control gaits co-evolve jointly.',
      '<strong>Strict Four-Level Automated Verification:</strong> Enforces L1 SWaP limits (dock pair ≤ 0.70 kg, full robot ≤ 6.50 kg, peak power ≤ 2,600 W), L2 kinematic/collision integrity across all 30 drives and 4 forms, L3 8-checkpoint continuous mission progress, and L4 structural yield strength (SF > 2 under measured latch + motor stall loads).',
      '<strong>Photorealistic Martian Course &amp; Physical Pilot Hardware:</strong> Built a synchronized Blender EEVEE / MuJoCo Martian course (0.50 m crevasse + four 62 mm steps) and fabricated a physical 3D-printed pilot robot tested in all three poses on a red Martian crevasse testbed ahead of blind multi-seed evaluations.'
    ],
    formula:
`SWaP (L1):  M = 5.030 kg + m_dock ≤ 6.50 kg,  m_dock ≤ 0.70 kg,  P_peak ≤ 2600 W
Policy:     u_t = π_i(o_t, h_t) at 25 Hz (S0: 64×48 RGB-D + joints; 4 ms MuJoCo step)
Mission:    G_3 = I_valid · I_nofault · 1[T < 150 s] · Π_{k=1..8} b_k
Strength:   SF = min(σ_yield / σ_stall, σ_yield / σ_latch) > 2   (L4 gate)`,
    benchmarkTitle: 'Four-Level Automated Co-Design Verification Matrix (Harbor)',
    benchmarkHeaders: ['Gate', 'Verification Scope', 'Pass Requirement'],
    benchmarkRows: [
      { cells: ['L1 · Compliance', 'Allowed parts, CAD envelope & SWaP budget', 'm_dock ≤ 0.70 kg · M ≤ 6.50 kg · P ≤ 2.6 kW'], highlight: false },
      { cells: ['L2 · Integrity', '30 Dynamixel drives, 34 links, 4 body poses', '0 self-collisions (> 2 mm) · full joint ranges'], highlight: false },
      { cells: ['L3 · Mission', '8 ordered checkpoints (dock → span → climb → split)', '2 s stable hold + 1.05 m usable travel per form'], highlight: true },
      { cells: ['L4 · Strength', 'Peak measured weld loads & motor stall torque', 'Yield SF > 2 on both stall & measured loads'], highlight: false }
    ],
    stack: ['Python', 'MuJoCo', 'FreeCAD', 'Blender EEVEE', 'Harbor', 'Docker / Bubblewrap', 'Dynamixel', '3D Printing'],
    links: []
  },

  'vboc-safe-mpc': {
    kicker: 'Ongoing Research 02 · University of Trento · Safe MPC & Viability Theory · aSTedH',
    title: 'Viability-Kernel Safe MPC & Receding-Constraint Control for Aerial Vehicles',
    subtitle: 'Neural viability boundary (VBOC), online adaptive AABB free space, and receding-constraint MPC on the aSTedH tilted hexarotor',
    kpis: [
      { value: '161 / 200', label: 'Slab Completions · 0 Breaches (α = 10%)' },
      { value: '53 → 84', label: 'Fixed-Box Slab Goals · Fails 38 → 3' },
      { value: 'r = 0.97', label: 'VBOC MLP vs. 300 Boundary OCPs' },
      { value: '2.12M Params', label: '15D GELU MLP · sth_gelu.pt' }
    ],
    media: [
      {
        label: 'Slide: VBOC Hypothesis (V, ∂V)',
        type: 'image',
        src: 'media/ongoing/vboc_slide_hypothesis.png',
        caption: 'The VBOC hypothesis: exact mathematical definition of the Viability Kernel V and star-convex Viability Boundary ∂V replacing zero-velocity terminal sets.',
        plate: false
      },
      {
        label: 'System Architecture (4K TikZ)',
        type: 'image',
        src: 'media/ongoing/vboc_architecture_paper_4k.png',
        caption: 'Publication-grade LaTeX/TikZ architecture: offline ray-sweep boundary OCP → 2.12M-param GELU MLP via l4casadi → online acados Receding-Constraint MPC & safe abort.',
        plate: true
      },
      {
        label: 'Slide: 3-Paper Foundation',
        type: 'image',
        src: 'media/ongoing/vboc_slide_papers.png',
        caption: 'Synthesizing the three foundational Trento papers: offline VBOC boundary learning, Receding-Constraint MPC, and hexarotor AABB safe flight.',
        plate: false
      },
      {
        label: 'Slide: Neural Predictor (15D→1)',
        type: 'image',
        src: 'media/ongoing/vboc_slide_network.png',
        caption: 'How the 2.12M-parameter GELU MLP (sth_gelu.pt) maps 15D standardized AABB distances, attitude, and twist direction to maximum viable speed Φ(z).',
        plate: false
      },
      {
        label: 'Slide: Adaptive Box Rule',
        type: 'image',
        src: 'media/ongoing/vboc_slide_adaptive.png',
        caption: 'Side-by-side comparison on Corridor Start 5: original greedy AABB stops at the gap while the lookahead-anchored adaptive box clears it.',
        plate: false
      },
      {
        label: 'Slide: Receding 3-View',
        type: 'image',
        src: 'media/ongoing/vboc_slide_receding_3view.png',
        caption: '3-view (X–Z, Y–Z, X–Y) trajectory on aSTedH inside its moving AABB with hard receding checkpoint r = 25 and soft terminal constraint N = 25.',
        plate: false
      },
      {
        label: 'Slide: Title & aSTedH Platform',
        type: 'image',
        src: 'media/ongoing/vboc_slide_title.png',
        caption: 'University of Trento presentation cover showing the fully actuated 6-rotor tilted aSTedH hexarotor inscribed inside its 0.557 m safety sphere.',
        plate: false
      },
      {
        label: 'June 6-Scenario Matrix',
        type: 'image',
        src: 'media/ongoing/vboc_ppt_june_matrix.png',
        caption: 'Fixed-goal benchmark across all six maps (N = 60, Δt = 20 ms): VBOC uniquely cleared the narrow corridor window and recorded zero solver-infeasible failures.',
        plate: true
      },
      {
        label: '6-Map Monte Carlo Suite',
        type: 'image',
        src: 'media/ongoing/vboc_mc_maps.png',
        caption: 'All six static obstacle geometries and 90 randomized start–goal pairs (each clearing obstacles by ≥ 0.657 m with initial roll/pitch ±15° and twist perturbations).',
        plate: true
      },
      {
        label: 'Pooled Results (N = 20, α = 5%)',
        type: 'image',
        src: 'media/ongoing/vboc_ppt_pooled_n20.png',
        caption: 'Pooled over 6 environments (90 runs/controller, 360 total): VBOC + abort reached the most goals (41 / 90) at the lowest mean realised cost (0.333).',
        plate: true
      },
      {
        label: 'Adaptive vs. Fixed AABB',
        type: 'image',
        src: 'media/ongoing/vboc_ppt_adaptive_outcomes.png',
        caption: 'Task 3 across 72 matched start–goal pairs (144 flights): Adaptive AABB lifted goals from 24 → 29 (Narrow Corridor 1 → 4) and reduced collision flags 21 → 19.',
        plate: true
      },
      {
        label: 'Horizon Sweep: Goals',
        type: 'image',
        src: 'media/ongoing/vboc_ppt_horizon_goals.png',
        caption: 'Percentage of flights reaching the goal vs. prediction horizon N ∈ {12, 20, 30, 45, 60} across safety margins α ∈ {0%, 5%, 10%, 20%, 50%}.',
        plate: true
      },
      {
        label: 'Horizon Sweep: Collisions',
        type: 'image',
        src: 'media/ongoing/vboc_ppt_horizon_collisions.png',
        caption: 'Collision flag rate vs. horizon N across 90 matched flights per point, contrasting VBOC safety margins against Naive and Zero-velocity + abort.',
        plate: true
      },
      {
        label: 'Horizon Sweep: Realised Cost',
        type: 'image',
        src: 'media/ongoing/vboc_ppt_horizon_cost.png',
        caption: 'Mean realised trajectory cost J/J_hold across horizons N = 12..60 and safety margins α = 0%..50%, converging to 0.315 at N = 60.',
        plate: true
      },
      {
        label: 'Table I (200 Starts · α = 2%)',
        type: 'image',
        src: 'media/ongoing/vboc_ppt_slab_table1.png',
        caption: 'Table I (N = 25, α = 2%, 200 matched starts): Receding completes 158 / 200 flights with 31 safe aborts vs. 144 for STWA/HTWA and 115 for Naive.',
        plate: true
      },
      {
        label: 'Table II (200 Starts · α = 10%)',
        type: 'image',
        src: 'media/ongoing/vboc_slab_table2.png',
        caption: 'Table II (N = 25, α = 10%, 200 matched starts): Receding completes 161 / 200 with 32 safe aborts and 0 breaches vs. 134 for STWA/HTWA and 115 for Naive.',
        plate: true
      },
      {
        label: 'Table III: Moving vs. Fixed Box',
        type: 'image',
        src: 'media/ongoing/vboc_slab_box_table3.png',
        caption: 'Table III (100 matched starts): planning-box geometry sensitivity raises Receding completions from 53 → 84 and cuts failed brake solves from 38 → 3.',
        plate: true
      },
      {
        label: 'Twist-Limit Audit (r = 0.97)',
        type: 'image',
        src: 'media/ongoing/vboc_twist_fidelity.png',
        caption: 'Validation of the VBOC network against 300 ground-truth boundary OCP solves: upper-faces-first ordering achieves r = 0.97 and RMSE = 0.43.',
        plate: true
      }
    ],
    overview:
      'Ongoing research at the University of Trento advised by Prof. Andrea Del Prete and Dr. Elias Fontanari, building on the group’s Viability-Based Optimal Control (VBOC) and Receding-Constraint MPC theory (La Rocca et al. RA-L ’23; Lunardi et al. ’24; Bertoni et al. ’26). Embeds a 2.12M-parameter neural viability-boundary predictor into a C-generated acados SQP/HPIPM controller via l4casadi for the aSTedH fully actuated tilted hexarotor, evaluating terminal VBOC across June/August/October studies, lookahead-anchored Adaptive AABB free-space fitting, and full Receding-Constraint MPC on slab approaches.',
    highlights: [
      '<strong>Receding-Constraint MPC on Slab Approach (N = 25, 200 Matched Starts):</strong> At α = 10% (Table II), Receding VBOC completed <strong>161 / 200 flights</strong> (vs. 134 STWA/HTWA and 115 Naive) with <strong>0 recorded obstacle breaches</strong> and 32 clean safe aborts; at α = 2% (Table I), Receding completed <strong>158 / 200</strong> (+14 over STWA/HTWA).',
      '<strong>Planning-Box Geometry &amp; Adaptive AABB Studies:</strong> On 100 matched slab starts (Table III), fixing the planning box lifted Receding completions from <strong>53 → 84</strong> and cut failed brake solves from <strong>38 → 3</strong>. Across 72 multi-map Monte Carlo pairs (144 flights), lookahead-anchored Adaptive AABB lifted goals from <strong>24 → 29</strong> (Narrow Corridor 1 → 4).',
      '<strong>Horizon/Margin Sweeps &amp; Boundary OCP Audit:</strong> Across 90-pair Monte Carlo sweeps (N ∈ {12..60}, α ∈ {0%..50%}), VBOC + abort achieved top goal completion (41 / 90) and lowest mean cost (0.333) at N = 20, α = 5%. Auditing <code>sth_gelu.pt</code> against 300 ground-truth boundary OCPs confirmed <strong>r = 0.97, RMSE = 0.43</strong> with upper-faces-first ordering.'
    ],
    formula:
`Plant:     aSTedH tilted hexarotor (3.5 kg, 20° tilt, R_safe = 0.557 m), x ∈ ℝ¹², u ∈ [0,1]⁶
VBOC NN:   Φ(d̃₋, d̃₊, η̃, v/ρ, ω/ρ) : ℝ¹⁵ → ℝ (3×1024 GELU, 2.12M params, l4casadi)
Safe Set:  ‖[v_k, ω_k]‖₂ ≤ (1 - α) · Φ(x_k, AABB_k),   α ∈ {2%, 5%, 10%}
Receding:  Hard Φ at moving node r ∈ {0..N}, soft Φ at N; r ← r-1 on infeas., brake at r = 0`,
    benchmarkTitle: 'Slab Approach Benchmark — 200 Matched Starts (N = 25, α = 10%, Fixed Box)',
    benchmarkHeaders: ['Controller', 'Completed', 'Safe Aborts', 'Failed', 'Breaches'],
    benchmarkRows: [
      { cells: ['Naive MPC (no terminal set)', '115 / 200', '—', '85', '82'], highlight: false },
      { cells: ['ST (soft terminal, no abort)', '134 / 200', '—', '66', '59'], highlight: false },
      { cells: ['STWA / HTWA (terminal + abort)', '134 / 200', '32', '34', '0'], highlight: false },
      { cells: ['Receding-Constraint VBOC (Ours)', '161 / 200', '32', '7', '0'], highlight: true }
    ],
    stack: ['C / C++', 'Python', 'acados', 'CasADi', 'l4casadi', 'PyTorch', 'SQP / HPIPM', 'Viability Theory', 'aSTedH'],
    links: []
  },

  'quadruped-mpc': {
    kicker: '02 · Control & Optimization · Unitree Go2 · MuJoCo',
    title: 'Dynamic Locomotion through Convex MPC',
    subtitle: 'From-scratch centroidal-dynamics convex QP MPC with SVD terrain adaptation & 100 Hz latency profiling',
    kpis: [
      { value: '0.6 m/s', label: 'Stable Diagonal Trot' },
      { value: '5 Steps', label: '6 cm × 28 cm Stair Ascent & Descent' },
      { value: '10.00 ms', label: 'Mean Loop (100 Hz Budget)' },
      { value: '1.07 ms', label: 'Actual quadprog QP Solve' }
    ],
    media: [
      {
        label: 'Staircase Ascent (720p 30fps)',
        type: 'video',
        src: 'media/video/go2_stairs_ascend_hd.mp4',
        poster: 'media/video/go2_stairs_ascend_hd_poster.jpg',
        caption: 'Unitree Go2 climbing a 5-step staircase (6 cm riser / 28 cm tread) via SVD support-plane terrain adaptation.',
        plate: false
      },
      {
        label: 'Flat Ground Trot (720p 30fps)',
        type: 'video',
        src: 'media/video/go2_flat_trot_hd.mp4',
        poster: 'media/video/go2_flat_trot_hd_poster.jpg',
        caption: 'Stable 0.6 m/s diagonal trot (0.40 s gait period, 0.50 duty factor) with Raibert swing heuristic.',
        plate: false
      },
      {
        label: 'Staircase Descent (720p 30fps)',
        type: 'video',
        src: 'media/video/go2_stairs_descend_hd.mp4',
        poster: 'media/video/go2_stairs_descend_hd_poster.jpg',
        caption: 'Controlled mirror descent down the 5-step staircase maintaining pitch & CoM height tracking.',
        plate: false
      },
      {
        label: 'Per-Leg Foot Placement (Stairs)',
        type: 'image',
        src: 'media/img/go2_stairs_foot_placement.png',
        caption: 'Per-leg FL/FR/RL/RR footstep trajectories clearing every riser and tread across 5-step ascent, platform, and descent.',
        plate: false
      },
      {
        label: 'Walk Pattern & Contact Schedule',
        type: 'image',
        src: 'media/img/go2_contacts.png',
        caption: 'Diagonal trot contact schedule (FL+RR / FR+RL) and total vertical ground force normalized by body weight (ΣFz/mg).',
        plate: false
      },
      {
        label: 'Stairs Contact & Load Balance',
        type: 'image',
        src: 'media/img/go2_stairs_contact_balance.png',
        caption: '70-second stair-climbing trot contact schedule, vertical force ratio, and front-vs-rear load-sharing balance.',
        plate: false
      },
      {
        label: 'Stairs Height & Pitch',
        type: 'image',
        src: 'media/img/go2_stairs_height.png',
        caption: 'Terrain-adaptive CoM height, body pitch vs slope reference, roll stability, and forward velocity across stairs.',
        plate: false
      },
      {
        label: 'Stairs Vertical GRFs',
        type: 'image',
        src: 'media/img/go2_stairs_grf.png',
        caption: 'Per-leg vertical ground reaction forces during 5-step stair traversal compared to static share mg/4 = 37 N.',
        plate: false
      },
      {
        label: 'Flat Ground GRFs',
        type: 'image',
        src: 'media/img/go2_grf.png',
        caption: 'Stance-foot ground reaction forces respecting linearized friction pyramids (μ = 0.7, fz ∈ [5, 200] N).',
        plate: false
      },
      {
        label: 'CoM Velocity Response',
        type: 'image',
        src: 'media/img/go2_com_vel.png',
        caption: 'Center-of-mass height, orientation, and commanded velocity tracking (0.2 → 0.4 → 0.6 m/s) during flat trotting.',
        plate: false
      },
      {
        label: '100 Hz Latency Breakdown',
        type: 'image',
        src: 'media/img/go2_solve_breakdown.png',
        caption: '1,800-solve profiling: scipy.linalg.expm discretization (6.14 ms, 60–73%) dominates over quadprog (1.07 ms).',
        plate: true
      },
      {
        label: 'Unitree Go2 (4K Render)',
        type: 'image',
        src: 'media/img/go2_cover.jpg',
        caption: 'High-resolution MuJoCo render of the Unitree Go2 quadruped model.',
        plate: false
      }
    ],
    overview:
      'Implemented a centroidal-dynamics convex quadratic program Model Predictive Controller from scratch in Python inside MuJoCo for the Unitree Go2 quadruped, following Di Carlo et al. (MIT Cheetah 3, IROS 2018). Built the entire locomotion stack—gait state machine, minimum-jerk Raibert swing planner, SVD support-plane terrain estimator, friction-cone QP, and Jacobian force-to-torque mapping.',
    highlights: [
      '<strong>3-Phase Startup &amp; Collapse Recovery:</strong> PD settling (0–1.5 s) → all-stance MPC warmup (1.5–3.5 s) → diagonal trot MPC with swing trajectory generation and automatic collapse recovery if p<sub>z</sub> &lt; 0.20&nbsp;m.',
      '<strong>SVD Terrain-Adaptive Stair Climbing:</strong> Fits a support plane across stance feet via SVD to estimate terrain inclination and nominal CoM height (0.32 m offset) over 5 steps (6 cm riser / 28 cm tread).',
      '<strong>Rigorous 100 Hz Latency Profiling:</strong> Benchmarked 1,800 solves on an x86-64 laptop CPU (K = 10, dt = 30 ms), proving the actual quadprog QP takes just 1.07 ms while repeated scipy.linalg.expm discretization accounts for 6.14 ms (60–73%).'
    ],
    formula:
`State:  x = [φ, θ, ψ, p, ω, v, -g]ᵀ ∈ ℝ¹³   (p, ω, v ∈ ℝ³)
Input:  u = [f₁ᵀ, f₂ᵀ, f₃ᵀ, f₄ᵀ]ᵀ ∈ ℝ¹²     (K = 10, dt = 30 ms)
Bounds: |f_x|,|f_y| ≤ μ f_z (μ=0.7), f_z ∈ [5,200] N, |τ| ≤ 33.5 Nm
Torque: τ = -Jᵢᵀ fᵢ + (C(q,q̇)q̇ + g(q))_joints`,
    benchmarkTitle: '100 Hz Loop Solve-Time Benchmark (quadprog, K = 10, 1,800 solves)',
    benchmarkHeaders: ['Gait Mode', 'Mean', 'Median', 'P95', 'P99'],
    benchmarkRows: [
      { cells: ['Diagonal Trot (2+2)', '10.00 ms', '9.56 ms', '11.94 ms', '13.47 ms'], highlight: true },
      { cells: ['All-Stance (4 feet)', '11.05 ms', '10.66 ms', '13.25 ms', '15.22 ms'], highlight: false },
      { cells: ['Single-Leg Contact', '9.60 ms', '9.40 ms', '11.08 ms', '12.06 ms'], highlight: false }
    ],
    stack: ['Python', 'MuJoCo', 'quadprog', 'OSQP', 'NumPy', 'SciPy', 'Centroidal Dynamics', 'SVD'],
    links: [
      { label: 'GitHub Repository', url: 'https://github.com/Zeista01/Dynamic_locomotion_through_convex_opt', primary: true },
      { label: 'Technical Documentation (PDF)', url: 'https://drive.google.com/file/d/1cK1LNhObhayhB2hSiA99TCnudxVhrlKj/view?usp=sharing', primary: false }
    ]
  },

  'geoshield-lfd': {
    kicker: '01 · IEEE IROS 2026 Workshop (AIM-Ctrl) · HiRo Lab, IISc Bengaluru',
    title: 'GeoShield-LfD: Pose-Generalizing Control Barrier Functions',
    subtitle: 'Permutation-invariant neural CBFs paired with an exact geometric safety backstop for moving & novel obstacles',
    kpis: [
      { value: '0 / 106', label: 'Contacts (FR3 Rollouts)' },
      { value: '100% Safe', label: '36 Held-Out Generalization Scenes' },
      { value: '98% Recall', label: 'Unsafe Detection on Unseen Shapes' },
      { value: '≥ 11 mm', label: 'Minimum Obstacle Clearance' }
    ],
    media: [
      {
        label: 'Official IROS ’26 Poster (HD)',
        type: 'image',
        src: 'media/img/geoshield_poster.png',
        caption: 'Official IEEE IROS 2026 AIM-Ctrl Workshop Poster (Pittsburgh, 1 Oct 2026) — QR code verified scannable.',
        plate: true
      },
      {
        label: 'Moving + Rotating (GIF)',
        type: 'gif',
        src: 'media/gif/cbf_dynamic_transrotate.gif',
        caption: 'Lossless 720×620 closed-loop rollout with simultaneously translating and rotating obstacles (0 contacts).',
        plate: true
      },
      {
        label: 'Expanding + Rotating (GIF)',
        type: 'gif',
        src: 'media/gif/cbf_expanding_rotating.gif',
        caption: 'Closed-loop steering around deforming (expanding + rotating) obstacles without re-synthesis.',
        plate: true
      },
      {
        label: '6-Obstacle Generalization (GIF)',
        type: 'gif',
        src: 'media/gif/cbf_gen_6obs.gif',
        caption: 'Zero-shot pose generalization across 6 randomized obstacles maintaining ≥ 11 mm clearance.',
        plate: true
      },
      {
        label: 'Learned CBF Contour (HD)',
        type: 'image',
        src: 'media/img/cbf_learned_cbf.png',
        caption: 'Learned composite barrier Bφ(x) showing zero-level safety boundary (purple dashed) and inflated 10 mm buffer.',
        plate: true
      },
      {
        label: 'Safety Vector Field (HD)',
        type: 'image',
        src: 'media/img/cbf_vector_field.png',
        caption: 'Closed-loop safety field ẋ = fθ(x) + u_safe(x) diverting cleanly around obstacles and reconverging to demo.',
        plate: true
      },
      {
        label: 'Paper Fig. 1: Architecture (4K)',
        type: 'image',
        src: 'media/img/geoshield_paper_fig1_arch.png',
        caption: 'Official Paper Fig. 1: PointNet composite barrier, nominal Neural ODE flow, corridor CLF, and online CLF-CBF-QP + exact geometric backstop (Prop. 1).',
        plate: true
      },
      {
        label: 'Paper Results: Benchmarks (a–c)',
        type: 'image',
        src: 'media/img/geoshield_paper_bars3.png',
        caption: 'Official Paper Benchmarks: (a) 100% safety across 36 held-out generalization scenes vs. five baselines, (b) 98% novel-shape recall vs. 55% CN-CBF, (c) augmentation ablation.',
        plate: true
      },
      {
        label: 'Zero-Shot 5-Obstacle Scene',
        type: 'image',
        src: 'media/img/geoshield_paper_gen.png',
        caption: 'Representative zero-shot scene with five randomly posed and scaled obstacles: perturbed rollouts, learned composite barrier, and filtered streamlines.',
        plate: true
      },
      {
        label: 'Moving & Rotating Timeline',
        type: 'image',
        src: 'media/img/geoshield_paper_dyn.png',
        caption: 'Closed-loop obstacle avoidance as the central region translates and rotates across τ = 0.00 → 0.71 with online per-step barrier re-evaluation.',
        plate: true
      },
      {
        label: '30-Rollout Clearance Stats',
        type: 'image',
        src: 'media/img/geoshield_paper_stats.png',
        caption: 'Distributions over 30 nominal perturbed rollouts: path 12.9 ± 1.0 cm, min clearance 15.9 ± 0.4 mm (0 penetrations), max deviation 14.1 ± 4.1 mm.',
        plate: true
      }
    ],
    overview:
      'Carried out during a research internship at HiRo Lab, Indian Institute of Science (IISc), Bengaluru and accepted at the IEEE IROS 2026 Workshop on AI Meets Control (AIM-Ctrl, Pittsburgh, 1 Oct 2026 — A. K. Singh, V. Buereddy, R. Prakash). Pairs a progress-conditioned Neural ODE dynamical system and quadratic CLF with a pose-generalizing composite neural CBF encoded directly from obstacle point clouds, backed by an exact discrete-time geometric non-penetration guarantee (Prop. 1).',
    highlights: [
      '<strong>Permutation-Invariant PointNet Barrier:</strong> Encodes arbitrary obstacle point clouds P<sub>j</sub> into a 64D embedding e<sub>j</sub>, evaluates one shared conditional CBF on relative coordinates (x − c<sub>j</sub>)/σ, and fuses via conservative smooth-min (β = 1000).',
      '<strong>4-Stage Real-Time Safety Filter (OSQP):</strong> Combines tangential go-around guidance (g ⊥ ∇B), CLF-CBF-QP (γ = 3, α = 4, λ = 0.5, m = 8 mm), discrete-step bisection guard, and an exact 11 mm analytic SDF backstop (Prop. 1).',
      '<strong>106-Rollout FR3 Validation:</strong> 30/30 nominal perturbed starts, 72 unseen pose/scale scenes (0 contacts), and 4/4 moving-obstacle runs — 0 contacts across all 106 rollouts and 98% unsafe detection on completely unseen shapes.'
    ],
    formula:
`Flow:     f_θ(x, s) = v_φ(x̃, s) + K_f (x_ref(s) - x),  dt = 10 ms
Barrier:  B(x) = -(1/β) ln Σⱼ exp(-β bⱼ(x)),            β = 1000
QP:       min ‖u‖² + λε²  s.t. ∇Bᵀ(f_eff+u) ≥ -γ(B-m),  ∇Vᵀ(f_eff+u) ≤ -αV+ε
Prop. 1:  sdf(x_{k+1}) ≥ m_g = 11 mm  (L_c v_max Δt = 6.6 mm < 22 mm)`,
    benchmarkTitle: '106-Rollout Franka Research 3 Summary (IROS ’26 Poster)',
    benchmarkHeaders: ['Scenario', 'Rollouts', 'Contacts', 'Reached Goal'],
    benchmarkRows: [
      { cells: ['Nominal, perturbed starts', '30', '0', '30 / 30'], highlight: false },
      { cells: ['Random pose & scale (unseen)', '72', '0', '21 / 72'], highlight: false },
      { cells: ['Moving obstacle', '4', '0', '4 / 4'], highlight: false },
      { cells: ['Total (All Scenarios)', '106', '0', '55 / 106'], highlight: true }
    ],
    stack: ['Python', 'PyTorch', 'OSQP', 'MuJoCo', 'Neural ODEs', 'PointNet', 'CLF-CBF-QP', 'Franka Research 3'],
    links: [
      { label: 'Download Poster (PDF)', url: 'papers/GeoShield-LfD_AIM-Ctrl_poster.pdf', primary: true },
      { label: 'GitHub Repository', url: 'https://github.com/Zeista01/learned_cbf_for_expert_trajectory', primary: false },
      { label: 'OpenReview', url: 'https://openreview.net/group?id=IEEE.org/IROS/2026/Workshop/AIM-Ctrl/Authors&referrer=%5BHomepage%5D(%2F)', primary: false }
    ]
  },

  'qbot-lqr': {
    kicker: '03 · IIT (BHU) Varanasi · Real Hardware Control · MATLAB/Simulink & QUARC',
    title: 'QBot Trajectory Tracking using Time-Varying LQR',
    subtitle: 'Backward Riccati LQR controller validated sim-to-hardware on a physical differential-drive Quanser QBot',
    kpis: [
      { value: 'Real Hardware', label: 'Quanser QBot + QUARC' },
      { value: 'ode45', label: 'Backward Riccati Solver' },
      { value: '2.2 kg', label: 'R = 34.5 mm · d = 192 mm' },
      { value: 'Circle + Cosine', label: 'Tracked Reference Paths' }
    ],
    media: [
      {
        label: 'Hardware: Circular Run',
        type: 'video',
        src: 'media/video/qbot_cir.mp4',
        poster: 'media/video/qbot_cir_poster.jpg',
        caption: 'Physical Quanser QBot tracking a circular trajectory in real time via QUARC with encoder IK feedback.',
        plate: false
      },
      {
        label: 'Hardware: Cosine Run',
        type: 'video',
        src: 'media/video/qbot_cos.mp4',
        poster: 'media/video/qbot_cos_poster.jpg',
        caption: 'Physical Quanser QBot tracking an arbitrary smooth cosine reference trajectory.',
        plate: false
      },
      {
        label: 'Quanser QBot Platform (2K)',
        type: 'image',
        src: 'media/img/qbot_bot.jpg',
        caption: 'Physical Quanser QBot differential-drive platform (Raspberry Pi 4, LiDAR, RealSense D435, wheel encoders).',
        plate: false
      },
      {
        label: 'Simulink Architecture (HD)',
        type: 'image',
        src: 'media/img/qbot_simulink.jpg',
        caption: 'Full MATLAB/Simulink closed-loop LQR architecture with ode45 Riccati solver, low-pass filter, and QUARC I/O.',
        plate: true
      },
      {
        label: 'Circular Tracking Plot (3K)',
        type: 'image',
        src: 'media/img/qbot_tracking.png',
        caption: 'Experimental vs. reference circular tracking (R = 0.4 m) confirming steady-state convergence after startup transient.',
        plate: true
      },
      {
        label: 'Cosine Experimental Plot',
        type: 'image',
        src: 'media/img/qbot_cosine_exp.png',
        caption: 'Experimental XY trajectory tracking on the arbitrary smooth cosine reference path.',
        plate: true
      },
      {
        label: 'DDWMR Kinematic Schematic',
        type: 'image',
        src: 'media/img/qbot_schematic.png',
        caption: 'Non-holonomic differential-drive kinematic model (R = 0.0345 m, wheelbase d = 0.192 m, I = 0.0757 kg·m²).',
        plate: true
      }
    ],
    overview:
      'Developed during a summer research internship at IIT (BHU), Varanasi. Designed, simulated, and deployed a finite-horizon time-varying Linear Quadratic Regulator for real-time trajectory tracking on a physical differential-drive Quanser QBot through MATLAB/Simulink and the Quanser QUARC real-time interface.',
    highlights: [
      '<strong>Time-Varying Linearization &amp; Riccati Integration:</strong> Linearized the non-holonomic unicycle kinematic model around reference paths at every timestep and solved the matrix Riccati differential equation backward via ode45.',
      '<strong>Sim-to-Hardware Transfer:</strong> Closed the feedback loop on the physical Quanser QBot using inverse-kinematics pose estimation from wheel encoders and low-pass filtering of motor commands.',
      '<strong>Multi-Path Hardware Validation:</strong> Confirmed stable steady-state tracking across circular trajectories (radii 0.40 m, 0.45 m, 0.50 m) and a smooth cosine path after an initial ~2 s startup transient, staying well within actuator limits.'
    ],
    formula:
`Model:    ẋ sinθ - ẏ cosθ = 0,  X = [x, y, θ]ᵀ,  u = [v, ω]ᵀ
Cost:     J = ∫₀ᵀ (Xᵀ Q X + uᵀ R u) dt + X(T)ᵀ F X(T)
Weights:  Q = F = diag(8, 8, 10),  R = diag(10, 10)
Control:  u(t) = u_nom(t) - K(t)(X(t) - X_ref(t))`,
    stack: ['MATLAB', 'Simulink', 'Quanser QUARC', 'LQR', 'ode45', 'Differential Drive', 'State Estimation'],
    links: [
      { label: 'GitHub Repository', url: 'https://github.com/Zeista01/LQR-control-on-DDWMR/tree/main', primary: true },
      { label: 'Technical Report (PDF)', url: 'https://drive.google.com/file/d/1LN1wCObXNlkXQMuBtIEajddChEQ0zk-K/preview', primary: false }
    ]
  },

  'adas-carla': {
    kicker: '04 · Autonomous Driving · CARLA Simulator · PyTorch Vision',
    title: 'ADAS Simulation & Real-Time Lane Segmentation',
    subtitle: 'Pure Pursuit path tracking, constant-spacing car follower, and 78.99 FPS U-Net lane perception in CARLA',
    kpis: [
      { value: '78.99 FPS', label: 'U-Net Inference (NVIDIA T4)' },
      { value: '12.7 ms', label: 'Per-Frame Segmentation Latency' },
      { value: '3 Modules', label: 'Pure Pursuit · Follower · U-Net' }
    ],
    media: [
      {
        label: 'Pure Pursuit Steering (30 fps)',
        type: 'video',
        src: 'media/video/adas_ppc.mp4',
        poster: 'media/video/adas_ppc_poster.jpg',
        caption: 'Geometric Pure Pursuit lookahead steering on a kinematic bicycle model through CARLA urban streets.',
        plate: false
      },
      {
        label: 'Car Follower HUD',
        type: 'video',
        src: 'media/video/adas_carfollower.mp4',
        poster: 'media/video/adas_carfollower_poster.jpg',
        caption: 'Constant inter-vehicle distance regulation behind a dynamic lead vehicle with real-time distance/speed readout.',
        plate: false
      },
      {
        label: 'CARLA + Lane Mask Sync',
        type: 'video',
        src: 'media/video/adas_combined.mp4',
        poster: 'media/video/adas_combined_poster.jpg',
        caption: 'Synchronized dashboard camera feed and real-time PyTorch U-Net lane segmentation stream.',
        plate: false
      },
      {
        label: 'Lane Mask Predictions (HD)',
        type: 'image',
        src: 'media/img/adas_lane.png',
        caption: 'Qualitative U-Net lane predictions vs. ground-truth masks across straight and curved highway scenarios.',
        plate: true
      },
      {
        label: 'MIoU & Dice Convergence',
        type: 'image',
        src: 'media/img/adas_miou.png',
        caption: 'Monotonic MIoU and Dice improvement under combined Dice + BCE loss (AdamW + ReduceLROnPlateau).',
        plate: true
      },
      {
        label: 'Tracked Waypoint Trajectory',
        type: 'image',
        src: 'media/img/adas_traj.png',
        caption: 'Pure Pursuit path-tracking accuracy against generated CARLA road waypoints.',
        plate: true
      }
    ],
    overview:
      'Integrated three core Advanced Driver Assistance subsystems inside the CARLA urban driving simulator: geometric Pure Pursuit lateral path tracking, longitudinal car-following distance regulation, and a PyTorch U-Net real-time lane segmentation model.',
    highlights: [
      '<strong>Geometric Pure Pursuit Control:</strong> Implemented lookahead waypoint tracking on a kinematic bicycle model to steer smoothly along curved CARLA town routes.',
      '<strong>Distance-Regulated Car Follower:</strong> Maintains a safe constant inter-vehicle gap behind a dynamic lead vehicle in simulation.',
      '<strong>78.99 FPS U-Net Lane Perception:</strong> Trained a PyTorch U-Net encoder-decoder on the CARLA Lane Detection dataset with combined Dice + BCE loss, AdamW, and ReduceLROnPlateau scheduling, reaching 78.99 FPS (12.7 ms/frame) on an NVIDIA Tesla T4.'
    ],
    formula:
`Steering:    δ = arctan( (2 L sin α) / L_d )
Loss:        L = L_Dice + L_BCE  (AdamW + ReduceLROnPlateau)
Inference:   78.99 FPS  (12.7 ms / frame on NVIDIA Tesla T4)`,
    stack: ['Python', 'CARLA', 'PyTorch', 'OpenCV', 'U-Net', 'Pure Pursuit', 'Computer Vision'],
    links: [
      { label: 'GitHub Repository', url: 'https://github.com/Zeista01/Advanced-Driving-Assistance-System-', primary: true }
    ]
  },

  'bipedal-robot': {
    kicker: '05 · Hardware Demonstrator · Fusion 360 · Arduino + PCA9685 · C.V. Raman Expo',
    title: 'Bipedal Walking Robot',
    subtitle: '2-DoF & 3-DoF DH inverse kinematics, parametric 3D-printed CAD, and 6-servo CoM-stabilized walking hardware',
    kpis: [
      { value: '6 Servos', label: 'Hip, Knee & Foot per Leg' },
      { value: '2-DoF & 3-DoF', label: 'DH Geometric FK / IK' },
      { value: 'PCA9685 I2C', label: 'Arduino UNO Actuation' },
      { value: 'Expo Showcase', label: 'C.V. Raman Technology Expo' }
    ],
    media: [
      {
        label: 'Walking Hardware Demo (HD)',
        type: 'video',
        src: 'media/video/biped_walk_hd.mp4',
        poster: 'media/video/biped_walk_hd_poster.jpg',
        caption: 'HD-enhanced hardware capture of the 3D-printed bipedal robot executing walking gaits via Arduino UNO + PCA9685.',
        plate: false
      },
      {
        label: 'Fusion 360 CAD Turntable (HD)',
        type: 'video',
        src: 'media/video/biped_cad_hd.mp4',
        poster: 'media/video/biped_cad_hd_poster.jpg',
        caption: 'Cleanly cropped parametric mirrored 2-DoF leg mechanical assembly in Autodesk Fusion 360.',
        plate: true
      },
      {
        label: '2-DoF IK Trajectory (GIF)',
        type: 'gif',
        src: 'media/gif/biped_ik.gif',
        caption: 'Python XY-plane DH inverse kinematics tracing sinusoidal swing + straight-line stance trajectories.',
        plate: true
      },
      {
        label: 'Assembled Hardware (HD)',
        type: 'image',
        src: 'media/img/biped_photo.jpg',
        caption: 'Finished 3D-printed 6-servo bipedal robot showcased at the C.V. Raman Technology Expo, VNIT Nagpur.',
        plate: false
      },
      {
        label: 'Arduino & PCA9685 Wiring',
        type: 'image',
        src: 'media/img/biped_wiring.jpg',
        caption: 'Embedded wiring harness connecting Arduino UNO to the 16-channel PCA9685 I2C servo driver and 5V supply.',
        plate: false
      }
    ],
    overview:
      'End-to-end mechanical, kinematic, and embedded build of a 3D-printed bipedal walking robot—from analytical Denavit-Hartenberg forward/inverse kinematics and MATLAB gait simulation to Autodesk Fusion 360 CAD, 3D fabrication, and 6-servo CoM-stabilized walking execution on Arduino hardware.',
    highlights: [
      '<strong>Analytical FK/IK &amp; Gait Synthesis:</strong> Derived 2-DoF and 3-DoF geometric DH kinematics in Python to trace sinusoidal swing arcs paired with straight-line stance retractions, exporting joint-angle lookup tables directly for Arduino.',
      '<strong>Mechanical Design &amp; Actuation:</strong> Modeled mirrored parametric leg assemblies in Autodesk Fusion 360, 3D-printed and fitted components, and actuated 6 servos (hip, knee, and balancing foot servo per leg) over I2C via PCA9685.',
      '<strong>CoM Balance &amp; Public Showcase:</strong> Developed a center-of-mass stabilization routine verified in MATLAB before hardware deployment; showcased live at the C.V. Raman Technology Expo at VNIT Nagpur.'
    ],
    stack: ['Python', 'MATLAB', 'C / Arduino', 'Autodesk Fusion 360', 'PCA9685', 'DH Kinematics', '3D Printing'],
    links: [
      { label: 'GitHub Repository', url: 'https://github.com/Zeista01/Bipedal-Robot', primary: true }
    ]
  },

  'cartpole-playground': {
    kicker: 'Side Project 01 · Browser-Native Control Systems Simulator · Vanilla JS + HTML5 Canvas',
    title: 'Inverted Pendulum Control Playground (LQR vs MPC vs PID)',
    subtitle: 'Real-time 500 Hz nonlinear RK4 cart-pole simulator with CARE LQR, receding-horizon MPC, dual-loop PID & live gain tuning',
    kpis: [
      { value: '500 Hz', label: 'Nonlinear RK4 Physics (dt = 2 ms)' },
      { value: 'N = 22', label: 'MPC Shooting Horizon (0.55 s)' },
      { value: 'CARE + DK', label: 'Riccati Gains & Closed-Loop λ' },
      { value: '0 Deps', label: 'Pure JavaScript & HTML5 Canvas' }
    ],
    media: [
      {
        label: 'MPC N=22 Ghost Rollout (HD)',
        type: 'image',
        src: 'media/img/cartpole_mpc_hd.jpg',
        caption: 'Live MPC receding-horizon shooting recovery from 37.17° with cyan N=22 predicted trajectory fan, linearised A/B matrices, eigenvalues, and live telemetry plots.',
        plate: false
      },
      {
        label: 'LQR CARE Stabilization (HD)',
        type: 'image',
        src: 'media/img/cartpole_lqr_hd.jpg',
        caption: 'Active CARE-based LQR disturbance rejection (K = [10.0, 15.3, −64.3, −9.8]) displaying closed-loop eigenvalues λ of (A − BK) and real-time control effort u(t).',
        plate: false
      },
      {
        label: 'MPC Predicted Rollout Fan',
        type: 'image',
        src: 'media/img/cartpole_mpc_fan.jpg',
        caption: 'Close-up of the cart-pole rail and receding-horizon MPC predicted trajectory fan computed across 22 nonlinear RK4 lookahead steps (Δt = 25 ms).',
        plate: false
      }
    ],
    overview:
      'Built a browser-native, zero-dependency control-systems simulator for the inverted pendulum on a cart using Vanilla JavaScript and the HTML5 Canvas API. Supports real-time controller switching across CARE-based LQR, receding-horizon nonlinear shooting MPC, and dual-loop PID with anti-windup—complete with interactive disturbance kicks, live gain tuning (T key), phase portraits, side-by-side metrics, and CSV trajectory logging.',
    highlights: [
      '<strong>Full Nonlinear RK4 Dynamics (500 Hz):</strong> Integrates the exact coupled Lagrangian cart-pole equations (M = 1.0 kg, m = 0.3 kg, L = 0.6 m, b = 0.1, |u| ≤ 30 N) at dt = 0.002 s without small-angle approximations.',
      '<strong>CARE LQR &amp; Eigenvalue HUD:</strong> Solves the continuous-time Algebraic Riccati Equation for Q = diag(1, 0.8, 20, 2.5), R = 0.01 yielding K = [10.0, 15.3, −64.3, −9.8], and computes all four closed-loop eigenvalues of (A − BK) via the Durand-Kerner algorithm.',
      '<strong>Receding-Horizon Nonlinear MPC &amp; Dual-Loop PID:</strong> Runs warm-started batch gradient-descent shooting (N = 22 steps × 25 ms = 0.55 s, 12 iterations/frame) visualizing predicted rollouts as a cyan ghost fan, alongside a model-free dual-loop PID (Kp_θ = 64, Kd_θ = 9.8, Kp_x = 10, Kd_x = 15.3) with ±8.0 N·s integral anti-windup.'
    ],
    formula:
`Plant:    (M+m sin²θ)ẍ = F-bẋ+mLθ̇²sinθ+mg sinθ cosθ (RK4 500 Hz)
LQR:      AᵀP+PA-(1/R)PBBᵀP+Q = 0 ⇒ K = [10, 15.3, -64.3, -9.8]
MPC:      min Σ(Q·xₖ²+R·uₖ²)+Qf·x_N², |uₖ|≤30 N (N=22, 0.55 s)
Dual PID: u = PID_θ(θ) - PID_x(x),  anti-windup |∫e dt| ≤ 8 N·s`,
    benchmarkTitle: 'Implemented Controller Architecture (cart_pole-demo)',
    benchmarkHeaders: ['Controller', 'Formulation', 'Online Cost'],
    benchmarkRows: [
      { cells: ['LQR', 'CARE K = R⁻¹BᵀP + Durand-Kerner λ', 'O(1) @ 500 Hz'], highlight: false },
      { cells: ['MPC', 'Warm-started shooting (N=22, 12 iters)', 'O(Nh² · Ni)'], highlight: true },
      { cells: ['Dual PID', 'Angle + cart PID (±8 N·s anti-windup)', 'O(1) @ 500 Hz'], highlight: false }
    ],
    stack: ['JavaScript', 'HTML5 Canvas', 'Control Theory', 'LQR / CARE', 'Nonlinear MPC', 'Dual-Loop PID', 'RK4 Physics'],
    links: [
      { label: 'Launch Live Demo', url: 'https://zeista01.github.io/cart_pole-demo/', primary: true },
      { label: 'Source Code (GitHub)', url: 'https://github.com/Zeista01/cart_pole-demo', primary: false }
    ]
  },

  'algae-bot': {
    kicker: 'Side Project 02 · Ministry of Education CBDE Funded · Prototype Phase · Mar – May 2026',
    title: 'Autonomous Algae Cleaning Bot',
    subtitle: 'Rs. 58,000 MoE CBDE funded autonomous surface cleaning prototype',
    kpis: [
      { value: '₹58,000', label: 'MoE CBDE Prototype Funding' },
      { value: 'Prototype Phase', label: 'Mechanism & Integration' },
      { value: 'Mar – May 2026', label: 'CBDE Program Cycle' }
    ],
    media: [
      {
        label: 'Hardware Prototype (HD)',
        type: 'image',
        src: 'media/img/algae_bot.jpg',
        caption: 'Autonomous Algae Cleaning Bot physical prototype developed under the Indian Ministry of Education CBDE initiative.',
        plate: false
      }
    ],
    overview:
      'Developing an Autonomous Algae Cleaning Bot under the Capacity Building on Design and Entrepreneurship (CBDE) program—a specialized initiative by the Indian Ministry of Education fostering design thinking and hardware entrepreneurship in Higher Education Institutions.',
    highlights: [
      '<strong>Grant-Backed Hardware Build:</strong> Secured ₹58,000 in prototype funding under the Ministry of Education’s CBDE program.',
      '<strong>System Engineering:</strong> Leading active prototype development spanning mechanical collection-mechanism iteration, embedded/mechatronic system integration, and real-world water-body validation planning.'
    ],
    stack: ['Mechatronics', 'System Integration', 'CAD & Prototyping', 'CBDE / MoE Grant'],
    links: []
  }
};
