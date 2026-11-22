/*
 * Research projects. One object per project; the homepage card and the
 * detail page are both generated from it.
 *
 * detail: true  → the project has its own page (#slug) and "Read the project" links.
 *         false → homepage card only; the detail fields below are kept as drafts.
 * placement: "selected" (Selected Research), "tools" (Tools & Teaching),
 *            "earlier" (Earlier Research)
 * status.key: "ongoing" | "submitted" | "manuscript" | "completed" | "planned"
 * flow: a schematic of the method, always labeled "Schematic" on the page. Never put data in it.
 * tool: optional section about software or hardware others can use.
 * media: real photos, figures, or videos only. Leave empty until provided.
 *        { src: "assets/images/file.jpg", alt: "...", caption: "..." }
 * links: only real, checked URLs. { label, url, verified: true }
 *        Links with verified: false are kept here but not displayed.
 */
window.SITE = window.SITE || {};

window.SITE.projects = [
  /* ------------------------------------------------------------------ */
  {
    slug: "jrf-estimation",
    detail: true,
    placement: "selected",
    title: "Efficient Knee Joint Reaction Force Estimation",
    lab: "NeuRRo Lab",
    labFull: "Neuromuscular and Rehabilitation Robotics Laboratory",
    institution: "University of Michigan",
    timeframe: "Sep 2025 – present",
    people: [
      { role: "Advisor", name: "Chandramouli Krishnan" },
      { role: "Mentor", name: "Thomas Augenstein" }
    ],
    myRole: "Undergraduate research assistant. Built the pipeline and the method independently; first author.",
    status: { key: "ongoing", label: "Ongoing" },
    theme: "Inside the body",
    question:
      "Can walking data be averaged across strides before musculoskeletal simulation, so that knee joint loads are estimated in one run instead of stride by stride, without losing the physics the estimate depends on?",
    summary:
      "I independently built an OpenSim pipeline that estimates knee joint reaction forces from motion capture and force-plate data. To relieve its main bottleneck, I developed an ensemble averaging method that averages strides by gait phase before simulation and restores physical time from the strides that were kept. I benchmarked it against stride-by-stride analyses and turned the workflow into an open-source MATLAB interface for researchers and clinicians who have not used OpenSim.",
    cardMetrics: [
      { value: "84%", label: "less computation time", context: "vs. five-stride analysis" },
      { value: ">99%", label: "less computation time", context: "vs. all-stride analysis" },
      { value: "0.027 BW", label: "RMSE, ACLR group", context: "difference from reference analysis" }
    ],
    why: [
      "Joint reaction forces describe the load transmitted across a joint. They matter for understanding conditions such as recovery after anterior cruciate ligament reconstruction (ACLR), but in most people they cannot be measured directly. They are estimated instead, from motion capture and ground reaction forces, through a chain of musculoskeletal analyses.",
      "In a full walking trial, that chain is repeated for every stride, and static optimization, which solves for muscle forces at every frame, becomes the bottleneck. The cost grows quickly in studies with many participants and conditions. A faster analysis is only useful if it still estimates the same loads."
    ],
    teamNote: null,
    contributions: [
      "Independently built an OpenSim 4.5 pipeline from Qualisys motion capture recordings of 14 participants after ACL reconstruction, covering subject-specific scaling of the Gait2392 model, inverse kinematics, inverse dynamics, static optimization, and joint reaction analysis.",
      "Developed the ensemble averaging method. Marker and ground reaction force data are aligned by gait phase at 101 points and averaged before simulation, then returned to physical time using the mean duration of the retained strides.",
      "Designed the criteria for rejecting abnormal strides, based on vertical force peak, stride duration, and waveform correlation, and stabilized the averaged stride at its boundaries with linear detrending and cyclic padding.",
      "Benchmarked the method against five-stride and all-stride reference analyses, and tested its robustness across 21 time-scaling conditions.",
      "Built the open-source MATLAB interface described below.",
      "Wrote the manuscript as first author and presented an earlier version of the work at EMBC 2026."
    ],
    method: {
      intro:
        "The change is in where averaging happens. Conventional analyses simulate each stride and then average the outputs. Here strides are screened, aligned by gait phase, and averaged first, so the expensive part of the chain runs once per condition. Averaging by phase removes physical time, which inverse dynamics needs, so the averaged stride is rescaled using the mean duration of the strides that were kept.",
      flow: {
        rows: [
          {
            label: "Conventional",
            steps: [
              { t: "Each stride", n: "markers and forces" },
              { t: "Simulate every stride", n: "scale, IK, ID, SO, JRA" },
              { t: "Average outputs", n: "joint reaction forces" }
            ]
          },
          {
            label: "Ensemble averaging",
            steps: [
              { t: "Screen strides", n: "force peak, duration, correlation" },
              { t: "Align and average", n: "101 phase points", hl: true },
              { t: "Restore physical time", n: "mean retained duration", hl: true },
              { t: "Simulate once", n: "scale, IK, ID, SO, JRA" }
            ]
          }
        ]
      }
    },
    evidence: {
      intro:
        "The benchmark used 5 participants after ACLR, each under two conditions, and 5 participants with cerebral palsy (CP). Results were compared with five-stride and all-stride reference analyses of the same recordings.",
      metrics: [
        { value: "0.027", unit: "BW", label: "RMSE, ACLR group", context: "Difference from the reference analysis, in units of body weight" },
        { value: "0.022 ± 0.013", unit: "BW", label: "RMSE, CP group", context: "Difference from the reference analysis" },
        { value: "84%", unit: "", label: "Less computation time", context: "Compared with a five-stride analysis" },
        { value: ">99%", unit: "", label: "Less computation time", context: "Compared with an all-stride analysis" }
      ],
      notes: [
        "Robustness to the time-scaling step was checked across 21 time-scaling conditions."
      ]
    },
    tool: {
      title: "The interface",
      paragraphs: [
        "I turned the pipeline into an open-source MATLAB tool built on the OpenSim API, with three modules for preprocessing, simulation, and visualization. A user enters participant information and the motion capture walking data; the tool then runs filtering, gait event detection, stride screening, manual review, batch simulation, and plotting. Each step can be configured and inspected.",
        "It is written for biomechanics researchers and clinicians who have not used OpenSim, so that the method in the manuscript can be run and checked without rebuilding the pipeline by hand."
      ]
    },
    scope: [
      "The error values compare the averaged approach with conventional analyses of the same data. They show that averaging before simulation reproduces what the slower analyses estimate. They are not a comparison with forces measured inside the joint.",
      "The method is a faster offline analysis. It is not a real-time or wearable estimate of joint load."
    ],
    next: [
      "How should an averaged analysis handle strides that differ for a reason, such as asymmetry or a change in condition, rather than noise?",
      "I have begun exploring how stimulation-related information could enter muscle-driven simulations. This is early work with open modeling questions."
    ],
    outputs: ["P01", "P04"],
    outputsNote:
      "The EMBC poster presented an earlier version of the method. The journal manuscript extends it with more participants and a cerebral palsy data set; the pipeline and interface are the same.",
    links: [
      { label: "Code on GitHub", url: "https://github.com/NeuRRoLab/OpenSim-JRF", verified: false }
    ],
    media: []
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "shoulder-actuator",
    detail: true,
    placement: "selected",
    group: "FREE Lab",
    title: "Soft Pneumatic Actuation for Shoulder Assistance",
    lab: "FREE Lab",
    labFull: null,
    institution: "University of Michigan",
    timeframe: "Apr 2026 – present",
    people: [{ role: "Advisor", name: "Daniel Bruder" }],
    myRole: "Undergraduate research assistant; co-first author",
    status: { key: "submitted", label: "Manuscript submitted" },
    theme: "Generating assistance",
    question:
      "How can a textile pneumatic actuator meet the force, stroke, and space requirements of shoulder assistance, and how does the force measured on the bench become torque at the shoulder?",
    summary:
      "A Y-shaped textile actuator that offsets the gravity torque of the arm during shoulder abduction. I proposed and developed the mapping from bench-measured actuator force to shoulder torque, using actuator path length reconstructed from motion capture to connect bench tests with tests on a mannequin. I also derived the actuator requirements, co-developed the actuator, and worked on posture-dependent pressure commands with a load-dependent correction.",
    cardMetrics: [
      { value: "245 N", label: "measured force", context: "at 207 kPa, 7 cm contraction; 182 N required" },
      { value: "15.4 → 0.951 kPa", label: "pressure-correction RMSE", context: "leave-one-load-out" }
    ],
    why: [
      "Holding the arm away from the body requires a sustained gravity torque at the shoulder. A soft actuator can supply part of that torque while staying light and conformable.",
      "Its output depends on geometry, material, and how it is routed across the body. A force measured on a flat test stand does not directly give the torque the actuator produces at a particular arm posture, because the effective moment arm changes as the arm moves."
    ],
    teamNote:
      "This is team research in FREE Lab. The items below describe my part of it.",
    contributions: [
      "Proposed and developed the mapping from bench-measured actuator force to shoulder assistance torque, using actuator path length reconstructed from motion capture as a common coordinate between bench and mannequin tests and accounting for the changing effective moment arm during abduction.",
      "Derived actuator requirements from arm anthropometry and gravity load: a 9.1 N·m peak moment, 7 cm of contraction, and a 182 N design force.",
      "Co-developed the Y-shaped actuator, with pouch cells in series for stroke and parallel branches for force, fabricated from double-layer 400-denier TPU-coated fabric by CAD-guided CNC heat sealing.",
      "Characterized actuator force during loading and unloading, and extended a pouch actuator model with fabric slack, stretch, compliance, and displacement-offset corrections. Validated force prediction on an actuator excluded from model fitting.",
      "Integrated and calibrated IMUs on the torso, upper arm, and forearm for wearable posture estimation, validated against motion capture.",
      "Generated posture-dependent gravity-compensation pressure commands from shoulder posture, arm parameters, and external load, with an empirical load- and angle-dependent correction."
    ],
    method: {
      intro:
        "Pressure is regulated by the lab platform's existing low-level controller; this work sets the pressure command from the model.",
      flow: {
        rows: [
          {
            label: "Requirement to command",
            steps: [
              { t: "Body size and arm load", n: "9.1 N·m peak moment" },
              { t: "Actuator requirements", n: "7 cm stroke, 182 N" },
              { t: "Design and fabrication", n: "Y-shaped, CNC heat sealed" },
              { t: "Bench characterization", n: "force vs. contraction" },
              { t: "Force to torque mapping", n: "path length from motion capture", hl: true },
              { t: "Pressure command", n: "load-dependent correction", hl: true }
            ]
          }
        ]
      }
    },
    evidence: {
      intro:
        "Bench characterization and tests with the actuator installed on a mannequin. For the pressure correction, five loads were used for leave-one-load-out validation, and four further loads were held out of calibration entirely.",
      metrics: [
        { value: "245", unit: "N", label: "Actuator force", context: "At 207 kPa and 7 cm contraction, about 35% above the 182 N requirement" },
        { value: "0.78", unit: "°", label: "IMU angle RMSE", context: "Shoulder abduction angle, against motion capture" },
        { value: "15.4 → 0.951", unit: "kPa", label: "Pressure-correction RMSE", context: "Before and after correction, leave-one-load-out" },
        { value: "1.34", unit: "kPa", label: "Pressure RMSE, held-out loads", context: "Four loads not used in calibration" }
      ]
    },
    scope: [
      "The kPa errors describe the pressure command after correction. They are not torque errors.",
      "These are bench and mannequin results. They do not measure the assistance a person experiences, comfort, or clinical benefit."
    ],
    next: [
      "The command is calibrated ahead of time. Can the device sense what it actually delivers when fit, load, or posture changes?",
      "I plan to study whether load, stretch, and IMU measurements can estimate the assistive torque, check the estimate against an independent reference, and use it for feedback. This is planned work."
    ],
    outputs: ["P02"],
    outputsNote: "M. Li and P. Li contributed equally to the manuscript.",
    links: [],
    media: []
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "anchoring-vest",
    detail: true,
    placement: "selected",
    group: "FREE Lab",
    title: "Wearable Pneumatic Anchoring for Upper-Body Actuation",
    lab: "FREE Lab",
    labFull: null,
    institution: "University of Michigan",
    timeframe: "2026 – present",
    people: [{ role: "Advisor", name: "Daniel Bruder" }],
    myRole: "Independent project in FREE Lab",
    status: { key: "manuscript", label: "Manuscript in preparation" },
    theme: "Transmitting assistance",
    question:
      "How can an inflatable garment give an actuator a stable place on the body to pull from?",
    summary:
      "An actuator's force reaches the body through its anchor. In an independent project within FREE Lab, I designed and fabricated a parameterized inflatable vest whose hexagonal pouch array contracts in-plane when inflated, built an instrumented anchor-loading rig, and tested the design at three levels: pouch cells, hoop specimens, and the full garment across torso locations and pulling directions.",
    cardMetrics: [
      { value: "66–86%", label: "less lateral displacement", context: "vs. a commercial pack suspension" },
      { value: "7.7–15.4 mm", label: "anchor displacement", context: "at 68.9 kPa, 7 location-direction cases" }
    ],
    why: [
      "An assistive actuator only helps if its force reaches the body through a stable anchor. Straps and harnesses can shift under load, and how much they shift depends on where the anchor sits and which way it is pulled.",
      "An inflatable garment can tighten around the torso when pressurized, but it raises its own questions: how much tension a band can carry, how that tension relates to contact with the body, and how the whole garment behaves under a real pulling load."
    ],
    teamNote: null,
    contributions: [
      "Designed and fabricated a parameterized inflatable vest using a continuous hexagonal pouch array that contracts in-plane when inflated. Garment geometry is generated from shoulder width, chest girth, and neck girth, and the vest is CNC heat sealed from 200-denier TPU-coated nylon.",
      "Characterized pouch cells through stepped load and unload cycles, and quantified hoop tension across multiple loop geometries, relating tension to contact width, local radius, and interface pressure.",
      "Constructed an instrumented anchor-loading rig with motorized loading, a pulley transmission, an inline load cell, and motion capture, and evaluated four torso positions across seven position-direction combinations.",
      "Set up the three-level characterization, from pouch cells to hoop specimens to full-garment anchors, and identified the relationships still needed for tension prediction and for measuring interface pressure while worn."
    ],
    method: {
      intro:
        "Each level of testing answers a different question, and the links between levels still need to be established.",
      flow: {
        rows: [
          {
            label: "Three levels of testing",
            steps: [
              { t: "Pouch cell", n: "stepped load and unload" },
              { t: "Hoop specimen", n: "tension, width, radius" },
              { t: "Full garment", n: "anchor displacement under load", hl: true }
            ]
          }
        ]
      }
    },
    evidence: {
      intro:
        "Full-garment tests on the loading rig at four torso positions and seven position-direction combinations, with the vest at 68.9 kPa.",
      metrics: [
        { value: "7.7–15.4", unit: "mm", label: "Anchor displacement", context: "Range across tested position-direction combinations at 68.9 kPa" },
        { value: "66–86%", unit: "", label: "Less lateral displacement", context: "Compared with a commercial backpack suspension" },
        { value: "Comparable", unit: "", label: "Downward displacement", context: "Similar to the commercial suspension" }
      ]
    },
    scope: [
      "The 66–86% range applies to lateral loading only. Downward displacement was similar to the commercial system.",
      "The vest is a mechanical interface. It does not measure muscle or joint forces.",
      "The hoop relations approximate interface pressure. They are not direct pressure measurements on a wearer, and they do not establish comfort."
    ],
    next: [
      "Can pouch and hoop tests predict how the full garment will move under load?",
      "How does tension in the band relate to pressure measured directly on the body?"
    ],
    outputs: ["P03"],
    outputsNote: "The manuscript is being prepared with M. Li, H. Liu, and D. Bruder.",
    links: [],
    media: []
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bayesian-pid",
    detail: true,
    placement: "tools",
    title: "Bayesian PID Tuning for Hands‑On Engineering Education",
    lab: "ME 350",
    labLabel: "Course",
    labFull: "Design and Manufacturing II",
    institution: "University of Michigan",
    timeframe: "May 2026 – present",
    people: [
      { role: "Advisor", name: "Chinedum Okwudire" },
      { role: "With", name: "Mike Umbriac and the ME 350 teaching team" }
    ],
    myRole: "Tool development, hardware testing, and tutorials for the ME 350 teaching team",
    status: { key: "ongoing", label: "In course use" },
    theme: "Tools",
    question:
      "Each PID trial on a physical mechanism takes real time and gives a noisy result. How can a few trials guide tuning, and how can students see why one set of gains is better than another?",
    summary:
      "A Python–Arduino tool that tunes PID gains on a physical linkage from measured step responses. With only a few gains to tune and every trial a noisy physical run, the tool uses Gaussian-process Bayesian optimization rather than more data-hungry learning methods. Repeated tests against a relay-based autotuner confirmed shorter settling time at three encoder targets. The tool and its tutorials are used in ME 350.",
    cardMetrics: [
      { value: "29%, 47%, 27%", label: "shorter settling time", context: "three targets, vs. relay autotuner" }
    ],
    why: [
      "In ME 350 Design and Manufacturing II, students tune controllers on real motor mechanisms. Manual tuning is slow and hard to compare across groups. A relay-based autotuner gives a starting point, though not necessarily the best response for a given target.",
      "The tuning problem has a clear physical object, only three gains, and evaluations that each take a real run of the mechanism and are affected by noise and mechanical differences. Gaussian-process Bayesian optimization suits that setting: it chooses the next trial from a model of all previous trials and needs far fewer runs than learning methods such as reinforcement learning.",
      "The course has about 230 students in Fall 2026, with different equipment and backgrounds. The tool therefore has to explain what it is doing and show results students can compare, rather than act as a black box."
    ],
    teamNote: null,
    contributions: [
      "Designed a Bayesian PID tuning tool and supporting tutorials: students start from safe manual gains, and a Gaussian-process surrogate with constrained expected improvement guides the search from measured step responses.",
      "Reassembled and tested the Arduino-controlled linkage, and benchmarked the tuner against a relay-based autotuner with repeated tests and re-tests of candidate gains.",
      "Implemented a Python–Arduino interface for target-position control, gain selection, serial communication, and reporting of settling time, rise time, and overshoot.",
      "Packaged the application as a Windows executable and tested it with the physical mechanism on a lab computer, with software travel limits and firmware checks.",
      "Developed an AI-assisted Arduino programming module: a GSI-led limit-switch walkthrough followed by independent toggle-switch and proximity-sensor exercises, in which students state the circuit facts, explain the generated code, and verify it on hardware."
    ],
    method: {
      intro: null,
      flow: {
        rows: [
          {
            label: "Tuning loop",
            steps: [
              { t: "Safe starting gains", n: "manually usable" },
              { t: "Run step response", n: "physical linkage" },
              { t: "Update model", n: "Gaussian process" },
              { t: "Choose next gains", n: "constrained EI", hl: true },
              { t: "Re-test best gains", n: "repeatability check", hl: true }
            ]
          }
        ]
      }
    },
    evidence: {
      intro:
        "Repeated tests on the lab mechanism, compared with a relay-based autotuner at encoder targets of 150, 350, and 600 counts.",
      metrics: [
        { value: "29%", unit: "", label: "Shorter settling time", context: "Target 150" },
        { value: "47%", unit: "", label: "Shorter settling time", context: "Target 350" },
        { value: "27%", unit: "", label: "Shorter settling time", context: "Target 600" }
      ],
      notes: [
        "A fourth target produced one faster result that did not repeat, so it is not counted as an improvement."
      ]
    },
    scope: [
      "The settling-time results come from repeated tests on the lab mechanism. Course use describes where the tool runs; it is not a study of learning outcomes.",
      "The AI-assisted exercises teach students to check generated code against their circuit. They have not been evaluated as an educational intervention."
    ],
    next: [
      "How well do gains tuned on one mechanism transfer to other student builds of the same design?"
    ],
    outputs: [],
    links: [],
    media: []
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "bone-scaffolds",
    detail: true,
    placement: "earlier",
    title: "Image-Informed Design of Porous Bone Scaffolds",
    lab: "Sichuan University",
    labFull: null,
    institution: "Sichuan University",
    timeframe: "Sep 2024 – Aug 2025",
    people: [{ role: "Advisors", name: "Kang Li and Guangwu Qian" }],
    myRole: "Target estimation, lattice generation, and imaging workflow",
    status: { key: "completed", label: "Earlier research" },
    theme: "Earlier research",
    question:
      "How can imaging of a patient's healthy bone set local mechanical targets for a porous implant, and how can those targets become a lattice that is generated automatically?",
    summary:
      "Bone properties inside a tumor defect cannot be read from CT, so local stiffness targets were estimated by mirroring the healthy bone on the other side, then turned into parameterized Voronoi lattices generated in batches. I worked on target estimation, automated lattice generation, and boundary reconstruction, and planned a calibration against mechanical tests.",
    cardMetrics: [],
    why: [
      "Porous metal scaffolds can be tuned so that their stiffness is closer to the surrounding bone. Bone stiffness varies by location, so a useful target has to be local. Inside a tumor defect it cannot be read from imaging at all, which is why the healthy contralateral bone is used as the reference."
    ],
    teamNote: null,
    contributions: [
      "Estimated local elastic modulus targets by mirroring the healthy contralateral bone onto segmented CT defects, partitioning each defect into 6 mm cubes, and applying empirical relationships between CT intensity, density, and modulus in each cube.",
      "Automated parametric lattice generation and batch STL export in nTopology from tabulated inputs for strut diameter, seed spacing, spatial distribution, and lattice size.",
      "Developed Voronoi seed extraction, merging, and boundary filtering to fit lattices to defect geometry and smooth transitions between neighboring cubes.",
      "Worked on scripts for remeshing (Geomagic), volume meshing (HyperMesh), and finite element model setup (Abaqus) toward batch analysis of the lattice library, and designed a strut-diameter calibration against measured modulus and yield strength.",
      "Curated and classified more than 10,000 X-ray, CT, and MRI images from over 100 patients, co-developing the classification standard with my advisor, and prepared the data set for clinician annotation."
    ],
    method: {
      intro: null,
      flow: {
        rows: [
          {
            label: "Image to structure",
            steps: [
              { t: "CT of healthy side", n: "mirrored reference" },
              { t: "Local targets", n: "intensity → density → modulus", hl: true },
              { t: "Parametric lattice", n: "Voronoi, batch generated" },
              { t: "Boundary rebuild", n: "geometry check" },
              { t: "Calibration", n: "planned", planned: true }
            ]
          }
        ]
      }
    },
    evidence: {
      intro: "A quarter-sphere test compared original and regenerated lattice surfaces.",
      metrics: [
        { value: "0.058", unit: "mm", label: "RMS surface deviation", context: "Original vs. regenerated digital lattice" }
      ]
    },
    scope: [
      "The 0.058 mm value compares two digital surfaces. It is not print accuracy, implant fit, or a mechanical prediction error.",
      "The meshing and simulation steps were developed as separate scripts. They are not yet one fully automated pipeline.",
      "The calibration plan aims for under 10% difference between simulated and measured properties. That target has not been shown to be met.",
      "The 6 mm cubes are a spatial division of the defect region, not a pore size or imaging resolution."
    ],
    next: [
      "The project specified the data requirements for a planned model that would retrieve lattice designs from a target modulus. I did not train or validate that model."
    ],
    outputs: [],
    links: [],
    media: []
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "robotic-ultrasound",
    detail: true,
    placement: "earlier",
    title: "Multimodal Perception for Robotic Ultrasound",
    lab: "Sichuan University",
    labFull: null,
    institution: "Sichuan University",
    timeframe: "Sep 2024 – Oct 2025",
    people: [{ role: "Advisor", name: "Qi Lu" }],
    myRole: "Team of five; perception, robot interface, and technical planning",
    status: { key: "completed", label: "Earlier research" },
    theme: "Earlier research",
    question:
      "How can a robot combine vision, ultrasound, force, and pose information to position a probe and keep the contact needed for a usable image?",
    summary:
      "An early framework for robotic ultrasound scanning on a phantom. I implemented depth-assisted target localization, verified the interface that sends actions to the robot, and helped design the multimodal state and reward for probe positioning and contact.",
    cardMetrics: [],
    why: [
      "Ultrasound image quality depends on where the probe is and how it presses. A robot that scans on its own has to find the target, move there, and regulate contact, while the image and force readings change with every motion."
    ],
    teamNote:
      "This was a five-person team project built on the lab's existing platform: a Franka Panda arm, a six-axis force/torque sensor, an ultrasound system, and impedance control.",
    contributions: [
      "Decomposed autonomous scanning into visual pre-localization, multimodal perception, learning-based action selection, and compliant execution, and wrote the proposal and technical roadmap for the funded student innovation project.",
      "Extended the platform with depth camera input and a Python-to-Simulink action interface, supporting compliant probe contact with a phantom and synchronized force, image, and robot-state data.",
      "Implemented initial target localization with YOLOv5 and a RealSense depth camera, converting 2D detections into 3D positions in the camera frame.",
      "Designed a multimodal state representation fusing ultrasound images, six-axis force and torque, robot pose, and depth point clouds, with short image and force histories.",
      "Formulated a reward based on target arrival, image quality, contact-force limits, and unnecessary motion, and compared soft actor-critic variants with prioritized experience replay in a standard benchmark environment."
    ],
    method: {
      intro: null,
      flow: {
        rows: [
          {
            label: "Planned pipeline",
            steps: [
              { t: "Visual pre-localization", n: "YOLOv5 + depth", hl: true },
              { t: "Multimodal state", n: "image, force, pose, points" },
              { t: "Action selection", n: "learning-based, explored" },
              { t: "Compliant execution", n: "existing impedance control" }
            ]
          }
        ]
      }
    },
    evidence: null,
    scope: [
      "This was an early framework with component implementations.",
      "The reinforcement-learning comparison ran in a standard benchmark environment (Pendulum), not on ultrasound scans. The system was not tested autonomously on patients."
    ],
    next: [],
    outputs: [],
    links: [],
    media: []
  }
];
