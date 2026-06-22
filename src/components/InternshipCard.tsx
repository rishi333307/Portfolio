"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { Internship } from "@/data/experience";

interface InternshipCardProps {
  internship: Internship;
  /** Alternate left/right placement on wide screens, like a real timeline. */
  align: "left" | "right";
  /** Stagger delay for the scroll-reveal + particle-formation entrance. */
  revealDelay?: number;
}

/**
 * A timeline entry for a single internship. Reuses the GlassCard pattern
 * (cursor-tilt + cursor-glow) directly so it matches Phase 2's tactile feel,
 * and adds a "forming from particles" entrance plus a gentle float idle.
 */
export default function InternshipCard({
  internship,
  align,
  revealDelay = 0,
}: InternshipCardProps) {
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

  // Particles that scatter outward from the card's eventual position and
  // converge inward as it "forms" — only visible during the entrance.
  const formationParticles = Array.from({ length: 10 }).map((_, i) => {
    const angle = (i / 10) * Math.PI * 2;
    return {
      id: i,
      dx: Math.cos(angle) * 60,
      dy: Math.sin(angle) * 60,
      delay: revealDelay + i * 0.02,
    };
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: revealDelay, ease: "easeOut" }}
      className={`experience-card relative w-full max-w-xl ${
        align === "right" ? "sm:ml-auto" : "sm:mr-auto"
      }`}
    >
      {/* Formation particles converging into the card */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {formationParticles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-cyan-soft"
            style={{ boxShadow: "0 0 8px 2px rgba(94,234,212,0.8)" }}
            initial={{ x: p.dx, y: p.dy, opacity: 0 }}
            whileInView={{ x: 0, y: 0, opacity: [0, 1, 0] }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: p.delay, ease: "easeIn" }}
          />
        ))}
      </div>

      {/* Gentle perpetual float, layered around the hover-tilt transform */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 5 + revealDelay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ perspective: 1000 }}
      >
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={handleMouseLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative overflow-hidden rounded-2xl border border-cyan/15 bg-white/[0.03] p-6 backdrop-blur-xl transition-colors duration-300 hover:border-cyan/30 sm:p-8"
        >
          {/* Cursor-follow glow */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
            style={{
              opacity: isHovering ? 1 : 0,
              background: `radial-gradient(circle at ${glowX} ${glowY}, rgba(34,211,238,0.18) 0%, transparent 60%)`,
            }}
          />

          <div
            style={{ transform: "translateZ(20px)" }}
            className="flex flex-col gap-5"
          >
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold/70">
                {internship.duration}
              </span>
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                {internship.role}
              </h3>
              <p className="font-mono text-sm text-violet/80 sm:text-base">
                {internship.company}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {internship.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-cyan/20 bg-cyan/5 px-3 py-1 font-mono text-[11px] text-cyan-soft sm:text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
                <span aria-hidden="true">{"//"}</span> responsibilities
              </span>
              <ul className="flex flex-col gap-1.5">
                {internship.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 font-mono text-sm leading-relaxed text-white/70"
                  >
                    <span className="mt-1 text-cyan-soft/70">▹</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
                <span aria-hidden="true">{"//"}</span> key learnings
              </span>
              <ul className="flex flex-col gap-1.5">
                {internship.learnings.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 font-mono text-sm leading-relaxed text-white/70"
                  >
                    <span className="mt-1 text-violet/70">▹</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
