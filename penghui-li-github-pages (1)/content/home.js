/*
 * One-page homepage. Everything a reader sees is here, in display order.
 * Keep each "what" to one or two sentences; detailed drafts stay in projects.js.
 *
 * media items:
 *   { type: "image", src, alt, caption }
 *   { type: "video", src, poster, caption }          // muted, looping, plays inline
 *   { type: "toggle", a: {src,label}, b: {src,label}, caption }  // two real frames, alternating
 *   { type: "illustration", key }                    // line drawing until a photo exists
 */
window.SITE = window.SITE || {};

window.SITE.home = {
  name: "Penghui Li",
  nameNative: "李鹏辉",
  role: "Mechanical Engineering, University of Michigan",
  degree: "B.S.E. expected May 2027",
  email: "lpenghui@umich.edu",
  statement:
    "I want to build machines that work with the human body. My research combines biomechanics, soft robotics, and control, and I like to test ideas on real hardware.",
  epigraph: {
    zh: "君子生非异也，善假于物也。",
    en: "The wise are not born different from others; they are good at making use of things.",
    source: "Xunzi, Encouraging Learning (劝学), 3rd century BCE"
  },
  interests: ["Biomechanics", "Soft actuation", "Sensing and estimation", "Experimental robotics", "Control"],
  photo: { src: "assets/images/me-speaking.jpg", alt: "Penghui Li speaking at a podium" },
  cv: null, // set to "assets/Penghui_Li_CV.pdf" once the public CV is added

  research: [
    {
      id: "shoulder",
      featured: true,
      title: "Soft Pneumatic Shoulder Assistance",
      meta: ["FREE Lab", "Advisor: Daniel Bruder", "2026–present"],
      status: "Co-first author · IEEE Transactions on Soft Robotics, under review",
      what:
        "Holding the arm up takes constant effort from the shoulder, and people with weak shoulders tire quickly. This soft fabric actuator inflates to carry the weight of the arm. I co-designed and built it, sized it from arm measurements, and worked out how the force measured on the bench becomes torque at the shoulder of a mannequin. I also added IMU posture sensing and a model that sets the pressure for each arm angle and load.",
      numbers: [
        ["14.6 N·m", "held at 90° with 2 kg added (9.1 N·m needed)"],
        ["245 N", "at 207 kPa and 7 cm contraction"],
        ["15.4 → 0.95 kPa", "pressure error after load correction"]
      ],
      media: [
        { type: "video", src: "assets/video/shoulder-gravity.mp4", poster: "assets/images/shoulder-gravity-poster.jpg", w: 1280, h: 796, label: "Real time", caption: "Gravity support with a 1 kg load. The arm is moved by hand and released, and the actuator holds it in place.",
          notes: [
            { text: "Soft actuator, inflated", at: [1120, 210], anchor: "middle", line: [1120, 190, 990, 95] },
            { text: "Let go anywhere: the arm stays", at: [560, 610], anchor: "middle" }
          ] }
      ],
      strip: [
        { type: "image", src: "assets/images/shoulder-making.jpg", alt: "CNC heat sealing the actuator pattern into blue TPU-coated fabric", caption: "CNC heat sealing" },
        { type: "video", src: "assets/video/shoulder-planar.mp4", poster: "assets/images/shoulder-planar-poster.jpg", label: "Bench test", caption: "Force–contraction test on a tensile tester" },
        { type: "image", src: "assets/images/shoulder-rest.jpg", alt: "Actuator routed over the mannequin shoulder with the arm at rest", caption: "Routing over the shoulder" }
      ]
    },
    {
      id: "vest",
      featured: true,
      title: "Inflatable Anchoring Vest",
      meta: ["FREE Lab", "Advisor: Daniel Bruder", "2026–present"],
      status: "Third author · IEEE Robotics and Automation Letters, under review",
      what:
        "A soft wearable robot needs a firm place on the body to pull against, and ordinary straps slip. This 300 g vest is made of hexagonal air cells that tighten around the torso when inflated, so an actuator can attach anywhere on it. I co-designed the vest, generated its patterns from body measurements, modeled how tightly it grips, and built the motorized rig that compares it with a backpack harness.",
      numbers: [
        ["66–86%", "less sideways anchor slip than a backpack harness"],
        ["300 g", "vs. 1.5 kg for the harness"],
        ["90°", "arm lift with the actuator anchored only to the vest"]
      ],
      media: [
        { type: "video", src: "assets/video/vest-demo.mp4", poster: "assets/images/vest-demo-poster.jpg", w: 1280, h: 720, label: "Real time", caption: "The shoulder actuator, anchored only to the inflated vest, raises and lowers the arm with a 0.5 kg load (5.6 N·m at 90°)",
          notes: [
            { text: "Inflated vest", at: [150, 330], anchor: "middle", line: [150, 350, 285, 330] },
            { text: "Actuator anchored only here", at: [700, 50], anchor: "start", line: [695, 58, 470, 132] }
          ] }
      ],
      strip: [
        { type: "video", src: "assets/video/vest-inflate.mp4", poster: "assets/images/vest-inflate-poster.jpg", label: "Inflating", caption: "Cells round out and the vest closes onto the torso" },
        { type: "video", src: "assets/video/vest-rig-harness.mp4", poster: "assets/images/vest-rig-harness-poster.jpg", label: "Backpack harness", caption: "Sideways pull at the front shoulder anchor" },
        { type: "video", src: "assets/video/vest-rig-vest.mp4", poster: "assets/images/vest-rig-vest-poster.jpg", label: "Inflated vest", caption: "Same pull on the vest" }
      ]
    },
    {
      id: "jrf",
      featured: true,
      title: "Faster Knee Joint Load Estimation",
      meta: ["NeuRRo Lab", "Advisor: Chandramouli Krishnan", "2025–present"],
      status: "Co-first author · Journal of Biomechanics, revision submitted",
      what:
        "The force inside the knee cannot be measured directly in people, so it is estimated by simulation. Simulating every stride of a walking trial is slow, and most studies analyze only a few. My method averages all strides first and runs the simulation once. The result closely matches the all-stride analysis in a fraction of the time. I developed the pipeline independently and packaged it as an open-source MATLAB GUI, so researchers and clinicians who have never used OpenSim can run it.",
      numbers: [
        ["84%", "less run time than a 5-stride analysis"],
        [">99%", "less run time than analyzing every stride"],
        ["0.027 / 0.022 BW", "RMSE vs. all strides (ACL / cerebral palsy groups)"]
      ],
      photo: { src: "assets/images/embc-poster.jpg", alt: "Penghui Li standing next to his poster at IEEE EMBC 2026", caption: "Poster at IEEE EMBC 2026, Toronto" },
      below: [
        { type: "slides", w: 1600, h: 834, caption: "The GUI screens the 96 strides of one walking block and averages them into one. It then runs the simulation once and plots the knee load for each walking condition.",
          items: [
            { src: "assets/images/jrf-gui-qc.jpg", alt: "GUI pre-processing tab: about 96 vertical ground reaction force curves in light blue with their ensemble mean in red, a stride table, and auto-rejection sliders", label: "1 · Screen and average strides", w: 1600, h: 753,
              notes: [
                { text: "96 strides, screened", at: [1270, 380], anchor: "middle", line: [1270, 360, 1060, 330] },
                { text: "Averaged into one stride", at: [600, 440], anchor: "middle", line: [600, 420, 640, 252] }
              ] },
            { src: "assets/images/jrf-gui-results.jpg", alt: "GUI results tab: knee contact force and knee moment over the gait cycle for two walking conditions, with a pipeline log listing IK, ID, SO and JRA steps", label: "2 · Run once, compare loads", w: 1600, h: 834,
              notes: [
                { text: "One OpenSim run per condition", at: [1090, 75], anchor: "start", line: [1085, 75, 1062, 75] },
                { text: "Knee load, two walking conditions", at: [720, 390], anchor: "middle", line: [700, 370, 560, 200] }
              ] }
          ]
        }
      ],
      figure: {
        title: "Three modules of the GUI",
        src: "assets/images/jrf-pipeline.png", w: 2400, h: 1788,
        alt: "Pipeline diagram in three panels. Setup and Initialization takes the model, settings files, body mass and analyzed side. Data Pre-processing and Quality Control filters the data, detects heel strikes, rejects abnormal strides and averages the rest. Simulation and Visualization runs inverse kinematics, inverse dynamics, static optimization and joint reaction analysis, then plots knee joint reaction force.",
        caption: "Set up the model, screen and average the strides, then run OpenSim once and plot the knee load."
      }
    }
  ],

  // Teaching tools section: the PID tuner, its explainer video, and the Arduino prompting module.
  tools: {
    title: "Bayesian PID Tuner for ME 350",
    meta: ["ME 350 Design and Manufacturing II", "Supervisor: Chinedum Okwudire", "2026–present"],
    status: "Used by over 230 students in ME 350 Lab 10, Fall 2026",
    what:
      "Tuning a PID controller by hand takes many trials. This tool tunes the gains on each team's own linkage. It starts from the gains students found by hand, tests nearby values, and uses Bayesian optimization to choose what to try next. It keeps a result only when repeated runs confirm it. I built it in Python with an Arduino, packaged it as a Windows app, and set it up on the lab PCs.",
    numbers: [
      ["29 / 47 / 27%", "shorter settling time at three targets vs. relay autotuning"],
      ["5 + 5", "repeated runs before and after, so one lucky run cannot decide"]
    ],
    pair: [
      { type: "video", src: "assets/video/pid-hardware.mp4", poster: "assets/images/pid-hardware-poster.jpg", w: 600, h: 782, label: "Hardware · real time", caption: "The linkage running the tuner's step tests" },
      { type: "video", src: "assets/video/pid-tuner.mp4", poster: "assets/images/pid-tuner-poster.jpg", w: 1100, h: 802, label: "Tuner · 4× speed", caption: "The live step response for each test",
        notes: [
          { text: "Target and ±8-count band", at: [800, 210], anchor: "middle", line: [800, 190, 820, 118] },
          { text: "Score for this trial", at: [420, 700], anchor: "middle", line: [330, 700, 150, 760] }
        ] }
    ],
    // The five phases of one tuning run, in the explainer video's colors. Squares are illustrative.
    phases: [
      { key: "base", name: "Baseline", detail: "starting gains, 5 runs", n: 5 },
      { key: "near", name: "Nearby", detail: "a few small changes", n: 3, more: true },
      { key: "search", name: "Bayesian search", detail: "GP model picks the next gains", n: 3, more: true },
      { key: "repeat", name: "Repeat", detail: "re-test promising gains", n: 2 },
      { key: "valid", name: "Validate", detail: "tuned gains, 5 runs, compare", n: 5 }
    ],
    result: { src: "assets/images/pid-result.jpg", w: 1400, h: 860,
      alt: "Tuner result screen. Settling time over five validation repeats for the starting gains and the Bayesian gains, and a bar chart of the two means.",
      caption: "The tuner's built-in results page. Five runs with the starting gains and five with the tuned gains, compared by settling time." },
    explainer: {
      src: "assets/video/pid-explainer.mp4",
      poster: "assets/images/pid-explainer-poster.jpg",
      title: "From Machine Learning to Bayesian PID Tuning",
      note: "Narrated explainer for Lab 10."
    },
    prompting: {
      title: "AI-assisted Arduino programming",
      note: "Over 230 ME 350 students used this module in Fall 2026. They follow a limit-switch walkthrough, then do the toggle-switch and proximity-sensor exercises on their own.",
      steps: [
        { key: "circuit", name: "Circuit", detail: "Describe the wiring" },
        { key: "prompt", name: "Prompt", detail: "Ask AI for code" },
        { key: "explain", name: "Explain", detail: "Say what each line does" },
        { key: "test", name: "Test", detail: "Run it on hardware" }
      ],
      bad: { label: "Without circuit facts", code: "pinMode(SW, INPUT_PULLUP);\n// pressed = LOW" },
      good: { label: "With the course circuit", code: "pinMode(SW, INPUT);\n// pressed = HIGH" },
      lesson: "AI code often assumes an internal pull-up. The course circuit uses an external pull-down. Describing the circuit first catches the mistake."
    }
  },

  earlier: [
    { title: "Porous metal bone scaffolds designed from CT", where: "Sichuan University · 2024–2025",
      tags: ["CT to stiffness targets", "Voronoi lattices in nTopology", "Batch FEA in Abaqus"] },
    { title: "Robotic ultrasound with reinforcement learning", where: "Sichuan University · 2024–2025",
      tags: ["Franka Panda arm", "Force, image and depth fusion", "YOLOv5 target localization", "SAC in simulation"] }
  ],

  teaching: [
    { title: "Instructional Assistant, ME 461 Automatic Control (Michigan)", when: "Fall 2026" },
    { title: "Course development, ME 350 Design and Manufacturing II (Michigan)", when: "2026–present" },
    { title: "Teaching Assistant, Statics and Mechanics of Materials (Sichuan University)", when: "Spring 2025" },
    { title: "Teaching Assistant, Calculus I (Sichuan University)", when: "Fall 2024" }
  ],

  education: [
    { school: "University of Michigan", detail: "B.S.E. Mechanical Engineering", detail2: "GPA 4.00/4.00 · Dean's List every semester", when: "2025–2027" },
    { school: "Sichuan University", detail: "B.Eng. Mechanical Engineering", detail2: "GPA 3.98/4.00 · National Scholarship ×2 (top 0.2%) · 1st of 300 in class", when: "2023–2025" }
  ],

  life: {
    title: "Outside the Lab",
    items: [
      { name: "Open-water swimming",
        text: "In 2025 I swam across the Qiantang River in Hangzhou, the one famous for its tidal bore. The course is only about 1.3 km. Thanks to the current and my sense of direction, I swam closer to 4.",
        photos: [
          { src: "assets/images/life-swim-jump.jpg", alt: "Jumping off the pontoon into the Qiantang River with a swim buoy", tag: "In" },
          { src: "assets/images/life-swim-medal.jpg", alt: "Flexing with a finisher medal in front of the 2025 Qiantang River crossing banner", tag: "And out" }
        ] },
      { name: "Xiangqi (Chinese chess)",
        text: "I started competing as a kid. That is me at a tournament, thinking hard. Still playing today!",
        photos: [
          { src: "assets/images/life-xiangqi.jpg", alt: "As a child at a xiangqi board during a tournament", tag: "Tournament days", wide: true }
        ] },
      { name: "Pepsi",
        text: "My Bichon Frise, 5 years old. Chief morale officer, always this happy to see me.",
        photos: [
          { src: "assets/images/life-pepsi.jpg", alt: "Pepsi, a white Bichon Frise, mouth wide open, front paws up on a cushion", tag: "Pepsi, age 5", wide: true }
        ] }
    ]
  }
};
