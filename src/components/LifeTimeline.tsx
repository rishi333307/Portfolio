"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import TimelineSpine from "./TimelineSpine";
import MilestoneCard from "./MilestoneCard";
import RevealText from "./RevealText";
import { LIFE_MILESTONES } from "@/data/journey";

/**
 * Part 1 of the "My Journey" chapter — the life story, birth to college.
 * Structurally a sibling of ProfessionalExperience's timeline (same spine
 * + alternating-card pattern) so the two "timeline" moments in the site
 * feel like the same language applied twice, not two different systems.
 */
export default function LifeTimeline() {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative z-10 flex w-full flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mb-16 flex flex-col items-center gap-2 text-center sm:mb-20"
      >
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-soft/70">
          <span aria-hidden="true">{"//"}</span> part one
        </span>
        <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
          <RevealText as="span">From Birth to College</RevealText>
        </h3>
      </motion.div>

      <div ref={trackRef} className="relative z-10 w-full max-w-3xl">
        <TimelineSpine trackRef={trackRef} />

        <div className="flex flex-col gap-16 sm:gap-20">
          {LIFE_MILESTONES.map((milestone, i) => (
            <MilestoneCard
              key={milestone.id}
              milestone={milestone}
              align={i % 2 === 0 ? "left" : "right"}
              revealDelay={i * 0.15}
              intensity={i / Math.max(LIFE_MILESTONES.length - 1, 1)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
