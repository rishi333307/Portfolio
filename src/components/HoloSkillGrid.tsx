"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HoloPanel from "./HoloPanel";
import { SKILL_GROUPS } from "@/data/dashboard";

/**
 * Renders the tech stack as grouped, glowing tag clusters — framed as
 * readouts on the AI control system rather than a plain list.
 *
 * Adds an "All Skills" + per-category filter row above the grid, so
 * visitors can narrow down to just "Backend" or "Testing" instead of
 * scanning every group at once.
 */
export default function HoloSkillGrid() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const visibleGroups =
    activeFilter === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeFilter);

  return (
    <div className="flex flex-col gap-6">
      {/* Filter tabs */}
      <div className="flex flex-wrap justify-center gap-2">
        <FilterTab
          label="All Skills"
          isActive={activeFilter === "all"}
          onClick={() => setActiveFilter("all")}
        />
        {SKILL_GROUPS.map((group) => (
          <FilterTab
            key={group.id}
            label={group.label}
            isActive={activeFilter === group.id}
            onClick={() => setActiveFilter(group.id)}
          />
        ))}
      </div>

      {/* Skill group grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleGroups.map((group, gi) => (
            <motion.div
              key={group.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <HoloPanel delay={gi * 0.06} from="bottom">
                <span className="mb-3 block font-mono text-[11px] uppercase tracking-[0.25em] text-violet/70">
                  {group.label}
                </span>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, si) => (
                    <SkillTag key={skill} label={skill} index={gi * 4 + si} />
                  ))}
                </div>
              </HoloPanel>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function FilterTab({
  label,
  isActive,
  onClick,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.1em] transition-colors duration-300 sm:text-[13px] ${
        isActive
          ? "border-cyan/50 bg-cyan/10 text-cyan-soft"
          : "border-white/10 bg-white/[0.02] text-white/50 hover:border-white/25 hover:text-white/80"
      }`}
    >
      {label}
    </button>
  );
}

function SkillTag({ label, index }: { label: string; index: number }) {
  const isViolet = index % 2 === 1;

  return (
    <motion.span
      whileHover={{
        boxShadow: isViolet
          ? "0 0 16px 2px rgba(139,92,246,0.45)"
          : "0 0 16px 2px rgba(34,211,238,0.45)",
      }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs transition-colors duration-300 sm:text-sm ${
        isViolet
          ? "border-violet/30 bg-violet/[0.06] text-violet/90 hover:border-violet/50"
          : "border-cyan/30 bg-cyan/[0.06] text-cyan-soft hover:border-cyan/50"
      }`}
      style={{
        boxShadow: isViolet
          ? "0 0 8px 0px rgba(139,92,246,0.18)"
          : "0 0 8px 0px rgba(34,211,238,0.18)",
      }}
    >
      {label}
    </motion.span>
  );
}
