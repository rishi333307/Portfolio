"use client";

import { motion } from "framer-motion";

/**
 * Connects Part 1 (the life timeline) to Part 2 (what makes Bhojraj
 * different) — the spine's gathered light collapses into a single point,
 * then expands outward, as if everything in the story up to "College"
 * is condensing into the traits it produced. Pure framer-motion
 * scroll-trigger, deliberately lighter than the GSAP-pinned transitions
 * elsewhere on the page, since this is a connector inside one chapter
 * rather than a full chapter-to-chapter handoff.
 */
export default function JourneyCollapseTransition() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-32 w-full items-center justify-center sm:h-40"
    >
      {/* Vertical thread feeding in from the timeline above */}
      <motion.div
        initial={{ scaleY: 0, opacity: 0 }}
        whileInView={{ scaleY: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="absolute top-0 h-1/2 w-px origin-top"
        style={{
          background: "linear-gradient(to bottom, transparent, #5EEAD4)",
        }}
      />

      {/* The point of light itself */}
      <motion.div
        initial={{ scale: 0.3, opacity: 0 }}
        whileInView={{ scale: [0.3, 1.4, 1], opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
        className="relative h-3 w-3 rounded-full bg-cyan-soft"
        style={{ boxShadow: "0 0 24px 6px rgba(94,234,212,0.8)" }}
      >
        {/* Expanding ring, the moment the point "releases" outward */}
        <motion.span
          initial={{ scale: 1, opacity: 0.8 }}
          whileInView={{ scale: 14, opacity: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.1, delay: 0.9, ease: "easeOut" }}
          className="absolute inset-0 rounded-full border border-violet/60"
        />
      </motion.div>

      {/* Vertical thread continuing down into Part 2 */}
      <motion.div
        initial={{ scaleY: 0, opacity: 0 }}
        whileInView={{ scaleY: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.5, delay: 1, ease: "easeOut" }}
        className="absolute bottom-0 h-1/2 w-px origin-top"
        style={{
          background: "linear-gradient(to bottom, #8B5CF6, transparent)",
        }}
      />
    </div>
  );
}
