"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { LifeMilestone } from "@/data/journey";

interface MilestoneCardProps {
  milestone: LifeMilestone;
  /** Alternate left/right placement on wide screens, like a real timeline. */
  align: "left" | "right";
  /** Stagger delay for the scroll-reveal entrance. */
  revealDelay?: number;
  /**
   * 0 → 1, how far along the life story this milestone sits. Used to grow
   * the glow on the spine dot as the story builds toward "College" — the
   * timeline should visibly gather light as it nears the present.
   */
  intensity?: number;
}

/**
 * A single life-story entry. Visually a sibling of InternshipCard (same
 * tilt + cursor-glow glass language) but lighter — a marker, a title, and
 * one line of placeholder text, since a life milestone doesn't carry tech
 * tags or bullet lists the way a job does.
 */
export default function MilestoneCard({
  milestone,
  align,
  revealDelay = 0,
  intensity = 0.5,
}: MilestoneCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 150,
    damping: 20,
  });

  const glowX = useTransform(mouseX, [-0.5, 0.5], ["20%", "80%"]);
  const glowY = useTransform(mouseY, [-0.5, 0.5], ["20%", "80%"]);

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
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: revealDelay, ease: "easeOut" }}
      className={`journey-card relative w-full max-w-md ${
        align === "right" ? "sm:ml-auto" : "sm:mr-auto"
      }`}
    >
      {/* Spine milestone dot — glow strengthens with `intensity`, so the
          timeline visibly gathers light as it approaches "College". */}
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-8 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full sm:block"
        style={{
          background: `rgba(94,234,212,${0.6 + intensity * 0.4})`,
          boxShadow: `0 0 ${8 + intensity * 18}px ${2 + intensity * 4}px rgba(34,211,238,${
            0.4 + intensity * 0.5
          })`,
        }}
      />

      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
        className="relative overflow-hidden rounded-2xl border border-cyan/15 bg-white/[0.03] p-6 backdrop-blur-xl transition-colors duration-300 hover:border-cyan/30 sm:p-7"
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
          style={{
            opacity: isHovering ? 1 : 0,
            background: `radial-gradient(circle at ${glowX} ${glowY}, rgba(139,92,246,0.16) 0%, transparent 60%)`,
          }}
        />

        <div
          style={{ transform: "translateZ(20px)" }}
          className="flex flex-col gap-2"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-violet/70">
            {milestone.marker}
          </span>
          <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
            {milestone.title}
          </h3>
          <p className="font-mono text-sm leading-relaxed text-white/65 sm:text-base">
            {milestone.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
