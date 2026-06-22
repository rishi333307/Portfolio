"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { DifferentTrait } from "@/data/journey";

const ACCENTS = [
  { glow: "rgba(34,211,238,0.5)", border: "border-cyan/30", text: "text-cyan-soft", ring: "#22D3EE" },
  { glow: "rgba(139,92,246,0.5)", border: "border-violet/30", text: "text-violet", ring: "#8B5CF6" },
  { glow: "rgba(251,191,36,0.45)", border: "border-gold/30", text: "text-gold", ring: "#FBBF24" },
  { glow: "rgba(94,234,212,0.5)", border: "border-cyan-soft/30", text: "text-cyan-soft", ring: "#5EEAD4" },
];

interface DifferentTraitCardProps {
  trait: DifferentTrait;
  index: number;
  revealDelay?: number;
}

/**
 * A single "what makes me different" card. Distinct from GlassCard /
 * InternshipCard on purpose — a diamond-rotated icon mark in the corner,
 * and a per-card accent color cycling through the palette, so this grid
 * reads as its own moment rather than a third repeat of the same card
 * shape used for identity (Phase 2) and internships (Phase 3).
 */
export default function DifferentTraitCard({
  trait,
  index,
  revealDelay = 0,
}: DifferentTraitCardProps) {
  const accent = ACCENTS[index % ACCENTS.length];
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 150,
    damping: 20,
  });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    setIsHovering(false);
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: revealDelay, ease: "easeOut" }}
      style={{ perspective: 1000 }}
      className="different-trait-card"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          boxShadow: isHovering
            ? `0 20px 50px -16px rgba(2,6,23,0.6), 0 0 32px -4px ${accent.glow}`
            : "0 14px 36px -14px rgba(2,6,23,0.5), 0 0 0 1px rgba(255,255,255,0.04)",
        }}
        className={`relative h-full overflow-hidden rounded-2xl border bg-white/[0.03] p-6 backdrop-blur-xl transition-[box-shadow,border-color] duration-500 ease-out sm:p-7 ${accent.border}`}
      >
        <div style={{ transform: "translateZ(20px)" }} className="flex flex-col gap-4">
          {/* Diamond icon mark — rotated square, deliberately not a literal
              icon so it stays content-agnostic for whatever trait goes here */}
          <span
            aria-hidden="true"
            className="flex h-9 w-9 rotate-45 items-center justify-center rounded-md border"
            style={{ borderColor: accent.ring, boxShadow: `0 0 14px 2px ${accent.glow}` }}
          >
            <span
              className="h-2 w-2 rounded-sm"
              style={{ backgroundColor: accent.ring }}
            />
          </span>

          <h4 className="font-display text-lg font-bold text-white sm:text-xl">
            {trait.title}
          </h4>
          <p className="font-mono text-sm leading-relaxed text-white/65 sm:text-base">
            {trait.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
