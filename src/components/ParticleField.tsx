"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Particle {
  id: number;
  size: number;
  left: string;
  top: string;
  duration: number;
  delay: number;
  color: string;
}

interface ParticleFieldProps {
  /** How many particles to render (default: 42) */
  count?: number;
  /**
   * Colors to draw from. Defaults to the original cyan/violet mix, but
   * each chapter now passes its own mood-specific set so the field
   * doesn't look identical in every section.
   */
  palette?: string[];
}

/**
 * Ambient floating particles. Purely decorative — sits behind all
 * other content with pointer-events disabled so it never blocks clicks.
 *
 * Particles are generated client-side only, after mount. Generating
 * Math.random()-based values during the render that also runs on the
 * server (which Next.js does for the initial HTML of "use client"
 * components) would make the server-rendered positions differ from
 * the client's first render, causing a React hydration mismatch. By
 * starting with an empty array and filling it in inside useEffect, the
 * server output and the client's first paint match exactly (both
 * render zero particles), and the particles simply fade in a moment
 * after mount — invisible for purely decorative elements like these.
 */
export default function ParticleField({
  count = 42,
  palette = ["#22D3EE", "#5EEAD4", "#8B5CF6"],
}: ParticleFieldProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        size: Math.random() * 3 + 1,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        duration: Math.random() * 6 + 5,
        delay: Math.random() * 5,
        color: palette[i % palette.length],
      }))
    );
    // `palette` arrays are recreated on every render of the parent (new
    // array literal each time), so depending on it directly would
    // regenerate particles constantly. Re-running only when the particle
    // count changes (or once on mount) is the intended behavior here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: p.left,
            top: p.top,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          }}
          animate={{
            y: [0, -18, 0],
            x: [0, 6, 0],
            opacity: [0.2, 0.9, 0.2],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
