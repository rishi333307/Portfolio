"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  /** Delay for the scroll-reveal animation, in seconds */
  revealDelay?: number;
}

/**
 * A glassmorphism panel that subtly tilts toward the cursor and shows
 * a soft glow following the pointer. Falls back gracefully on touch
 * devices (no mouse = no tilt, card stays flat).
 */
export default function GlassCard({
  children,
  className = "",
  revealDelay = 0,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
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
      style={{ perspective: 1000 }}
      className={className}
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
          backgroundColor: "rgba(15,23,42,0.45)",
          boxShadow: isHovering
            ? "0 28px 60px -12px rgba(2,6,23,0.65), 0 0 0 1px rgba(34,211,238,0.12), 0 0 32px -4px rgba(34,211,238,0.18)"
            : "0 14px 36px -14px rgba(2,6,23,0.55), 0 0 0 1px rgba(255,255,255,0.04)",
        }}
        className="glass-card relative h-full overflow-hidden rounded-2xl border border-cyan/15 p-6 backdrop-blur-xl transition-[box-shadow,border-color,background-color] duration-500 ease-out hover:border-cyan/30 sm:p-8"
      >
        {/* Cursor-follow glow */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
          style={{
            opacity: isHovering ? 1 : 0,
            background: `radial-gradient(circle at ${glowX} ${glowY}, rgba(34,211,238,0.14) 0%, transparent 60%)`,
          }}
        />
        <div style={{ transform: "translateZ(20px)" }}>{children}</div>
      </motion.div>
    </motion.div>
  );
}
