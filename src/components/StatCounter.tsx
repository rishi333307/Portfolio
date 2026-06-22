"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

interface StatCounterProps {
  /** Final number to count up to */
  value: number;
  /** Text shown after the number, e.g. "+", "%" */
  suffix?: string;
  /** Label shown below the number */
  label: string;
}

/**
 * A single stat — a number that animates up from 0 to its target value
 * once scrolled into view, plus a label underneath. Used in clusters of
 * 3 (mirroring the "91% / 30k+ / 3+" pattern from the reference site),
 * but works standalone too.
 */
export default function StatCounter({ value, suffix = "", label }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { damping: 30, stiffness: 90 });
  const displayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (latest) => {
      if (displayRef.current) {
        displayRef.current.textContent = Math.round(latest).toString();
      }
    });
    return unsubscribe;
  }, [spring]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col items-center gap-1 text-center"
    >
      <span className="font-display text-3xl font-bold text-white sm:text-4xl">
        <span ref={displayRef}>0</span>
        {suffix}
      </span>
      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-soft/70 sm:text-xs">
        {label}
      </span>
    </motion.div>
  );
}
