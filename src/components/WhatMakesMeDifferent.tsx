"use client";

import { motion } from "framer-motion";
import DifferentTraitCard from "./DifferentTraitCard";
import RevealText from "./RevealText";
import { DIFFERENT_TRAITS } from "@/data/journey";

/**
 * Part 2 of the "My Journey" chapter — what sets Bhojraj apart. A grid
 * rather than a timeline, since these are standing traits rather than
 * sequential events; the shift in layout itself signals "the story is
 * done, here's what it left behind."
 */
export default function WhatMakesMeDifferent() {
  return (
    <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center gap-12 px-4 sm:gap-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col items-center gap-2 text-center"
      >
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-violet/70">
          <span aria-hidden="true">{"//"}</span> part two
        </span>
        <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
          <RevealText as="span">What Makes Me Different</RevealText>
        </h3>
      </motion.div>

      <div className="grid w-full gap-5 sm:grid-cols-2 sm:gap-6">
        {DIFFERENT_TRAITS.map((trait, i) => (
          <DifferentTraitCard
            key={trait.id}
            trait={trait}
            index={i}
            revealDelay={i * 0.1}
          />
        ))}
      </div>
    </div>
  );
}
