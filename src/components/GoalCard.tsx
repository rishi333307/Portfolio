"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export interface Goal {
  id: string;
  icon: string;
  title: string;
  description: string;
  tag: string;
  tagColor: string;
}

interface GoalCardProps {
  goal: Goal;
  index: number;
}

export default function GoalCard({ goal, index }: GoalCardProps) {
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
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
      style={{ perspective: 1000 }}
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
          backgroundColor: "rgba(15,23,42,0.50)",
          boxShadow: isHovering
            ? "0 28px 60px -12px rgba(2,6,23,0.65), 0 0 0 1px rgba(251,191,36,0.18), 0 0 36px -4px rgba(251,191,36,0.22)"
            : "0 14px 36px -14px rgba(2,6,23,0.55), 0 0 0 1px rgba(255,255,255,0.04)",
        }}
        className="relative h-full overflow-hidden rounded-2xl border border-amber-400/15 p-6 backdrop-blur-xl transition-[box-shadow,border-color] duration-500 ease-out hover:border-amber-400/30 sm:p-8"
      >
        {/* Cursor-follow glow */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: isHovering ? 1 : 0,
            background: `radial-gradient(circle at ${glowX} ${glowY}, rgba(251,191,36,0.12) 0%, transparent 60%)`,
            transition: "opacity 0.3s",
          }}
        />

        <div style={{ transform: "translateZ(20px)" }} className="flex flex-col gap-4">
          {/* Icon + tag row */}
          <div className="flex items-start justify-between gap-3">
            <span className="text-4xl leading-none">{goal.icon}</span>
            <span
              className="rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em]"
              style={{
                backgroundColor: goal.tagColor + "18",
                color: goal.tagColor,
                border: `1px solid ${goal.tagColor}30`,
              }}
            >
              {goal.tag}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-display text-lg font-bold leading-snug text-white sm:text-xl">
            {goal.title}
          </h3>

          {/* Divider */}
          <div className="h-px w-full bg-gradient-to-r from-amber-400/30 via-violet-400/20 to-transparent" />

          {/* Description */}
          <p className="font-mono text-sm leading-relaxed text-white/60">
            {goal.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
