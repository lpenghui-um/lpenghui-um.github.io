/*
 * Tools & Teaching section.
 * kind: "tool" | "teaching"
 * project: slug of a related project (a "Project page" link appears once that project has detail: true)
 * metrics: optional readouts, same format as projects.js
 * links: only real, checked URLs, as in projects.js
 */
window.SITE = window.SITE || {};

window.SITE.teaching = [
  {
    kind: "tool",
    title: "OpenSim joint reaction force interface",
    context: "NeuRRo Lab · MATLAB and OpenSim API",
    text: "An open-source MATLAB tool that runs the full joint reaction force pipeline, from motion capture and force-plate data through preprocessing, stride screening, manual review, batch OpenSim simulation, and visualization. It is written for biomechanics researchers and clinicians who have not used OpenSim, and every step can be configured and inspected.",
    project: "jrf-estimation",
    metrics: [],
    links: [
      { label: "Code on GitHub", url: "https://github.com/NeuRRoLab/OpenSim-JRF", verified: false }
    ]
  },
  {
    kind: "tool",
    title: "Bayesian PID tuner",
    context: "ME 350 · Python and Arduino",
    text: "A tuning tool and tutorial for ME 350 Design and Manufacturing II, a required junior-level course with about 230 students. Students start from safe manual gains on a physical linkage; a Gaussian-process model of the measured step responses suggests the next gains, and the interface reports settling time, rise time, and overshoot so candidates can be compared. Promising gains are re-tested before they count.",
    project: "bayesian-pid",
    metrics: [
      { value: "29%, 47%, 27%", label: "shorter settling time", context: "three encoder targets, repeated tests vs. a relay-based autotuner" }
    ],
    links: []
  },
  {
    kind: "teaching",
    title: "AI-assisted Arduino programming module",
    context: "ME 350",
    text: "A practice module that starts with a GSI-led limit-switch walkthrough and continues with independent toggle-switch and proximity-sensor exercises. Students write down the circuit facts, explain the generated code, and verify it on hardware. In testing, prompts without circuit details produced code that assumed INPUT_PULLUP, while the course circuit uses external pull-down resistors, so the circuit step comes first.",
    project: "bayesian-pid",
    metrics: [],
    links: []
  },
  {
    kind: "teaching",
    title: "Instructional Aide, ME 461 Automatic Control",
    context: "Fall 2026",
    text: "Support students through classroom activities and office hours, and help review instructional problems so that the problem statement, equations, numerical solutions, and system response agree.",
    project: null,
    metrics: [],
    links: []
  }
];
