"use client";

import { motion } from "framer-motion";
import { WHAT_I_LEARNED_BADGES } from "@/data/experience";

/**
 * A cloud of floating, glowing skill badges below the timeline. Each badge
 * drifts gently and calmly glows, brightening only on hover rather than
 * pulsing forever — with this many badges on screen at once, a perpetual
 * glow on every tag reads as visual noise rather than atmosphere.
 * Deterministic per-index offsets so the server-rendered markup matches
 * the client on hydration.
 */
export default function WhatILearned() {
  return (
    <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center gap-10 px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="flex flex-col items-center gap-3 text-center"
      >
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-violet/70">
          <span aria-hidden="true">{"//"}</span> skills gained
        </span>
        <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
          What I Learned
        </h3>
      </motion.div>

      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        {WHAT_I_LEARNED_BADGES.map((badge, i) => (
          <FloatingBadge key={badge} label={badge} index={i} />
        ))}
      </div>
    </div>
  );
}

function FloatingBadge({ label, index }: { label: string; index: number }) {
  const duration = 4 + (index % 4) * 0.6;
  const delay = (index % 5) * 0.3;
  const drift = 6 + (index % 3) * 3;
  const isViolet = index % 2 === 1;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
    >
      <motion.span
        animate={{ y: [0, -drift, 0] }}
        transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
        className="inline-block"
      >
        <motion.span
          whileHover={{
            boxShadow: isViolet
              ? "0 0 20px 3px rgba(139,92,246,0.5)"
              : "0 0 20px 3px rgba(34,211,238,0.5)",
          }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          style={{
            boxShadow: isViolet
              ? "0 0 10px 1px rgba(139,92,246,0.3)"
              : "0 0 10px 1px rgba(34,211,238,0.3)",
          }}
          className={`inline-flex items-center rounded-full border px-5 py-2.5 font-mono text-sm backdrop-blur-md transition-colors duration-300 sm:text-base ${
            isViolet
              ? "border-violet/30 bg-violet/[0.06] text-violet/90 hover:border-violet/50"
              : "border-cyan/30 bg-cyan/[0.06] text-cyan-soft hover:border-cyan/50"
          }`}
        >
          {label}
        </motion.span>
      </motion.span>
    </motion.div>
  );
}
