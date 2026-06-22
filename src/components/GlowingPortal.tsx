"use client";

import { motion } from "framer-motion";

/**
 * The signature visual moment: a portal ring that forms once access is
 * granted, as if the terminal's cursor expanded into a doorway.
 * Pure CSS/SVG gradients — no images required.
 *
 * Premium-pass upgrade: a third, outermost orbital ring adds another
 * layer of depth, and a thin scanning arc sweeps around the structure
 * like a radar pass — both reinforce "futuristic system" without
 * raising the overall glow intensity (the core glow is toned down from
 * the original to avoid reading as neon).
 */
export default function GlowingPortal() {
  return (
    <div className="relative flex items-center justify-center">
      {/* Outer ambient halo */}
      <motion.div
        className="absolute h-[300px] w-[300px] rounded-full sm:h-[420px] sm:w-[420px]"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.28) 0%, rgba(34,211,238,0.12) 45%, transparent 75%)",
        }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.65, 0.9, 0.65] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Outermost orbital ring — adds a third depth layer */}
      <motion.div
        className="absolute h-[260px] w-[260px] rounded-full border border-cyan/15 sm:h-[350px] sm:w-[350px]"
        animate={{ rotate: 360 }}
        transition={{ duration: 46, repeat: Infinity, ease: "linear" }}
      />

      {/* Scanning sweep — a thin bright arc rotating around the rings,
          like a radar pass. Implemented as a conic-gradient mask so it's
          a single GPU-cheap rotating div, not a redraw-per-frame canvas. */}
      <motion.div
        aria-hidden="true"
        className="absolute h-[220px] w-[220px] rounded-full sm:h-[300px] sm:w-[300px]"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0%, rgba(34,211,238,0.6) 1.5%, transparent 4%)",
          mixBlendMode: "screen",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />

      {/* Rotating outer ring */}
      <motion.div
        className="absolute h-[220px] w-[220px] rounded-full border border-violet/35 sm:h-[300px] sm:w-[300px]"
        style={{ borderStyle: "dashed" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />

      {/* Counter-rotating inner ring */}
      <motion.div
        className="absolute h-[170px] w-[170px] rounded-full border-2 border-cyan/45 sm:h-[230px] sm:w-[230px]"
        animate={{ rotate: -360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      />

      {/* Portal core */}
      <motion.div
        className="relative flex h-[140px] w-[140px] items-center justify-center rounded-full sm:h-[190px] sm:w-[190px]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(139,92,246,0.85) 0%, rgba(34,211,238,0.55) 55%, rgba(2,6,23,0.92) 100%)",
          boxShadow:
            "0 0 40px 6px rgba(139,92,246,0.3), 0 0 70px 18px rgba(34,211,238,0.16)",
        }}
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
