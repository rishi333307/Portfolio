"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface EnterButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

/**
 * The "ENTER MY JOURNEY" call-to-action. Glows on hover/focus, presses
 * inward on click, and now pulls itself gently toward the cursor when
 * nearby ("magnetic" hover) so it feels like an alive, reactive object
 * rather than a static shape.
 */
export default function EnterButton({ onClick, disabled }: EnterButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 200, damping: 18, mass: 0.4 });

  function handleMouseMove(e: React.MouseEvent<HTMLButtonElement>) {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    // Cap the pull so it stays subtle rather than chasing the cursor far
    x.set(Math.max(-10, Math.min(10, relX * 0.25)));
    y.set(Math.max(-8, Math.min(8, relY * 0.25)));
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      disabled={disabled}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative inline-flex items-center justify-center rounded-full px-9 py-3.5 font-display text-sm font-bold tracking-[0.15em] text-void sm:text-base disabled:cursor-not-allowed disabled:opacity-40"
      style={{
        background: "linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%)",
        x: springX,
        y: springY,
      }}
      whileHover={disabled ? {} : { scale: 1.04 }}
      whileTap={disabled ? {} : { scale: 0.96 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {/* Glow halo behind the button */}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 rounded-full opacity-60 blur-xl transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: "linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%)",
        }}
      />
      ENTER MY JOURNEY
      <motion.span
        aria-hidden="true"
        className="ml-2 inline-block"
        animate={{ x: [0, 4, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
      >
        →
      </motion.span>
    </motion.button>
  );
}
