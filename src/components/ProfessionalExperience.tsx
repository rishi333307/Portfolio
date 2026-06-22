"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import ParticleField from "./ParticleField";
import TimelineSpine from "./TimelineSpine";
import InternshipCard from "./InternshipCard";
import WhatILearned from "./WhatILearned";
import DashboardFormation from "./DashboardFormation";
import RevealText from "./RevealText";
import { INTERNSHIPS } from "@/data/experience";

/**
 * Phase 3: "Professional Experience" — a futuristic career timeline that
 * follows directly from About Me's cinematic dissolve (see
 * AboutToExperienceTransition, rendered just above this section in page.tsx).
 *
 * Visually continues the void/cyan/violet glassmorphism language from
 * Phase 1 + Phase 2 rather than introducing a new palette.
 */
export default function ProfessionalExperience() {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="experience"
      className="relative flex w-full flex-col items-center overflow-hidden px-4 py-24 sm:py-32"
    >
      {/* Deep space atmosphere — violet-led, matching the cyan/violet
          language used throughout the rest of the journey. Previously
          this section leaned on amber/gold as its primary mood, which
          read as inconsistent against every other chapter; gold is now
          reserved for small highlight accents only (see InternshipCard
          duration labels and the timeline's milestone dots). */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(139,92,246,0.18) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 50% 100%, rgba(34,211,238,0.1) 0%, transparent 60%)",
        }}
      />
      <ParticleField count={48} palette={["#8B5CF6", "#22D3EE", "#5EEAD4"]} />

      {/* Faint grid texture, matching Phase 1/2 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.4) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 mb-20 flex flex-col items-center gap-3 text-center sm:mb-28"
      >
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-violet/70">
          <span aria-hidden="true">{"//"}</span> chapter 03
        </span>
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          <RevealText as="span">Professional Experience</RevealText>
        </h2>
        <p className="max-w-xl px-2 font-mono text-sm text-white/60 sm:text-base">
          My journey through internships, learning and growth.
        </p>
      </motion.div>

      {/* Timeline track: spine + alternating cards */}
      <div
        ref={trackRef}
        className="relative z-10 w-full max-w-4xl"
      >
        <TimelineSpine trackRef={trackRef} />

        <div className="flex flex-col gap-20 sm:gap-28">
          {INTERNSHIPS.map((internship, i) => (
            <div key={internship.id} className="relative w-full sm:px-12">
              {/* Milestone dot, centered on the spine — gold marks each
                  career milestone as a small, deliberate highlight */}
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-10 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_10px_2px_rgba(251,191,36,0.6)] sm:block"
              />
              <InternshipCard
                internship={internship}
                align={i % 2 === 0 ? "left" : "right"}
                revealDelay={i * 0.15}
              />
            </div>
          ))}
        </div>
      </div>

      {/* What I Learned — floating skill badges */}
      <div className="relative z-10 mt-24 w-full sm:mt-32">
        <WhatILearned />
      </div>

      {/* Ending transition: timeline dissolves forward into a dashboard shell */}
      <div className="relative z-10 mt-24 w-full sm:mt-32">
        <DashboardFormation cardSelector="#experience .experience-card" />
      </div>
    </section>
  );
}
