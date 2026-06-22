"use client";

import { motion } from "framer-motion";
import ParticleField from "./ParticleField";
import RevealText from "./RevealText";
import LifeTimeline from "./LifeTimeline";
import JourneyCollapseTransition from "./JourneyCollapseTransition";
import WhatMakesMeDifferent from "./WhatMakesMeDifferent";

/**
 * Chapter 02: "My Journey" — the personal story. Sits between "Who Is
 * Bhojraj" (identity) and "Professional Experience" (career), and is split
 * into two parts: the life timeline (birth → college) and the traits
 * that came out of it.
 *
 * Mood: a warmer violet-led wash than chapter 01's cyan-lead and chapter
 * 03's violet-lead, so it's recognizably part of the same family while
 * still feeling like its own chapter.
 */
export default function MyJourney() {
  return (
    <section
      id="journey"
      className="relative flex w-full flex-col items-center overflow-hidden px-4 py-24 sm:py-32"
    >
      {/* Ambient background — warm violet top, cyan undertone at the
          bottom, distinct from chapter 01 (cyan-led) and chapter 03
          (violet-led + amber accents) */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 50% 0%, rgba(139,92,246,0.22) 0%, transparent 60%), radial-gradient(ellipse 65% 45% at 50% 100%, rgba(34,211,238,0.14) 0%, transparent 60%)",
        }}
      />
      <ParticleField count={50} palette={["#8B5CF6", "#5EEAD4", "#22D3EE"]} />

      {/* Faint grid texture, consistent with every other chapter */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(139,92,246,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.4) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Chapter heading */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10 mb-20 flex flex-col items-center gap-3 text-center sm:mb-28"
      >
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-violet/70">
          <span aria-hidden="true">{"//"}</span> chapter 02
        </span>
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          <RevealText as="span">My Journey</RevealText>
        </h2>
        <p className="max-w-xl px-2 font-mono text-sm text-white/60 sm:text-base">
          The story so far, and what it shaped along the way.
        </p>
      </motion.div>

      <LifeTimeline />
      <JourneyCollapseTransition />
      <WhatMakesMeDifferent />
    </section>
  );
}
