/**
 * Real content for the "My Journey" chapter, sourced from the resume —
 * the life timeline (school → college) plus the traits drawn from
 * achievements & leadership.
 */
export interface LifeMilestone {
  id: string;
  /** A short tag — an age, a year, or a season of life. */
  marker: string;
  title: string;
  description: string;
}

export const LIFE_MILESTONES: LifeMilestone[] = [
  {
    id: "milestone-01",
    marker: "2020",
    title: "Class X — Kendriya Vidyalaya No. 4, Jaipur",
    description: "Completed schooling, scoring 59% — the starting line.",
  },
  {
    id: "milestone-02",
    marker: "2022",
    title: "Class XII (PCM) — Prince UMV, Sikar",
    description:
      "Finished higher secondary with 83%, setting the direction toward engineering.",
  },
  {
    id: "milestone-03",
    marker: "July 2023",
    title: "First Step Into Java",
    description:
      "A Core Java internship at Learn & Built Pvt. Ltd., Jaipur — the first hands-on brush with real software.",
  },
  {
    id: "milestone-04",
    marker: "2022 — 2026",
    title: "B.Tech, Computer Science Engineering",
    description:
      "Pursuing B.Tech CSE at Global Institute of Technology, Jaipur, currently at a 7.9/10 CGPA.",
  },
];

export interface DifferentTrait {
  id: string;
  title: string;
  description: string;
}

export const DIFFERENT_TRAITS: DifferentTrait[] = [
  {
    id: "trait-01",
    title: "TPO Head Coordinator",
    description:
      "Served as TPO Head Coordinator, assisting in placement drives and industry interaction activities.",
  },
  {
    id: "trait-02",
    title: "Kabaddi Champion",
    description:
      "Winner of the RTU Kabaddi Tournament, with wins and participation across other tournaments and events.",
  },
  {
    id: "trait-03",
    title: "Ran While Others Played",
    description:
      "In class 5, when most kids were busy playing games and using toys, I was training for a cross-country race organized by the Indian Army. I competed against students from classes 5 to 10 and secured 2nd place in a 1600-meter run. That experience taught me discipline, focus, and resilience at an early age — qualities that still guide me today.",
  },
  {
    id: "trait-04",
    title: "Disciplined at the Core",
    description:
      "I am disciplined, hard-working, honest, and always eager to learn. These values were built early in my life and strengthened through experiences like my school sports journey. They continue to shape how I approach coding, learning, and every project I build today.",
  },
];
