/*
 * Publications and presentations.
 * status.key: "published" | "accepted" | "revision" | "submitted" | "manuscript" | "presented"
 * Mark Penghui's own name with self: true. Equal contribution with equal: true.
 * Add url only for a real, public, checked link (DOI, preprint, poster PDF).
 */
window.SITE = window.SITE || {};

window.SITE.publications = [
  {
    id: "P01",
    type: "journal",
    authors: [
      { name: "P. Li", self: true, equal: true },
      { name: "T. E. Augenstein", equal: true },
      { name: "S. B. McDonough" },
      { name: "R. Palmieri-Smith" },
      { name: "C. Krishnan" }
    ],
    title: "Improving efficiency of joint reaction force estimation through a novel, open-source ensemble averaging approach",
    venue: "Journal of Biomechanics",
    year: null,
    status: { key: "revision", label: "Revision submitted" },
    project: "jrf-estimation",
    url: null
  },
  {
    id: "P02",
    type: "journal",
    authors: [
      { name: "M. Li", equal: true },
      { name: "P. Li", self: true, equal: true },
      { name: "H. Liu" },
      { name: "R. Zuo" },
      { name: "D. Bruder" }
    ],
    title: "From wearer dimensions to installed torque: Design method and characterization of a soft pneumatic actuator for shoulder gravity compensation",
    venue: "IEEE Transactions on Soft Robotics",
    year: null,
    status: { key: "submitted", label: "Under review" },
    project: "shoulder-actuator",
    url: null
  },
  {
    id: "P03",
    type: "journal",
    authors: [
      { name: "M. Li", equal: true },
      { name: "H. Liu", equal: true },
      { name: "P. Li", self: true },
      { name: "R. Zuo" },
      { name: "D. Bruder" }
    ],
    title: "An anchoring system for upper-body soft wearable robots: Sizing and performance of an inflatable anchoring vest",
    venue: "IEEE Robotics and Automation Letters",
    year: null,
    status: { key: "submitted", label: "Under review" },
    project: "anchoring-vest",
    url: null
  },
  {
    id: "P04",
    type: "presentation",
    authors: [
      { name: "P. Li", self: true },
      { name: "W. Zhou" },
      { name: "S. B. McDonough" },
      { name: "T. E. Augenstein" },
      { name: "R. M. Palmieri-Smith" },
      { name: "C. Krishnan" }
    ],
    title: "Improving efficiency of joint reaction force estimation through a novel ensemble averaging approach",
    venue: "48th Annual International Conference of the IEEE Engineering in Medicine and Biology Society (EMBC), Toronto, Canada",
    year: "July 2026",
    status: { key: "presented", label: "Poster" },
    project: "jrf-estimation",
    url: null
  }
];
