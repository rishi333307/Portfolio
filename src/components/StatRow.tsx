"use client";

import StatCounter from "./StatCounter";
import { PROJECTS, SKILL_GROUPS } from "@/data/dashboard";

/**
 * A row of three honest, resume-backed stats — deliberately not
 * inflated. Counts are derived directly from the real data files
 * (project list, skill groups) rather than invented numbers, since
 * fabricated stats would undercut the rest of the site's credibility.
 */
export default function StatRow() {
  const totalSkills = SKILL_GROUPS.reduce(
    (sum, group) => sum + group.skills.length,
    0
  );

  return (
    <div className="grid w-full max-w-2xl grid-cols-3 gap-6 sm:gap-10">
      <StatCounter value={PROJECTS.length} suffix="+" label="Projects Built" />
      <StatCounter value={totalSkills} suffix="+" label="Technical Skills" />
      <StatCounter value={2} suffix="" label="Internships" />
    </div>
  );
}
