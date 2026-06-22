"use client";

import { motion } from "framer-motion";

interface HoloPanelProps {
  children: React.ReactNode;
  className?: string;
  /** Stagger delay for the assemble-in animation, in seconds */
  delay?: number;
  /** Direction the panel "assembles" in from */
  from?: "left" | "right" | "bottom";
}

/**
 * Shared visual unit for Phase 4 — a glassmorphic holographic panel with
 * glowing corner brackets, used for project cards, skill groups and the
 * experience list alike. Panels animate in as if assembling from scattered
 * energy (fade + scale + slight directional drift), echoing the particle
 * convergence that closes out Phase 3 in DashboardFormation.
 */
export default function HoloPanel({
  children,
  className = "",
  delay = 0,
  from = "bottom",
}: HoloPanelProps) {
  const offset =
    from === "left"
      ? { x: -28, y: 0 }
      : from === "right"
        ? { x: 28, y: 0 }
        : { x: 0, y: 24 };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, ...offset }}
      whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={{
        y: -6,
        boxShadow:
          "0 24px 48px -12px rgba(2,6,23,0.6), 0 0 0 1px rgba(34,211,238,0.16)",
      }}
      className={`holo-panel group relative overflow-hidden rounded-xl border border-cyan/20 p-5 backdrop-blur-xl transition-[border-color] duration-500 ease-out hover:border-cyan/40 sm:p-6 ${className}`}
      style={{
        backgroundColor: "rgba(15,23,42,0.5)",
        boxShadow:
          "0 10px 28px -14px rgba(2,6,23,0.5), 0 0 0 1px rgba(255,255,255,0.03)",
      }}
    >
      {/* Hover glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(34,211,238,0.1) 0%, transparent 70%)",
        }}
      />

      {/* Corner brackets — the "holographic UI" signature */}
      <CornerBracket position="top-left" />
      <CornerBracket position="top-right" />
      <CornerBracket position="bottom-left" />
      <CornerBracket position="bottom-right" />

      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

function CornerBracket({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const placement: Record<string, string> = {
    "top-left": "left-2 top-2 border-l border-t",
    "top-right": "right-2 top-2 border-r border-t",
    "bottom-left": "left-2 bottom-2 border-l border-b",
    "bottom-right": "right-2 bottom-2 border-r border-b",
  };

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute h-3 w-3 border-cyan/40 opacity-60 transition-opacity duration-300 group-hover:opacity-100 sm:h-4 sm:w-4 ${placement[position]}`}
    />
  );
}
