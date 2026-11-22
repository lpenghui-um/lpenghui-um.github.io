/*
 * Profile, homepage copy, education, and contact.
 * Edit text here; the page re-renders from this file.
 * Fields marked show: false are kept for later but not displayed.
 * Internal notes belong in internal/VERIFICATION.md, never in this file.
 */
window.SITE = window.SITE || {};

window.SITE.profile = {
  name: "Penghui Li",
  nameNative: "李鹏辉",
  role: "Mechanical engineering undergraduate",
  institution: "University of Michigan",
  location: "Ann Arbor, Michigan",
  email: "lpenghui@umich.edu",

  // Hero: two sentences, readable by someone outside the field.
  intro: [
    "I use measurements, physical models, and experiments to understand mechanical systems and to inform how they are designed and controlled.",
    "My research so far covers two sides of how people and machines exchange force: estimating the loads carried inside the body's joints, and building and testing devices that generate and transmit assistance from outside it."
  ],

  interests: [
    "Biomechanics",
    "Dynamic systems",
    "Sensing and estimation",
    "Experimental robotics",
    "Control"
  ],

  // Hero aside: the two sides of the current work, plus the open link between them.
  sides: [
    {
      label: "Inside the body",
      lab: "NeuRRo Lab",
      text: "Estimating knee joint loads from motion capture and ground reaction forces, and checking what a faster analysis preserves.",
      target: "jrf-estimation"
    },
    {
      label: "Outside the body",
      lab: "FREE Lab",
      text: "Designing, fabricating, and testing pneumatic devices that produce assistive torque and anchor it to the torso.",
      target: "shoulder-actuator"
    }
  ],
  sidesLink: "Next: relate what a device delivers to how the body responds.",

  // Links shown only when a real, checked URL exists.
  links: {
    cv: null,            // set to "assets/Penghui_Li_CV.pdf" once the public CV is provided
    scholar: null,
    orcid: null,
    github: null,
    linkedin: null
  },

  // "How I work": concrete habits, each tied to project evidence.
  approach: [
    {
      title: "Trace where each number comes from",
      text: "In my first research project, the stiffness target for a bone scaffold had to be estimated from imaging. Joint loads inside the body cannot be measured directly either. I start by separating what is measured, what is estimated, and what is assumed."
    },
    {
      title: "Check what a shortcut keeps",
      text: "Averaging gait cycles before simulation saves time only if the dynamics survive, so I restored physical time and compared the result with reference analyses. When tuning a controller, a fast result that did not repeat was not counted as an improvement."
    },
    {
      title: "Build the test, then hand it over",
      text: "I build rigs and pipelines when a question needs them, from an instrumented loading rig for a wearable anchor to a full OpenSim workflow. Then I package the method for other people: an interface for lab researchers, a tuning tool for students."
    }
  ],

  // Planned work. Always shown with a "Planned" status and future tense.
  nextQuestion: {
    status: "planned",
    title: "Sensing and feedback for assistive torque",
    paragraphs: [
      "In the shoulder actuator project, the pressure command is calibrated in advance. When the fit, the load, or the arm posture changes, a calibrated map may no longer describe what the device actually delivers.",
      "In FREE Lab, I plan to study whether load, stretch, and IMU measurements can estimate the assistive torque, check those estimates against an independent reference, and then use them for feedback under different installation and loading conditions.",
      "Further out, I want to connect device output with the body's response, using musculoskeletal models and motion measurement to evaluate what a given assistance actually does."
    ]
  },

  about: [
    "I am a mechanical engineering undergraduate at the University of Michigan, expected to graduate in May 2027. I spent my first two years at Sichuan University–Pittsburgh Institute (SCUPI) in Chengdu and continued at Michigan through the SCUPI 2+2 pathway.",
    "At SCUPI, I joined a porous bone scaffold project and a robotic ultrasound project while taking my first mechanics courses. They introduced two problems that run through my later work: estimating quantities that cannot be measured directly, and using sensing and contact information to guide a machine.",
    "At Michigan, I work in two labs that approach human movement from different sides. In NeuRRo Lab, I study how to estimate joint loads efficiently and how to check the result. In FREE Lab, I help build and test pneumatic devices that generate and transmit assistive force. I also develop teaching tools for ME 350 and support students in ME 461.",
    "I tend to work across a whole pipeline: setting up the experiment, checking the data, writing the analysis, and packaging it so that someone else can use it."
  ],

  education: [
    {
      school: "University of Michigan",
      place: "Ann Arbor, Michigan",
      degree: "B.S.E. in Mechanical Engineering",
      period: "Sep 2025 – May 2027 (expected)",
      notes: ["Dean's List and University Honors, every semester (Fall 2025, Winter 2026)"],
      gpa: { value: "4.00 / 4.00", show: false }
    },
    {
      school: "Sichuan University–Pittsburgh Institute (SCUPI)",
      place: "Chengdu, China",
      degree: "Undergraduate studies in Mechanical Engineering",
      period: "2023 – 2025",
      notes: ["First two years of the SCUPI 2+2 pathway"],
      gpa: { value: "3.98 / 4.00", show: false }
    }
  ],

  coursework: [
    {
      group: "Biomechanics and human motion",
      courses: [
        "Computer Modeling and Simulation in Biomechanics (MOVESCI 513)",
        "Modeling in OpenSim (PMR 590)",
        "Quantitative Human Motion (IOE 535)"
      ]
    },
    {
      group: "Dynamics and control",
      courses: [
        "Dynamic Systems (ME 360)",
        "Automatic Control (ME 461)",
        "Rigid-Body Dynamics (SCUPI)"
      ]
    },
    {
      group: "Computation",
      courses: [
        "Introduction to Numerical Methods (MATH 471)",
        "Engineering Computing (SCUPI)"
      ]
    },
    {
      group: "Mechanics and design",
      courses: [
        "Statics and Mechanics of Materials I and II (SCUPI)",
        "Materials Structures and Properties (SCUPI)",
        "Design and Manufacturing I and II (ME 250, ME 350)"
      ]
    }
  ],

  contactLine: "I'm glad to talk about biomechanics, experimental robotics, and research tools.",
  photo: null,          // e.g. "assets/images/portrait.jpg"; a PL monogram shows until then
  updated: "October 2026"
};
